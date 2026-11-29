import { Award, Briefcase, CheckCircle2, Compass, User } from 'lucide-react';
import { useState } from 'react';
import type { AboutProfile } from '../types/coaching';
import { sanitizeSafeUrl } from '../utils/whatsapp';

interface AboutSectionProps {
  profile: AboutProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const validPhotos = profile.photoUrls
    .map((u) => sanitizeSafeUrl(u))
    .filter((u, idx) => Boolean(u) && !failedImages[idx]);

  const hasCustomIdentity =
    Boolean(profile.fullName.trim()) ||
    Boolean(profile.biography.trim()) ||
    Boolean(profile.professionalBackground.trim()) ||
    Boolean(profile.coachingExperience.trim()) ||
    profile.certifications.length > 0 ||
    profile.personalAchievements.length > 0;

  return (
    <section id="about" className="border-b border-[#39D5F5]/15 bg-[#061B32] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-athletic text-sm font-bold tracking-widest text-[#39D5F5]">
            ABOUT THE COACH
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold text-[#F4F8FC] sm:text-4xl">
            {profile.fullName.trim() ? `عن المدرب ${profile.fullName}` : 'نبذة عن المدرب'}
          </h2>
          <p className="mt-2 text-base text-[#A8B8C8]">{profile.professionalTitle}</p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Coach Photos Column */}
          <div className="lg:col-span-5">
            {validPhotos.length > 0 ? (
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-2xl border border-[#39D5F5]/25 bg-[#092642]">
                  <img
                    src={validPhotos[0]}
                    alt={profile.fullName || 'صورة المدرب'}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, 0: true }))}
                    className="h-auto w-full object-contain"
                  />
                </div>
                {validPhotos.length > 1 && (
                  <div className="grid gap-3">
                    {validPhotos.slice(1, 4).map((url, idx) => (
                      <div
                        key={url + idx}
                        className="overflow-hidden rounded-xl border border-[#39D5F5]/20 bg-[#092642]"
                      >
                        <img
                          src={url}
                          alt={`صورة إضافية للمدرب ${idx + 2}`}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [idx + 1]: true }))}
                          className="h-auto w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex aspect-[4/4] flex-col items-center justify-center rounded-2xl border border-dashed border-[#39D5F5]/30 bg-[#092642]/60 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#39D5F5]/25 bg-[#061B32] text-[#39D5F5]">
                  <User className="h-8 w-8" />
                </div>
                <p className="mt-4 text-base font-bold text-[#F4F8FC]">صور المدرب الشخصية</p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#A8B8C8]">
                  لم يتم رفع صور شخصية بعد. يمكنك رفع وإدارة صورك ومؤهلاتك الحقيقية من لوحة تحكم
                  المدرب.
                </p>
              </div>
            )}
          </div>

          {/* Bio, Background, Certifications, Philosophy */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/80 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#39D5F5]">
                <Compass className="h-5 w-5" />
                <h3 className="text-lg font-bold text-[#F4F8FC]">فلسفة التدريب</h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#A8B8C8]">
                {profile.trainingPhilosophy || 'أضف فلسفتك التدريبية من لوحة التحكم.'}
              </p>
            </div>

            {hasCustomIdentity ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {profile.biography.trim() && (
                  <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/60 p-6 sm:col-span-2">
                    <h3 className="text-base font-bold text-[#F4F8FC]">السيرة الذاتية</h3>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#A8B8C8]">
                      {profile.biography}
                    </p>
                  </div>
                )}

                {profile.professionalBackground.trim() && (
                  <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/60 p-6">
                    <div className="flex items-center gap-2 text-[#39D5F5]">
                      <Briefcase className="h-4 w-4" />
                      <h3 className="text-base font-bold text-[#F4F8FC]">الخلفية المهنية</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B8C8]">
                      {profile.professionalBackground}
                    </p>
                  </div>
                )}

                {profile.coachingExperience.trim() && (
                  <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/60 p-6">
                    <div className="flex items-center gap-2 text-[#39D5F5]">
                      <Award className="h-4 w-4" />
                      <h3 className="text-base font-bold text-[#F4F8FC]">الخبرة التدريبية</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B8C8]">
                      {profile.coachingExperience}
                    </p>
                  </div>
                )}

                {profile.certifications.length > 0 && (
                  <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/60 p-6">
                    <h3 className="text-base font-bold text-[#F4F8FC]">الشهادات والاعتمادات</h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#A8B8C8]">
                      {profile.certifications.map((cert, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#39D5F5]" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {profile.personalAchievements.length > 0 && (
                  <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/60 p-6">
                    <h3 className="text-base font-bold text-[#F4F8FC]">الإنجازات الشخصية</h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#A8B8C8]">
                      {profile.personalAchievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8CEBFF]" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/50 p-6 sm:p-8">
                <h3 className="text-base font-bold text-[#F4F8FC]">
                  بيانات المدرب والمؤهلات المهنية
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8B8C8]">
                  تم تجهيز هذا القسم لعرض اسمك الكامل، السيرة الذاتية، الخلفية المهنية، الشهادات
                  المعتمدة، والإنجازات الشخصية التي تضيفها بنفسك من لوحة التحكم دون أي بيانات
                  مفبركة.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
