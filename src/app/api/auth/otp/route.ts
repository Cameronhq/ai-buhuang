import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { getUserInviteCode } from '@/lib/referral'

export async function POST(req: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json(
      { error: '后端服务尚未配置，请在 .env.local 中设置 Supabase 连接信息' },
      { status: 503 },
    )
  }

  const body = await req.json()
  const { action, email, token } = body

  if (!email || typeof email !== 'string') {
    return NextResponse.json({ error: '请输入邮箱地址' }, { status: 400 })
  }

  const supabase = await createServerSupabaseClient()

  if (action === 'send') {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    })

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 },
      )
    }

    return NextResponse.json({ success: true, message: '验证码已发送' })
  }

  if (action === 'verify') {
    if (!token || typeof token !== 'string') {
      return NextResponse.json({ error: '请输入验证码' }, { status: 400 })
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    })

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 },
      )
    }

    const user = data.user
    if (!user) {
      return NextResponse.json({ error: '验证失败' }, { status: 400 })
    }

    const createdAt = new Date(user.created_at).getTime()
    const isNewUser = Date.now() - createdAt < 60_000

    if (isNewUser) {
      await supabaseAdmin.rpc('earn_credits', {
        p_user_id: user.id,
        p_amount: 100,
        p_type: 'registration_bonus',
        p_description: '注册奖励 +100 积分',
      })

      const referralCode = req.headers.get('X-Referral-Code')
      if (referralCode) {
        const { data: referrer } = await supabaseAdmin
          .from('profiles')
          .select('id')
          .eq('invite_code', referralCode)
          .maybeSingle()

        if (referrer) {
          await supabaseAdmin.rpc('earn_credits', {
            p_user_id: referrer.id,
            p_amount: 50,
            p_type: 'referral_bonus',
            p_description: `邀请好友奖励 — ${getUserInviteCode(user.id)}`,
          })

          await supabaseAdmin.rpc('earn_credits', {
            p_user_id: user.id,
            p_amount: 50,
            p_type: 'referral_bonus',
            p_description: '受邀注册奖励 +50 积分',
          })
        }
      }
    }

    return NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email },
      isNewUser,
    })
  }

  return NextResponse.json({ error: '无效的操作' }, { status: 400 })
}
