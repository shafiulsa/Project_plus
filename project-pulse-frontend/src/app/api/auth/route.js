import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    // You can add custom authentication logic here if needed
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}