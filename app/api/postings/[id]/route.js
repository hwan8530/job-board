import { db } from '@/lib/db';
import { STATUSES } from '@/lib/status';

export async function GET(request, { params }) {
    const { id } = await params;
    const posting = db.prepare('SELECT * FROM postings WHERE id = ?').get(id);


    if (!posting) {
        return new Response('Not Found', { status : 404 });
        console.log('Not Found'+id);
    }
    return Response.json(posting);
}

export async function PATCH(request, { params }) {
    const { id } = await params;
    const body = await request.json();

    if (!STATUSES.includes(body.status)) {
        return Response.json({ error : '잘못된 상태' }, { status : 400 });
    }

    const result = db.prepare(
        'UPDATE postings SET status = ? WHERE id = ?'
    ).run(body.status, id);

    if (result.changes === 0) {
        return Response.json({ error : 'Not Found' }, { status : 404 });
    }
    return Response.json({ ok : true });
}