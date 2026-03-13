-- ============================================================
-- AI不慌 Initial Schema Migration
-- Single source of truth for all tables, RLS, triggers, RPCs
-- ============================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================================
-- 1. users
-- ============================================================
create table public.users (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text unique,
  wechat_openid text unique,
  name          text,
  avatar_url    text,
  first_trial_at timestamptz,
  discount_used boolean not null default false,
  created_at    timestamptz not null default now()
);

create index idx_users_email on public.users(email);
create index idx_users_wechat_openid on public.users(wechat_openid);

alter table public.users enable row level security;

create policy "users_select_own" on public.users
  for select using (auth.uid() = id);
create policy "users_update_own" on public.users
  for update using (auth.uid() = id);
create policy "users_insert_own" on public.users
  for insert with check (auth.uid() = id);

-- ============================================================
-- 2. user_credits
-- ============================================================
create table public.user_credits (
  user_id     uuid primary key references public.users(id) on delete cascade,
  balance     integer not null default 0,
  total_earned integer not null default 0,
  total_spent integer not null default 0,
  updated_at  timestamptz not null default now()
);

alter table public.user_credits enable row level security;

create policy "user_credits_select_own" on public.user_credits
  for select using (auth.uid() = user_id);

-- ============================================================
-- 3. credit_transactions
-- ============================================================
create table public.credit_transactions (
  id                    uuid primary key default uuid_generate_v4(),
  user_id               uuid not null references public.users(id) on delete cascade,
  amount                integer not null,
  type                  text not null check (type in (
    'registration_bonus', 'diagnosis_bonus', 'referral_register',
    'referral_diagnosis', 'case_publish', 'workflow_spend',
    'subscription_grant', 'purchase', 'admin_adjust'
  )),
  workflow_execution_id uuid,
  description           text,
  created_at            timestamptz not null default now()
);

create index idx_credit_transactions_user on public.credit_transactions(user_id);
create index idx_credit_transactions_type on public.credit_transactions(type);
create index idx_credit_transactions_created on public.credit_transactions(created_at desc);

alter table public.credit_transactions enable row level security;

create policy "credit_transactions_select_own" on public.credit_transactions
  for select using (auth.uid() = user_id);

-- ============================================================
-- 4. subscriptions
-- ============================================================
create table public.subscriptions (
  id                     uuid primary key default uuid_generate_v4(),
  user_id                uuid not null references public.users(id) on delete cascade,
  plan                   text not null check (plan in ('free', 'pro', 'team')),
  status                 text not null check (status in ('active', 'cancelled', 'past_due', 'trialing')),
  current_period_start   timestamptz,
  current_period_end     timestamptz,
  cancel_at_period_end   boolean not null default false,
  wechat_order_id        text,
  alipay_order_id        text,
  created_at             timestamptz not null default now()
);

create index idx_subscriptions_user on public.subscriptions(user_id);
create index idx_subscriptions_status on public.subscriptions(status);

alter table public.subscriptions enable row level security;

create policy "subscriptions_select_own" on public.subscriptions
  for select using (auth.uid() = user_id);

-- ============================================================
-- 5. orders
-- ============================================================
create table public.orders (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references public.users(id) on delete cascade,
  order_no         text not null unique,
  type             text not null check (type in ('credits', 'subscription')),
  amount_cents     integer not null,
  credits_to_grant integer,
  status           text not null check (status in ('pending', 'paid', 'failed', 'refunded')) default 'pending',
  payment_channel  text check (payment_channel in ('wechat', 'alipay', 'stripe')),
  channel_order_id text,
  paid_at          timestamptz,
  created_at       timestamptz not null default now()
);

create index idx_orders_user on public.orders(user_id);
create index idx_orders_order_no on public.orders(order_no);
create index idx_orders_status on public.orders(status);

alter table public.orders enable row level security;

create policy "orders_select_own" on public.orders
  for select using (auth.uid() = user_id);
create policy "orders_insert_own" on public.orders
  for insert with check (auth.uid() = user_id);

