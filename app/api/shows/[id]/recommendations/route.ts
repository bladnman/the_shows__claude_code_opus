import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const tmdbApiKey = process.env.TMDB_API_KEY;
    
    if (!tmdbApiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }
    
    const url = new URL(request.url);
    const type = url.searchParams.get('type') || 'tv';
    
    const response = await fetch(
      `https://api.themoviedb.org/3/${type}/${id}/recommendations?api_key=${tmdbApiKey}&page=1`,
      { next: { revalidate: 3600 } }
    );
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch recommendations' }, { status: response.status });
    }
    
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}