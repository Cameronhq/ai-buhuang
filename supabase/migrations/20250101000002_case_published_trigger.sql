-- ============================================================
-- Trigger: grant +20 credits when a case is published
-- Only for user-submitted content (not seed content).
-- ============================================================

create or replace function public.handle_case_published()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  if new.status = 'published'
    and (old.status is distinct from 'published')
    and new.is_seed_content = false
    and new.author_id is not null
  then
    perform public.earn_credits(
      new.author_id,
      20,
      'case_publish',
      '案例「' || left(new.workflow_name, 30) || '」发布奖励20积分'
    );
  end if;

  return new;
end;
$$;

create trigger on_case_status_change
  after update of status on public.cases
  for each row execute function public.handle_case_published();
