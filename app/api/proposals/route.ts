import { NextRequest, NextResponse } from 'next/server';
import { generateProposal } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body as { query: string };

    if (!query || query.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please provide a more detailed event description.' },
        { status: 400 }
      );
    }

    const proposal = await generateProposal(query.trim());

    const record = {
      query: query.trim(),
      proposal,
      created_at: new Date().toISOString(),
    };

    // Save to Supabase if available
    let savedId: string | undefined;
    try {
      if (supabase) {
        const { data, error } = await supabase
          .from('proposals')
          .insert([record])
          .select('id')
          .single();

        if (error) {
          console.warn('[Supabase] Save skipped:', error.message);
        } else {
          savedId = data?.id;
        }
      }
    } catch (dbErr) {
      console.warn('[Supabase] Save skipped:', (dbErr as Error).message);
    }

    return NextResponse.json({
      success: true,
      data: { id: savedId, ...record },
    });
  } catch (error) {
    const msg = (error as Error).message || '';
    console.error('Error generating proposal:', msg);

    let userMessage = 'Failed to generate proposal. Please try again.';
    if (msg.includes('429') || msg.includes('quota') || msg.toLowerCase().includes('rate')) {
      userMessage = 'AI rate limit exceeded. Please wait a moment and try again.';
    }

    return NextResponse.json({ error: userMessage }, { status: 500 });
  }
}

export async function GET() {
  try {
    if (!supabase) {
      return NextResponse.json({ success: true, data: [] });
    }

    const { data, error } = await supabase
      .from('proposals')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('[Supabase] Fetch error:', error.message);
      return NextResponse.json({ success: true, data: [] });
    }

    return NextResponse.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('Error fetching proposals:', error);
    return NextResponse.json({ success: true, data: [] });
  }
}
