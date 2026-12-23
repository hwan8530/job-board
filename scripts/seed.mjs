import { mkdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const postings = [
    // [회사, 공고 제목, 마감일(null = 상시), 상태]
    ['가온커머스', '백엔드 개발자', '2027-01-08', '미작성'],
  ['나래페이', '결제 서버 개발자', '2027-01-04', '작성 중'],
  ['다온소프트', '웹 개발자', null, '미작성'],
  ['라온모빌리티', '플랫폼 백엔드 엔지니어', '2027-01-15', '미작성'],
  ['마루금융', '사내 시스템 개발자', '2026-12-30', '지원 완료'],
  ['바른물류', '물류 시스템 개발자', '2027-01-22', '미작성'],
  ['새봄미디어', '그룹 웹사이트 운영 개발자', '2027-01-06', '작성 중'],
  ['아람클라우드', '주니어 백엔드 개발자', null, '미작성'],
  ['자람교육', '풀스택 개발자', '2027-02-01', '관심 없음'],
  ['차오름게임즈', '서버 개발자', '2027-01-11', '미작성'],
  ['푸른식품', 'ERP 운영 개발자', '2026-12-31', '지원 완료'],
  ['하늘여행', '예약 시스템 백엔드 개발자', '2027-01-19', '미작성'],
];

mkdirSync('data', { recursive : true});
const db = new DatabaseSync('data/sample.db');

db.exec(`
    DROP TABLE IF EXISTS postings;
    CREATE TABLE postings (
    id       INTEGER PRIMARY KEY,
    company  TEXT NOT NULL,
    title    TEXT NOT NULL,
    deadline TEXT,
    status   TEXT NOT NULL DEFAULT '미작성'
  );
  `);

  const insert = db.prepare(
    'INSERT INTO postings (company, title, deadline, status) VALUES (?, ?, ?, ?)'
  );
  for (const posting of postings) {
    insert.run(...posting);
  }

  console.log(`${postings.length}개의 공고를 추가했습니다.`);
  db.close();