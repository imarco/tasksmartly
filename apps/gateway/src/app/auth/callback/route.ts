import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') ?? '/dashboard';

  // Validate redirect path to prevent open redirect vulnerability
  const safePath = next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
  const frontendUrl = process.env.APP_URL ?? 'http://localhost:3000';

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${frontendUrl}${safePath}`);
    }
  }

  return NextResponse.redirect(`${frontendUrl}/login?error=auth_callback_failed`);
}