-- ============================================================
-- 6. referrals
-- ============================================================
create table public.referrals (
  id                        uuid primary key default uuid_generate_v4(),
  inviter_id                uuid not null references public.users(id) on delete cascade,
  invitee_id                uuid references public.users(id) on delete set null,
  invitee_email             text,
  status                    text not null check (status in ('pending', 'registered', 'diagnosed')) default 'pending',
  register_credit_granted   boolean not null default false,
  diagnosis_credit_granted  boolean not null default false,
  created_at                timestamptz not null default now()
);

create index idx_referrals_inviter on public.referrals(inviter_id);
create index idx_referrals_invitee on public.referrals(invitee_id);

alter table public.referrals enable row level security;

create policy "referrals_select_own" on public.referrals
  for select using (auth.uid() = inviter_id or auth.uid() = invitee_id);
create policy "referrals_insert_own" on public.referrals
  for insert with check (auth.uid() = inviter_id);

-- ============================================================
-- 7. user_profiles
-- ============================================================
create table public.user_profiles (
  id                  uuid primary key default uuid_generate_v4(),
  user_id             uuid references public.users(id) on delete cascade,
  anonymous_session_id text,
  industry            text,
  job_title           text,
  selected_workflows  jsonb,
  ai_proficiency      text check (ai_proficiency in ('beginner', 'intermediate', 'advanced')),
  tools_used          text[],
  quiz_score          integer,
  threat_score        integer,
  created_at          timestamptz not null default now()
);

create index idx_user_profiles_user on public.user_profiles(user_id);
create index idx_user_profiles_anon on public.user_profiles(anonymous_session_id);

alter table public.user_profiles enable row level security;

create policy "user_profiles_select_own" on public.user_profiles
  for select using (
    auth.uid() = user_id
    or (user_id is null and anonymous_session_id is not null)
  );
create policy "user_profiles_insert" on public.user_profiles
  for insert with check (
    auth.uid() = user_id
    or (user_id is null and anonymous_session_id is not null)
  );
create policy "user_profiles_update_own" on public.user_profiles
  for update using (auth.uid() = user_id);

-- ============================================================
-- 8. diagnosis_reports
-- ============================================================
create table public.diagnosis_reports (
  id                  uuid primary key default uuid_generate_v4(),
  user_id             uuid references public.users(id) on delete set null,
  anonymous_session_id text,
  profile_id          uuid references public.user_profiles(id) on delete set null,
  efficiency_score    integer,
  hours_saved_per_week numeric(5,2),
  report_data         jsonb,
  is_claimed          boolean not null default false,
  created_at          timestamptz not null default now()
);

create index idx_diagnosis_reports_user on public.diagnosis_reports(user_id);
create index idx_diagnosis_reports_anon on public.diagnosis_reports(anonymous_session_id);

alter table public.diagnosis_reports enable row level security;

create policy "diagnosis_reports_select_own" on public.diagnosis_reports
  for select using (
    auth.uid() = user_id
    or (user_id is null and anonymous_session_id is not null)
  );
create policy "diagnosis_reports_insert" on public.diagnosis_reports
  for insert with check (
    auth.uid() = user_id
    or (user_id is null and anonymous_session_id is not null)
  );
create policy "diagnosis_reports_update_own" on public.diagnosis_reports
  for update using (auth.uid() = user_id);

-- ============================================================
-- 9. user_workflows
-- ============================================================
create table public.user_workflows (
  id                       uuid primary key default uuid_generate_v4(),
  user_id                  uuid not null references public.users(id) on delete cascade,
  profile_id               uuid references public.user_profiles(id) on delete set null,
  name                     text not null,
  description              text,
  preset_skill_id          text,
  model_config             jsonb not null default '{}',
  ui_config                jsonb not null default '{}',
  system_prompt            text,
  use_count                integer not null default 0,
  last_used_at             timestamptz,
  last_inputs              jsonb,
  estimated_minutes_per_use numeric(6,2),
  total_saved_minutes      numeric(10,2) not null default 0,
  is_active                boolean not null default true,
  created_at               timestamptz not null default now()
);

