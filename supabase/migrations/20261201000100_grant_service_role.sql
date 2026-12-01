-- 서버(비밀 키 = service_role)만 테이블에 접근하도록 권한 부여.
-- anon/authenticated(공개 키)에는 권한을 주지 않음.
grant select, insert, update, delete on public.classes, public.items, public.requests, public.submissions to service_role;
grant usage, select on sequence public.items_id_seq to service_role;
