-- Supabase SQL Editor에서 실행하세요

create table if not exists carnations (
  id          uuid primary key default gen_random_uuid(),
  nickname    text not null,
  message     text not null,
  x           float8 not null,   -- 0~87 (viewport %)
  y           float8 not null,   -- 0~80 (viewport %)
  color       text not null,
  created_at  timestamptz default now()
);

-- RLS (Row Level Security) 설정
alter table carnations enable row level security;

-- 누구나 읽기 허용 (공개 꽃밭)
create policy "anyone can read"
  on carnations for select using (true);

-- 누구나 삽입 허용 (로그인 불필요)
create policy "anyone can insert"
  on carnations for insert with check (true);

-- Realtime 활성화
alter publication supabase_realtime add table carnations;
