import { supabaseAdmin } from '@/lib/supabase/admin'
import type { UserProfile, DiagnosisResult } from '@/types'

export async function saveReportToDb(
  userId: string,
  profile: UserProfile,
  result: DiagnosisResult,
) {
  const { error: profileError } = await supabaseAdmin
    .from('user_profiles')
    .upsert({
      user_id: userId,
      industry: profile.industry,
      job_title: profile.jobTitle,
      ai_proficiency: profile.aiProficiency,
      tools_used: profile.toolsUsed,
      quiz_score: profile.quizScore ?? null,
      threat_score: profile.threatScore ?? null,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' })

  if (profileError) throw profileError

  const { data: report, error: reportError } = await supabaseAdmin
    .from('diagnosis_reports')
    .insert({
      user_id: userId,
      profile: profile,
      result: result,
      efficiency_score: result.efficiencyScore,
      hours_saved_per_week: result.hoursSavedPerWeek,
      created_at: new Date().toISOString(),
    })
    .select('id')
    .single()

  if (reportError) throw reportError

  const workflowRows = result.workflows.map((w) => ({
    user_id: userId,
    diagnosis_report_id: report.id,
    name: w.name,
    description: w.description,
    hours_per_week: w.hoursPerWeek,
    config: w.config,
    is_active: true,
    created_at: new Date().toISOString(),
  }))

  const { data: workflows, error: workflowError } = await supabaseAdmin
    .from('user_workflows')
    .insert(workflowRows)
    .select('id')

  if (workflowError) throw workflowError

  return {
    reportId: report.id,
    workflowIds: workflows.map((w: { id: string }) => w.id),
  }
}
