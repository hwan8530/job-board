'use client';

import { useEffect, useState } from 'react';

export default function Page() {
  const [posting, setPosting] = useState([]);

  useEffect(() => {
    fetch('/api/postings')
    .then((res) => res.json())
    .then((data) => setPosting(data));
  }, []);

  return (
    <table>
      <thead>
        <tr>
          <th>제목</th>
          <th>회사</th>
          <th>마감일</th>
        </tr>
      </thead>
      <tbody>
        {posting.map((p) => (
          <tr key = {p.id}>
            <td>{p.title}</td>
            <td>{p.company}</td>
            <td>{p.deadline ?? '상시'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}