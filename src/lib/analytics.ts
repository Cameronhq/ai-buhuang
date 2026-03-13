import posthog from 'posthog-js'

export type AnalyticsEvent =
  | 'quiz_start'
  | 'quiz_industry_select'
  | 'quiz_job_select'
  | 'quiz_complete'
  | 'quiz_share_click'
  | 'quiz_diagnosis_click'
  | 'diagnosis_start'
  | 'diagnosis_workflow_select'
  | 'diagnosis_followup_complete'
  | 'diagnosis_generated'
  | 'diagnosis_trial_click'
  | 'diagnosis_trial_complete'
  | 'diagnosis_login_prompt_shown'
  | 'diagnosis_login_complete'
  | 'workspace_open'
  | 'workflow_execute_start'
  | 'workflow_execute_complete'
  | 'workflow_execute_fail'
  | 'workflow_add_start'
  | 'workflow_add_complete'
  | 'workflow_share_click'
  | 'credits_low_warning_shown'
  | 'credits_insufficient_shown'
  | 'pricing_view'
  | 'payment_start'
  | 'payment_success'
  | 'community_case_view'
  | 'community_diagnosis_click'
  | 'community_case_submit'

export const track = (
  event: AnalyticsEvent,
  props?: Record<string, unknown>,
) => {
  if (typeof window !== 'undefined') {
    posthog.capture(event, props)
  }
}
