-- Supabase 데이터베이스 초기화 SQL
-- Supabase 대시보드의 SQL Editor에서 실행하세요

-- 투표 테이블
CREATE TABLE IF NOT EXISTS votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idea_id TEXT NOT NULL,
  vote_type TEXT NOT NULL CHECK (vote_type IN ('yes', 'no')),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(idea_id, id) -- idea_id당 최대 1회 투표 (쿠키 기반 중복 방지)
);

-- 피드백 테이블
CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idea_id TEXT NOT NULL,
  content TEXT NOT NULL,
  author_name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 인덱스 생성 (조회 성능)
CREATE INDEX IF NOT EXISTS votes_idea_id_idx ON votes(idea_id);
CREATE INDEX IF NOT EXISTS feedback_idea_id_idx ON feedback(idea_id);

-- Row-level Security (선택사항)
-- 모든 사용자가 투표/피드백을 읽을 수 있도록
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on votes" ON votes
  FOR SELECT USING (true);

CREATE POLICY "Allow public read on feedback" ON feedback
  FOR SELECT USING (true);

-- INSERT는 API Route를 통해서만 허용 (service role 사용)
-- 클라이언트 직접 insert 방지
