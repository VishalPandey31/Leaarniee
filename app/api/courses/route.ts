import { NextRequest, NextResponse } from 'next/server';
import { searchCourses } from '@/lib/jsondb';

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);

        const result = searchCourses({
            q: searchParams.get('q') || '',
            grade: searchParams.get('grade') || '',
            subject: searchParams.get('subject') || '',
            minPrice: searchParams.get('minPrice') || '',
            maxPrice: searchParams.get('maxPrice') || '',
            minRating: searchParams.get('minRating') || '',
            sortBy: searchParams.get('sortBy') || 'id_asc',
            page: parseInt(searchParams.get('page') || '1'),
            limit: 9,
        });

        return NextResponse.json(result);
    } catch (err) {
        console.error('Courses API error:', err);
        return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
    }
}
