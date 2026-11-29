import { Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { AboutProfile, SiteContent } from '../../types/coaching';
import { ImageUploadButton } from './ImageUploadButton';

interface AboutEditorProps {
  token: string;
  initialProfile: AboutProfile;
  onSaved: (profile: AboutProfile) => void;
}

export function AdminAboutPanel({ token, initialProfile, onSaved }: AboutEditorProps) {
  const [profile, setProfile] = useState<AboutProfile>(initialProfile);
  const [certsText, setCertsText] = useState(initialProfile.certifications.join('\n'));
  const [achievementsText, setAchievementsText] = useState(
    initialProfile.personalAchievements.join('\n'),
  );
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  async function handleSave() {
    setSaving(true);
    setStatusMsg('');
    const payload: AboutProfile = {
      ...profile,
      certifications: certsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      personalAchievements: achievementsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const res = await fetch('/api/admin/about', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { aboutProfile?: AboutProfile; error?: string };
      if (!res.ok || !data.aboutProfile) {
        setStatusMsg(data.error || 'حدث خطأ أثناء الحفظ');
        return;
      }
      setProfile(data.aboutProfile);
      onSaved(data.aboutProfile);
      setStatusMsg('تم حفظ بيانات "عن المدرب" والصور الشخصية بنجاح.');
    } catch {
      setStatusMsg('تعذر الاتصال بالخادم');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#F4F8FC]">إدارة الملف الشخصي والصور (About Me)</h2>
          <p className="text-xs text-[#A8B8C8]">
            أضف بياناتك الحقيقية، سيرتك الذاتية، شهاداتك، وصورك الشخصية.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-2 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}</span>
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-[#39D5F5]/35 bg-[#092642] px-4 py-3 text-sm text-[#8CEBFF]">
          {statusMsg}
        </div>
      )}

      <div className="grid gap-5 rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-6 md:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">الاسم الكامل</label>
          <input
            type="text"
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            placeholder="مثال: كابتن أحمد ..."
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">المسمى المهني</label>
          <input
            type="text"
            value={profile.professionalTitle}
            onChange={(e) => setProfile({ ...profile, professionalTitle: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#A8B8C8]">السيرة الذاتية (Biography)</label>
          <textarea
            rows={4}
            value={profile.biography}
            onChange={(e) => setProfile({ ...profile, biography: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">الخلفية المهنية</label>
          <textarea
            rows={3}
            value={profile.professionalBackground}
            onChange={(e) => setProfile({ ...profile, professionalBackground: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">الخبرة التدريبية</label>
          <textarea
            rows={3}
            value={profile.coachingExperience}
            onChange={(e) => setProfile({ ...profile, coachingExperience: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#A8B8C8]">فلسفة التدريب</label>
          <textarea
            rows={3}
            value={profile.trainingPhilosophy}
            onChange={(e) => setProfile({ ...profile, trainingPhilosophy: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">
            الشهادات والاعتمادات (سطر لكل شهادة)
          </label>
          <textarea
            rows={4}
            value={certsText}
            onChange={(e) => setCertsText(e.target.value)}
            placeholder="أضف كل شهادة في سطر مستقل"
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">
            الإنجازات الشخصية (سطر لكل إنجاز)
          </label>
          <textarea
            rows={4}
            value={achievementsText}
            onChange={(e) => setAchievementsText(e.target.value)}
            placeholder="أضف كل إنجاز في سطر مستقل"
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        {/* Personal Photos Management */}
        <div className="md:col-span-2 border-t border-[#39D5F5]/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#F4F8FC]">معرض صور المدرب الشخصية</h3>
              <p className="text-xs text-[#A8B8C8]">تظهر الصورة الأولى كصورة رئيسية في قسم عن المدرب.</p>
            </div>
            <ImageUploadButton
              token={token}
              label="رفع صورة شخصية جديدة"
              onUploaded={(url) =>
                setProfile((prev) => ({ ...prev, photoUrls: [...prev.photoUrls, url] }))
              }
            />
          </div>

          {profile.photoUrls.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.photoUrls.map((url, idx) => (
                <div
                  key={url + idx}
                  className="relative overflow-hidden rounded-xl border border-[#39D5F5]/25 bg-[#061B32]"
                >
                  <img
                    src={url}
                    alt={`صورة شخصية ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`حذف الصورة ${idx + 1}`}
                    onClick={() =>
                      setProfile((prev) => ({
                        ...prev,
                        photoUrls: prev.photoUrls.filter((_, i) => i !== idx),
                      }))
                    }
                    className="absolute top-2 end-2 flex h-8 w-8 items-center justify-center rounded-lg bg-[#061B32]/85 text-rose-300 hover:text-rose-200 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SiteContentEditorProps {
  token: string;
  initialContent: SiteContent;
  onSaved: (content: SiteContent) => void;
}

const SECTION_LABELS: Array<{ key: keyof SiteContent['sectionsEnabled']; label: string }> = [
  { key: 'about', label: 'قسم عن المدرب (About Me)' },
  { key: 'whoICoach', label: 'قسم الفئات المستهدفة (Who I Coach)' },
  { key: 'transformations', label: 'معرض التحولات (Transformations)' },
  { key: 'process', label: 'خطوات التدريب (Coaching Process)' },
  { key: 'packages', label: 'باقات التدريب (Packages)' },
  { key: 'whyChoose', label: 'لماذا تختارني (Why Choose)' },
  { key: 'quiz', label: 'اختبار اختيار الباقة (Package Quiz)' },
  { key: 'testimonials', label: 'آراء العملاء (Testimonials)' },
  { key: 'futurePortal', label: 'معاينة بوابة المتدربين (Phase 2 Vision)' },
  { key: 'faq', label: 'الأسئلة الشائعة (FAQ)' },
  { key: 'contact', label: 'نموذج الاشتراك والواتساب (Contact)' },
];

export function AdminSiteContentPanel({ token, initialContent, onSaved }: SiteContentEditorProps) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  async function handleSave() {
    setSaving(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/admin/site-content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(content),
      });
      const data = (await res.json()) as { siteContent?: SiteContent; error?: string };
      if (!res.ok || !data.siteContent) {
        setStatusMsg(data.error || 'تعذر الحفظ');
        return;
      }
      setContent(data.siteContent);
      onSaved(data.siteContent);
      setStatusMsg('تم تحديث محتوى الموقع، إعدادات الواتساب، والروابط بنجاح.');
    } catch {
      setStatusMsg('فشل الاتصال بالخادم');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#F4F8FC]">
            محتوى الموقع، الواتساب، والروابط الاجتماعية
          </h2>
          <p className="text-xs text-[#A8B8C8]">
            تحكم في نصوص الواجهة الرئيسية، صورة الغلاف، رقم الواتساب، وتفعيل أو إخفاء الأقسام.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-2 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? 'جاري الحفظ...' : 'حفظ إعدادات الموقع'}</span>
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-[#39D5F5]/35 bg-[#092642] px-4 py-3 text-sm text-[#8CEBFF]">
          {statusMsg}
        </div>
      )}

      <div className="grid gap-5 rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-6 md:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">اسم العلامة التجارية (Brand Name)</label>
          <input
            type="text"
            value={content.brandName}
            onChange={(e) => setContent({ ...content, brandName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">المسمى أسفل الاسم (Coach Title)</label>
          <input
            type="text"
            value={content.coachTitle}
            onChange={(e) => setContent({ ...content, coachTitle: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">العنوان الرئيسي (عربي)</label>
          <input
            type="text"
            value={content.heroHeadlineAr}
            onChange={(e) => setContent({ ...content, heroHeadlineAr: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">العنوان الرئيسي (English)</label>
          <input
            type="text"
            dir="ltr"
            value={content.heroHeadlineEn}
            onChange={(e) => setContent({ ...content, heroHeadlineEn: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">النص الداعم (عربي)</label>
          <textarea
            rows={2}
            value={content.heroSubtextAr}
            onChange={(e) => setContent({ ...content, heroSubtextAr: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">النص الداعم (English)</label>
          <textarea
            rows={2}
            dir="ltr"
            value={content.heroSubtextEn}
            onChange={(e) => setContent({ ...content, heroSubtextEn: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-4">
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-semibold text-[#A8B8C8]">صورة المدرب في الواجهة الرئيسية (Hero Photo)</label>
            <input
              type="text"
              dir="ltr"
              value={content.heroImageUrl}
              onChange={(e) => setContent({ ...content, heroImageUrl: e.target.value })}
              placeholder="/uploads/... أو رابط صورة"
              className="mt-1.5 w-full rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
            />
          </div>
          <ImageUploadButton
            token={token}
            label="رفع صورة الهيرو"
            onUploaded={(url) => setContent((prev) => ({ ...prev, heroImageUrl: url }))}
          />
        </div>

        {/* WhatsApp & Social Links */}
        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">
            رقم الواتساب لاستقبال الاشتراكات (بدون +)
          </label>
          <input
            type="text"
            dir="ltr"
            value={content.whatsappNumber}
            onChange={(e) => setContent({ ...content, whatsappNumber: e.target.value })}
            placeholder="2010xxxxxxxx"
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC] tabular-nums"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">شعار قسم الباقات</label>
          <input
            type="text"
            dir="ltr"
            value={content.packagesBannerTagline}
            onChange={(e) => setContent({ ...content, packagesBannerTagline: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">رابط Instagram</label>
          <input
            type="url"
            dir="ltr"
            value={content.socialInstagram}
            onChange={(e) => setContent({ ...content, socialInstagram: e.target.value })}
            placeholder="https://instagram.com/..."
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">رابط TikTok</label>
          <input
            type="url"
            dir="ltr"
            value={content.socialTiktok}
            onChange={(e) => setContent({ ...content, socialTiktok: e.target.value })}
            placeholder="https://tiktok.com/@..."
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">رابط YouTube</label>
          <input
            type="url"
            dir="ltr"
            value={content.socialYoutube}
            onChange={(e) => setContent({ ...content, socialYoutube: e.target.value })}
            placeholder="https://youtube.com/@..."
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">رابط Facebook</label>
          <input
            type="url"
            dir="ltr"
            value={content.socialFacebook}
            onChange={(e) => setContent({ ...content, socialFacebook: e.target.value })}
            placeholder="https://facebook.com/..."
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        {/* SEO */}
        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">عنوان السيو (SEO Title)</label>
          <input
            type="text"
            value={content.seoTitle}
            onChange={(e) => setContent({ ...content, seoTitle: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#A8B8C8]">وصف السيو (SEO Description)</label>
          <input
            type="text"
            value={content.seoDescription}
            onChange={(e) => setContent({ ...content, seoDescription: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-2.5 text-sm text-[#F4F8FC]"
          />
        </div>

        {/* Section Visibility Toggles */}
        <div className="md:col-span-2 border-t border-[#39D5F5]/15 pt-5">
          <h3 className="text-sm font-bold text-[#F4F8FC]">إظهار وإخفاء أقسام الموقع</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECTION_LABELS.map((sec) => (
              <label
                key={sec.key}
                className="flex items-center justify-between rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-4 py-3 text-xs font-medium text-[#F4F8FC] cursor-pointer"
              >
                <span>{sec.label}</span>
                <input
                  type="checkbox"
                  checked={content.sectionsEnabled[sec.key]}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      sectionsEnabled: {
                        ...content.sectionsEnabled,
                        [sec.key]: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 accent-[#39D5F5]"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
