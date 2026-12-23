'use client';

import { useEffect, useState } from 'react';
import { STATUSES } from '@/lib/status';

export default function Page() {
  const [posting, setPosting] = useState([]);

  useEffect(() => {
    fetch('/api/postings')
    .then((res) => res.json())
    .then((data) => setPosting(data));
  }, []);

  async function changeStatus(id, status) {
    const res = await fetch(`/api/postings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type' : 'application/json'},
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return alert('상태 변경 실패');
    setPosting(posting.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  return (
    <table>
      <thead>
        <tr>
          <th>제목</th>
          <th>회사</th>
          <th>마감일</th>
          <th>현재 상태</th>
          <th>바꿀 상태</th>
        </tr>
      </thead>
      <tbody>
        {posting.map((p) => (
          <tr key = {p.id}>
            <td>{p.title}</td>
            <td>{p.company}</td>
            <td>{p.deadline ?? '상시'}</td>
            <td>{p.status}</td>
            <td>
              <select value={p.status} onChange={(e) => changeStatus(p.id, e.target.value)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}