create index idx_user_workflows_user on public.user_workflows(user_id);
create index idx_user_workflows_active on public.user_workflows(user_id, is_active) where is_active = true;

alter table public.user_workflows enable row level security;

create policy "user_workflows_select_own" on public.user_workflows
  for select using (auth.uid() = user_id);
create policy "user_workflows_insert_own" on public.user_workflows
  for insert with check (auth.uid() = user_id);
create policy "user_workflows_update_own" on public.user_workflows
  for update using (auth.uid() = user_id);
create policy "user_workflows_delete_own" on public.user_workflows
  for delete using (auth.uid() = user_id);

-- ============================================================
-- 10. workflow_executions
-- ============================================================
create table public.workflow_executions (
  id                 uuid primary key default uuid_generate_v4(),
  user_id            uuid not null references public.users(id) on delete cascade,
  workflow_id        uuid not null references public.user_workflows(id) on delete cascade,
  input_data         jsonb,
  output_data        text,
  output_storage_url text,
  output_format      text check (output_format in ('text', 'markdown', 'html', 'json', 'file')),
  model_used         text,
  model_tier         text check (model_tier in ('fast', 'balanced', 'premium')),
  credits_spent      integer not null default 0,
  input_tokens       integer,
  output_tokens      integer,
  duration_ms        integer,
  status             text not null check (status in ('pending', 'running', 'completed', 'failed', 'cancelled')) default 'pending',
  feedback           text check (feedback in ('positive', 'negative')),
  feedback_note      text,
  idempotency_key    text,
  ai_log_id          uuid,
  created_at         timestamptz not null default now()
);

create index idx_workflow_executions_user on public.workflow_executions(user_id);
create index idx_workflow_executions_workflow on public.workflow_executions(workflow_id);
create index idx_workflow_executions_status on public.workflow_executions(status);
create index idx_workflow_executions_created on public.workflow_executions(created_at desc);
create unique index idx_workflow_executions_idempotency on public.workflow_executions(idempotency_key) where idempotency_key is not null;

alter table public.workflow_executions enable row level security;

create policy "workflow_executions_select_own" on public.workflow_executions
  for select using (auth.uid() = user_id);
create policy "workflow_executions_insert_own" on public.workflow_executions
  for insert with check (auth.uid() = user_id);
create policy "workflow_executions_update_own" on public.workflow_executions
  for update using (auth.uid() = user_id);

-- ============================================================
-- 11. ai_logs
-- ============================================================
create table public.ai_logs (
  id                    uuid primary key default uuid_generate_v4(),
  call_type             text not null check (call_type in ('workflow', 'diagnosis', 'case_generation', 'system')),
  user_id               uuid references public.users(id) on delete set null,
  workflow_execution_id uuid references public.workflow_executions(id) on delete set null,
  model                 text not null,
  model_tier            text check (model_tier in ('fast', 'balanced', 'premium')),
  system_prompt         text,
  rendered_prompt       text,
  response_preview      text,
  finish_reason         text,
  input_tokens          integer,
  output_tokens         integer,
  latency_ms            integer,
  total_duration_ms     integer,
  cost_usd              numeric(10,6),
  error_code            text,
  error_message         text,
  used_fallback         boolean not null default false,
  original_model        text,
  created_at            timestamptz not null default now()
);

create index idx_ai_logs_user on public.ai_logs(user_id);
create index idx_ai_logs_execution on public.ai_logs(workflow_execution_id);
create index idx_ai_logs_model on public.ai_logs(model);
create index idx_ai_logs_created on public.ai_logs(created_at desc);
create index idx_ai_logs_error on public.ai_logs(error_code) where error_code is not null;

alter table public.ai_logs enable row level security;

create policy "ai_logs_select_own" on public.ai_logs
  for select using (auth.uid() = user_id);

