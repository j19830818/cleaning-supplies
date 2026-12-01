-- 학반
create table public.classes (
  name text primary key,             -- 예: '1-1'
  grade int not null,
  class_no int not null,
  sort_order int not null
);

-- 청소도구
create table public.items (
  id serial primary key,
  name text not null unique,
  unit text not null default '개',
  sort_order int not null default 0,
  active boolean not null default true
);

-- 학반별 신청 수량
create table public.requests (
  class_name text not null references public.classes(name) on delete cascade,
  item_id int not null references public.items(id) on delete cascade,
  quantity int not null check (quantity between 0 and 999),
  updated_at timestamptz not null default now(),
  primary key (class_name, item_id)
);

-- 학반별 제출 정보(담임 이름, 메모)
create table public.submissions (
  class_name text primary key references public.classes(name) on delete cascade,
  teacher text,
  note text,
  updated_at timestamptz not null default now()
);

-- RLS 켜고 공개 정책은 두지 않음: 서버(비밀 키)에서만 읽고 씀
alter table public.classes enable row level security;
alter table public.items enable row level security;
alter table public.requests enable row level security;
alter table public.submissions enable row level security;

-- 초기 데이터: 1~4학년 각 5반 = 20개 학반
insert into public.classes (name, grade, class_no, sort_order)
select g || '-' || c, g, c, g * 10 + c
from generate_series(1, 4) g, generate_series(1, 5) c;

insert into public.items (name, unit, sort_order) values
  ('빗자루', '개', 1),
  ('쓰레받기', '개', 2),
  ('대걸레(밀대)', '개', 3),
  ('걸레', '장', 4),
  ('양동이', '개', 5),
  ('쓰레기봉투(20L)', '장', 6),
  ('분리수거함', '개', 7),
  ('먼지떨이', '개', 8),
  ('유리닦이', '개', 9),
  ('고무장갑', '켤레', 10),
  ('극세사 행주', '장', 11),
  ('세정제', '병', 12);
