import { ArrowRight, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';

interface AdminLoginProps {
  onAuthenticated: (token: string) => void;
  onBackToSite: () => void;
}

export function AdminLogin({ onAuthenticated, onBackToSite }: AdminLoginProps) {
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data: { setupRequired: boolean }) => {
        if (active) {
          setSetupRequired(Boolean(data.setupRequired));
          setLoadingStatus(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('تعذر الاتصال بالخادم للتحقق من حالة الدخول.');
          setLoadingStatus(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
      return;
    }

    if (setupRequired && password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = setupRequired ? '/api/admin/auth/setup' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setError(data.error || 'فشل تسجيل الدخول.');
        return;
      }
      onAuthenticated(data.token);
    } catch {
      setError('حدث خطأ في الاتصال بالخادم.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#061B32] bg-athletic-grid px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#39D5F5]/30 bg-[#092642] p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#39D5F5]/30 bg-[#061B32] text-[#39D5F5]">
            {setupRequired ? <ShieldCheck className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
          </div>

          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A8B8C8] hover:text-[#F4F8FC] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للموقع العام</span>
          </button>
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-[#F4F8FC]">
          {loadingStatus
            ? 'جاري التحقق...'
            : setupRequired
              ? 'إعداد كلمة مرور لوحة التحكم لأول مرة'
              : 'تسجيل دخول لوحة تحكم المدرب'}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-[#A8B8C8]">
          {setupRequired
            ? 'اختر كلمة مرور قوية لإدارة الموقع والباقات وطلبات الاشتراك. يمكنك أيضاً تعيين ADMIN_PASSCODE من إعدادات البيئة.'
            : 'أدخل كلمة مرور الإدارة للوصول إلى إدارة المحتوى، التحولات، والعملاء المحتملين.'}
        </p>

        {!loadingStatus && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-[#F4F8FC]">
                كلمة المرور
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="6 أحرف على الأقل"
                  className="w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] focus:border-[#39D5F5] focus:outline-none"
                />
                <KeyRound className="pointer-events-none absolute top-3.5 end-3.5 h-4 w-4 text-[#A8B8C8]" />
              </div>
            </div>

            {setupRequired && (
              <div>
                <label
                  htmlFor="admin-confirm-password"
                  className="block text-sm font-semibold text-[#F4F8FC]"
                >
                  تأكيد كلمة المرور
                </label>
                <input
                  id="admin-confirm-password"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="أعد إدخال كلمة المرور"
                  className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-4 py-3 text-sm text-[#F4F8FC] focus:border-[#39D5F5] focus:outline-none"
                />
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-sm text-rose-200"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#39D5F5] px-5 py-3 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] disabled:opacity-60 cyan-glow-cta cursor-pointer"
            >
              {submitting
                ? 'جاري التنفيذ...'
                : setupRequired
                  ? 'حفظ كلمة المرور والدخول'
                  : 'تسجيل الدخول'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
