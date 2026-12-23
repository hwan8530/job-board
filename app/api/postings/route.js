import { db } from '@/lib/db';

export async function GET() {
    const postings = db.prepare('SELECT * FROM postings ORDER BY id').all();
    return Response.json(postings);
}