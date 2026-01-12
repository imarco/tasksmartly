import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const token_hash = requestUrl.searchParams.get('token_hash');
  const type = requestUrl.searchParams.get('type');
  const next = requestUrl.searchParams.get('next') ?? '/dashboard';

  const frontendUrl = process.env.APP_URL ?? 'http://localhost:3000';

  if (token_hash && type) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.verifyOtp({
      type: type as 'signup' | 'recovery' | 'email',
      token_hash,
    });

    if (!error) {
      // For password recovery, redirect to reset password page
      if (type === 'recovery') {
        return NextResponse.redirect(`${frontendUrl}/reset-password`);
      }
      // For email confirmation, redirect to dashboard
      return NextResponse.redirect(`${frontendUrl}${next}`);
    }
  }

  // Return to login with error
  return NextResponse.redirect(`${frontendUrl}/login?error=confirmation_failed`);
}
