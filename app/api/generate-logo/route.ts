import { NextRequest, NextResponse } from 'next/server';
import { LogoRequest, LogoResult } from '@/src/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: LogoRequest = await request.json();
    const { prompt, style, color } = body;

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Mock response
    const mockResult: LogoResult = {
      id: `logo-${Date.now()}`,
      url: 'https://via.placeholder.com/300x300?text=Mock+Logo',
      prompt,
      createdAt: new Date().toISOString(),
    };

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json(mockResult);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}