-- ============================================================
-- 12. cases
-- ============================================================
create table public.cases (
  id                 uuid primary key default uuid_generate_v4(),
  author_id          uuid references public.users(id) on delete set null,
  is_seed_content    boolean not null default false,
  industry           text not null,
  job_title          text not null,
  workflow_name      text not null,
  time_before        numeric(6,1) not null,
  time_after         numeric(6,1) not null,
  hours_saved_per_week numeric(5,2) not null,
  before_desc        text not null,
  after_desc         text not null,
  steps              jsonb not null default '[]',
  status             text not null check (status in ('draft', 'pending', 'published', 'rejected')) default 'draft',
  views_count        integer not null default 0,
  created_at         timestamptz not null default now()
);

create index idx_cases_author on public.cases(author_id);
create index idx_cases_status on public.cases(status);
create index idx_cases_industry on public.cases(industry);
create index idx_cases_job_title on public.cases(job_title);
create index idx_cases_published on public.cases(created_at desc) where status = 'published';

alter table public.cases enable row level security;

create policy "cases_select_published" on public.cases
  for select using (status = 'published' or auth.uid() = author_id);
create policy "cases_insert_own" on public.cases
  for insert with check (auth.uid() = author_id);
create policy "cases_update_own" on public.cases
  for update using (auth.uid() = author_id);

-- ============================================================
-- FK: workflow_executions.ai_log_id -> ai_logs
-- (deferred because ai_logs table is created after workflow_executions)
-- ============================================================
alter table public.workflow_executions
  add constraint fk_workflow_executions_ai_log
  foreign key (ai_log_id) references public.ai_logs(id) on delete set null;

-- ============================================================
-- RPC: spend_credits
-- Atomically deduct credits and record a transaction.
-- Returns true on success, false if insufficient balance.
-- ============================================================
create or replace function public.spend_credits(
  p_user_id uuid,
  p_amount integer,
  p_type text default 'workflow_spend',
  p_workflow_execution_id uuid default null,
  p_description text default null
) returns boolean
language plpgsql security definer
as $$
declare
  v_current_balance integer;
begin
  if p_amount <= 0 then
    raise exception 'spend_credits: amount must be positive';
  end if;

  select balance into v_current_balance
  from public.user_credits
  where user_id = p_user_id
  for update;

  if v_current_balance is null or v_current_balance < p_amount then
    return false;
  end if;

  update public.user_credits
  set balance = balance - p_amount,
      total_spent = total_spent + p_amount,
      updated_at = now()
  where user_id = p_user_id;

  insert into public.credit_transactions (user_id, amount, type, workflow_execution_id, description)
  values (p_user_id, -p_amount, p_type, p_workflow_execution_id, p_description);

  return true;
end;
$$;

-- ============================================================
-- RPC: earn_credits
-- Atomically add credits and record a transaction.
-- ============================================================
create or replace function public.earn_credits(
  p_user_id uuid,
  p_amount integer,
  p_type text,
  p_description text default null
) returns void
language plpgsql security definer
as $$
begin
  if p_amount <= 0 then
    raise exception 'earn_credits: amount must be positive';
  end if;

  insert into public.user_credits (user_id, balance, total_earned, total_spent)
  values (p_user_id, p_amount, p_amount, 0)
  on conflict (user_id) do update
  set balance = user_credits.balance + p_amount,
      total_earned = user_credits.total_earned + p_amount,
      updated_at = now();

  insert into public.credit_transactions (user_id, amount, type, description)
  values (p_user_id, p_amount, p_type, p_description);
end;
$$;

-- ============================================================
-- Trigger: handle_new_user
-- When a new user signs up via auth.users, create the public
-- users row, initialize credits with registration bonus.
-- ============================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );

  perform public.earn_credits(new.id, 5, 'registration_bonus', '注册赠送5积分');

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Trigger: update user_credits.updated_at
-- ============================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_user_credits_updated_at
  before update on public.user_credits
  for each row execute function public.set_updated_at();
