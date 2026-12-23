# job-board
채용 공고의 지원 상태를 관리하는 웹 애플리케이션

## 만든 이유
Node.js(Next.js) 간단한 스터디 및 실습

### 실행 방법 (Node.js 22.13 이상)
```
npm install
node scripts/seed.mjs
npm run dev
```

### 요청 흐름
화면(page.js) → API(route.js) → SQLite

### 막혔던 문제와 해결
증상|확인한 것|원인과 해결
---|---|---|
공고 한 건을 조회하는 API가 404|폴더 경로와 호출한 주소를 비교	|[id] 폴더가 app/api 바로 아래에 있어 주소가 /api/1이었음. app/api/postings/[id]로 옮김|
/app/api/postings/1로 호출하면 404|app 폴더가 주소에 들어가는지 확인	|app은 기준 폴더라 주소에 나오지 않음. /api/postings/1로 호출|
한 건 조회 코드에 .run(id).GET()을 씀|	node:sqlite 메서드별 반환값을 비교|.run()은 바뀐 줄 수를 돌려주므로 조회에 쓸 수 없음. 한 줄 조회는 .get(id)|
상태를 바꾸면 계속 400|화면이 보내는 값과 서버의 허용 목록을 비교|상태값이 화면, 서버, DB에 서로 다르게 적혀 있었음. lib/status.js 하나로 모아 화면과 서버가 함께 사용|
드롭다운이 현재 상태와 다르게 표시됨|value에 넣은 속성 이름을 확인|p.state는 없는 속성이라 undefined. p.status로 수정|
|`<select>` cannot be a child of `<tr>` 오류|	개발 서버 로그|`<tr>` 바로 안에는 `<td>`나 `<th>`만 올 수 있음. `<select>`를 `<td>`로 감쌈

### AI를 활용한 범위
- Js 기본 문법
- 예시 데이터, 코드
- 오류 원인 확인