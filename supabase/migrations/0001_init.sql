create type difficulty as enum ('초급', '중급', '고급');

create table main_category (
  id          bigint generated always as identity primary key,
  slug        text not null unique,
  name        text not null,
  sort_order  int  not null default 0
);

create table sub_category (
  id                bigint generated always as identity primary key,
  main_category_id  bigint not null references main_category(id),
  slug              text not null,
  name              text not null,
  sort_order        int  not null default 0,
  unique (main_category_id, slug)
);

create table channel (
  id                   bigint generated always as identity primary key,
  name                 text not null,
  youtube_channel_url  text not null
);

create table lecture (
  id               bigint generated always as identity primary key,
  sub_category_id  bigint not null references sub_category(id),
  title            text not null,
  thumbnail_url    text,              -- Supabase Storage URL; falls back to the first video's thumbnail
  difficulty       difficulty not null
);

create table video (
  id                bigint generated always as identity primary key,
  lecture_id        bigint not null references lecture(id) on delete cascade,
  channel_id        bigint not null references channel(id),
  youtube_video_id  text not null,
  title             text not null,
  duration_sec      int  not null check (duration_sec > 0),
  description       text not null default '',
  learning_order    int  not null,
  unique (lecture_id, learning_order)
);

-- Lecture card view: video count is derived, not stored
create view lecture_card with (security_invoker = true) as
select l.*,
       count(v.id)::int as video_count,
       (array_agg(v.youtube_video_id order by v.learning_order))[1] as first_youtube_video_id
from lecture l
left join video v on v.lecture_id = l.id
group by l.id;

-- Search: partial match on lecture title, sub-category name, video title
create function search_lectures(q text)
returns setof lecture_card
language sql stable security invoker as $$
  select lc.* from lecture_card lc
  join sub_category s on s.id = lc.sub_category_id
  where lc.title ilike '%' || q || '%'
     or s.name  ilike '%' || q || '%'
     or exists (select 1 from video v where v.lecture_id = lc.id and v.title ilike '%' || q || '%')
  order by lc.title;
$$;

-- Production is public read-only
alter table main_category enable row level security;
alter table sub_category  enable row level security;
alter table channel       enable row level security;
alter table lecture       enable row level security;
alter table video         enable row level security;
create policy "public read" on main_category for select using (true);
create policy "public read" on sub_category  for select using (true);
create policy "public read" on channel       for select using (true);
create policy "public read" on lecture       for select using (true);
create policy "public read" on video         for select using (true);
