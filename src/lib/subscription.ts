import type { SupabaseClient } from '@supabase/supabase-js'

export async function getUserSubscriptionStatus(
  userId: string,
  supabase: SupabaseClient,
) {
  const { data } = await supabase
    .from('subscriptions')
    .select('status, current_period_end, plan')
    .eq('user_id', userId)
    .eq('status', 'active')
    .gt('current_period_end', new Date().toISOString())
    .maybeSingle()

  return { isPro: !!data, plan: data?.plan ?? 'free' }
}
