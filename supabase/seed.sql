-- PLACEHOLDER DATA ONLY.
-- Every lecture, video and channel below is an example marked "[예시]".
-- Video IDs starting with "EXAMPLE" are not real YouTube videos; replace them
-- with the real lecture list (and check each video allows embedding).

insert into main_category (slug, name, sort_order) values
  ('ai-dev', 'AI 개발', 1),
  ('ai-use', 'AI 활용', 2);

insert into sub_category (main_category_id, slug, name, sort_order)
select m.id, s.slug, s.name, s.sort_order
from (values
  ('ai-dev', 'basics',     'AI 개발 기본',       1),
  ('ai-dev', 'claude',     'Claude',             2),
  ('ai-dev', 'codex',      'Codex',              3),
  ('ai-use', 'chatgpt',    'ChatGPT 기초',       1),
  ('ai-use', 'writing',    '문서, 글쓰기',       2),
  ('ai-use', 'research',   '자료조사, 학습',     3),
  ('ai-use', 'data',       '데이터, 엑셀',       4),
  ('ai-use', 'content',    '이미지, 콘텐츠 제작', 5),
  ('ai-use', 'automation', '업무 자동화',        6)
) as s(main_slug, slug, name, sort_order)
join main_category m on m.slug = s.main_slug;

insert into channel (name, youtube_channel_url) values
  ('[예시] 채널 A', 'https://www.youtube.com/'),
  ('[예시] 채널 B', 'https://www.youtube.com/');

insert into lecture (sub_category_id, title, difficulty)
select s.id, l.title, l.difficulty::difficulty
from (values
  ('basics',   '[예시] 기본 개발 용어 익히기',       '초급'),
  ('basics',   '[예시] Git과 GitHub 시작하기',       '중급'),
  ('claude',   '[예시] Claude Code 기본',            '초급'),
  ('claude',   '[예시] Claude Code 풀코스',          '중급'),
  ('codex',    '[예시] Codex 기본',                  '초급'),
  ('chatgpt',  '[예시] ChatGPT 처음 써 보기',        '초급'),
  ('writing',  '[예시] AI로 보고서 초안 쓰기',       '초급'),
  ('data',     '[예시] 엑셀 데이터 정리 자동화',     '중급'),
  ('automation','[예시] 반복 업무 자동화 입문',      '고급')
) as l(sub_slug, title, difficulty)
join sub_category s on s.slug = l.sub_slug;
-- 'research' and 'content' are intentionally left empty to show the empty state (FR-LL-04).

-- 2–6 example videos per lecture
insert into video (lecture_id, channel_id, youtube_video_id, title, duration_sec, description, learning_order)
select l.id,
       (select id from channel order by id limit 1 offset (n % 2)),
       'EXAMPLE' || lpad((l.id * 10 + n)::text, 4, '0'),
       '[예시] ' || regexp_replace(l.title, '^\[예시\] ', '') || ' ' || n || '강',
       300 + n * 137 + l.id * 61,
       '예시 영상 설명입니다. 실제 강의 목록을 받으면 이 내용을 바꿉니다.',
       n
from lecture l
cross join lateral generate_series(1, 2 + (l.id % 5)::int) as n;
