import { db } from '@/lib/db';

export async function GET(request, { params }) {
    const id = params.id;
    const posting = db.prepare('SELECT * FROM postings WHERE id = ?').get(id);

    if (!posting) {
        return new Response('Not Found', { status : 404 });
        console.log('Not Found'+id);
    }
    return Response.json(posting);
}