import RegisterForm from '@/components/RegisterForm';

export const dynamic = 'force-dynamic';

export default function RegisterPage() {
  const turnstileSiteKey =
    process.env.TURNSTILE_SITE_KEY || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
  return <RegisterForm turnstileSiteKey={turnstileSiteKey} />;
}
