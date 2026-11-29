import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminApp } from './components/admin/AdminApp';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { FutureClientPortalSection } from './components/FutureClientPortalSection';
import { HeroSection } from './components/HeroSection';
import { LeadFormSection } from './components/LeadFormSection';
import { Navbar } from './components/Navbar';
import { PackageQuizSection } from './components/PackageQuizSection';
import { PackagesSection } from './components/PackagesSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TransformationsSection } from './components/TransformationsSection';
import { WhoICoachSection } from './components/WhoICoachSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { PackageCode, PublicBootstrapData } from './types/coaching';

function isAdminRoute(): boolean {
  return window.location.pathname.startsWith('/admin');
}

export default function App() {
  const [viewAdmin, setViewAdmin] = useState<boolean>(isAdminRoute);
  const [data, setData] = useState<PublicBootstrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<PackageCode>('PRO');
  const [, setTrackedWhatsappSelections] = useState<PackageCode[]>([]);

  const fetchPublicData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) throw new Error('Failed to load site data');
      const payload = (await res.json()) as PublicBootstrapData;
      setData(payload);
      setLoadError('');
      if (payload.siteContent.seoTitle) {
        document.title = payload.siteContent.seoTitle;
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && payload.siteContent.seoDescription) {
        metaDesc.setAttribute('content', payload.siteContent.seoDescription);
      }
    } catch {
      setLoadError('تعذر تحميل بيانات المنصة، يرجى إعادة المحاولة.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPublicData();
  }, [fetchPublicData]);

  useEffect(() => {
    const onPopState = () => setViewAdmin(isAdminRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function navigateToSite() {
    window.history.pushState({}, '', '/');
    setViewAdmin(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSelectPackageForForm(code: PackageCode) {
    setSelectedPackage(code);
    scrollToSection('contact');
  }

  function handleTrackWhatsAppClick(code: PackageCode) {
    setSelectedPackage(code);
    setTrackedWhatsappSelections((prev) => [...prev, code]);
  }

  if (viewAdmin) {
    return (
      <AdminApp
        onBackToSite={navigateToSite}
        onPublicDataChanged={() => {
          fetchPublicData();
        }}
      />
    );
  }

  if (loading && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#061B32] text-[#A8B8C8]">
        <div className="text-center">
          <p className="font-athletic text-2xl font-bold tracking-widest text-[#39D5F5]">
            LOADING PLATFORM
          </p>
          <p className="mt-2 text-sm">جاري تجهيز المنصة التدريبية...</p>
        </div>
      </div>
    );
  }

  if (loadError || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#061B32] px-4 text-center">
        <div className="max-w-md rounded-2xl border border-[#39D5F5]/30 bg-[#092642] p-8">
          <p className="text-base font-bold text-[#F4F8FC]">{loadError || 'حدث خطأ غير متوقع'}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              fetchPublicData();
            }}
            className="mt-4 rounded-xl bg-[#39D5F5] px-5 py-2.5 text-sm font-bold text-[#061B32] cursor-pointer"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  const { siteContent, aboutProfile, packages, transformations, testimonials, faqs } = data;
  const enabled = siteContent.sectionsEnabled;

  return (
    <div className="min-h-screen bg-[#061B32] text-[#F4F8FC]">
      <Navbar brandName={siteContent.brandName} onStartClick={() => scrollToSection('contact')} />

      <main>
        <HeroSection
          siteContent={siteContent}
          coachFullName={aboutProfile.fullName}
          onStartTransformation={() => scrollToSection('contact')}
          onExplorePackages={() => scrollToSection('packages')}
        />

        {enabled.about && <AboutSection profile={aboutProfile} />}

        {enabled.whoICoach && <WhoICoachSection />}

        {enabled.transformations && <TransformationsSection transformations={transformations} />}

        {enabled.process && <ProcessSection />}

        {enabled.packages && (
          <PackagesSection
            bannerTagline={siteContent.packagesBannerTagline}
            packages={packages}
            whatsappNumber={siteContent.whatsappNumber}
            selectedPackage={selectedPackage}
            onSelectPackageForForm={handleSelectPackageForForm}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
          />
        )}

        {enabled.whyChoose && <WhyChooseSection />}

        {enabled.quiz && (
          <PackageQuizSection
            packages={packages}
            whatsappNumber={siteContent.whatsappNumber}
            onExplorePackages={() => scrollToSection('packages')}
            onSelectRecommendedForForm={handleSelectPackageForForm}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
          />
        )}

        {enabled.testimonials && <TestimonialsSection testimonials={testimonials} />}

        {enabled.futurePortal && <FutureClientPortalSection />}

        {enabled.faq && <FaqSection faqs={faqs} />}

        {enabled.contact && (
          <LeadFormSection
            packages={packages}
            selectedPackage={selectedPackage}
            onChangeSelectedPackage={setSelectedPackage}
            whatsappNumber={siteContent.whatsappNumber}
            onTrackWhatsAppClick={handleTrackWhatsAppClick}
          />
        )}
      </main>

      <Footer siteContent={siteContent} />

      <FloatingWhatsApp
        whatsappNumber={siteContent.whatsappNumber}
        selectedPackage={selectedPackage}
        packages={packages}
        onTrackWhatsAppClick={handleTrackWhatsAppClick}
      />
    </div>
  );
}
