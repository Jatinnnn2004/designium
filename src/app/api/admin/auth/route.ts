import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) {
    return NextResponse.json({ required: false, authenticated: true });
  }
  const cookiePass = request.cookies.get('designium_admin_auth')?.value;
  return NextResponse.json({
    required: true,
    authenticated: cookiePass === configured,
  });
}

export async function POST(request: NextRequest) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) {
    return NextResponse.json({ success: true, required: false });
  }

  try {
    const body = await request.json();
    if (body.password === configured) {
      const response = NextResponse.json({ success: true });
      response.cookies.set('designium_admin_auth', configured, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }
    return NextResponse.json({ success: false, error: 'Incorrect studio passcode.' }, { status: 401 });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete('designium_admin_auth');
  return response;
}
