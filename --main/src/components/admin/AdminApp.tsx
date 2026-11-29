import {
  ArrowRight,
  Award,
  Dumbbell,
  FileText,
  HelpCircle,
  Image,
  Layers,
  LogOut,
  MessageSquareQuote,
  Package,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  AboutProfile,
  CoachingPackage,
  FaqItem,
  FutureClientAccount,
  FuturePlanTemplate,
  SiteContent,
  SubscriptionLead,
  TestimonialItem,
  TransformationItem,
} from '../../types/coaching';
import { AdminAboutPanel, AdminSiteContentPanel } from './AdminContentPanels';
import { AdminFutureModulesPanel, AdminLeadsPanel } from './AdminLeadsAndFuturePanels';
import { AdminLogin } from './AdminLogin';
import {
  AdminFaqPanel,
  AdminPackagesPanel,
  AdminTestimonialsPanel,
  AdminTransformationsPanel,
} from './AdminOfferingsPanels';

type AdminTab =
  | 'leads'
  | 'content'
  | 'about'
  | 'packages'
  | 'transformations'
  | 'testimonials'
  | 'faqs'
  | 'future';

interface DashboardData {
  siteContent: SiteContent;
  aboutProfile: AboutProfile;
  packages: CoachingPackage[];
  transformations: TransformationItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  leads: SubscriptionLead[];
  futureClients: FutureClientAccount[];
  futurePlans: FuturePlanTemplate[];
}

interface AdminAppProps {
  onBackToSite: () => void;
  onPublicDataChanged: () => void;
}

const TABS: Array<{ id: AdminTab; label: string; icon: typeof Users }> = [
  { id: 'leads', label: 'طلبات الاشتراك (Leads)', icon: Users },
  { id: 'content', label: 'المحتوى، الواتساب والروابط', icon: FileText },
  { id: 'about', label: 'عن المدرب والصور الشخصية', icon: Award },
  { id: 'packages', label: 'الباقات والأسعار', icon: Package },
  { id: 'transformations', label: 'معرض التحولات', icon: Image },
  { id: 'testimonials', label: 'آراء المتدربين', icon: MessageSquareQuote },
  { id: 'faqs', label: 'الأسئلة الشائعة', icon: HelpCircle },
  { id: 'future', label: 'المتدربون والخطط (Phase 2)', icon: Layers },
];

export function AdminApp({ onBackToSite, onPublicDataChanged }: AdminAppProps) {
  // Token kept strictly in React memory (never persisted to localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('leads');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    setLoading(true);
    setError('');
    fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401) {
          throw new Error('SESSION_EXPIRED');
        }
        if (!res.ok) {
          throw new Error('FETCH_ERROR');
        }
        return (await res.json()) as DashboardData;
      })
      .then((payload) => {
        if (active) {
          setData(payload);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          if (err instanceof Error && err.message === 'SESSION_EXPIRED') {
            setToken(null);
          } else {
            setError('تعذر تحميل بيانات لوحة التحكم.');
          }
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  if (!token) {
    return (
      <AdminLogin
        onAuthenticated={(newToken) => setToken(newToken)}
        onBackToSite={onBackToSite}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#061B32] text-[#F4F8FC]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 border-b border-[#39D5F5]/20 bg-[#092642] p-4 lg:w-72 lg:border-b-0 lg:border-e">
          <div className="flex items-center justify-between border-b border-[#39D5F5]/15 pb-4">
            <div className="flex items-center gap-2.5">
              <Dumbbell className="h-5 w-5 text-[#39D5F5]" />
              <span className="font-athletic text-xl font-bold tracking-wider text-[#F4F8FC]">
                COACH ADMIN
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setToken(null);
                setData(null);
              }}
              aria-label="تسجيل الخروج"
              className="rounded-lg p-2 text-[#A8B8C8] hover:bg-[#061B32] hover:text-[#F4F8FC] cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="أقسام لوحة التحكم" className="mt-4 flex flex-wrap gap-1.5 lg:flex-col">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#39D5F5] text-[#061B32]'
                      : 'text-[#A8B8C8] hover:bg-[#061B32]/70 hover:text-[#F4F8FC]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.id === 'leads' && data && (
                    <span
                      className={`ms-auto font-mono-tabular text-[11px] ${
                        isActive ? 'text-[#061B32]' : 'text-[#8CEBFF]'
                      }`}
                    >
                      {data.leads.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col">
          <header className="flex h-16 items-center justify-between border-b border-[#39D5F5]/15 bg-[#061B32] px-6">
            <div className="text-xs font-medium text-[#A8B8C8]">
              <span>لوحة تحكم المدرب</span>
              <span className="mx-2 text-[#39D5F5]">/</span>
              <span className="font-bold text-[#F4F8FC]">
                {TABS.find((t) => t.id === activeTab)?.label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onPublicDataChanged();
                onBackToSite();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#39D5F5]/35 bg-[#092642] px-4 py-2 text-xs font-bold text-[#F4F8FC] hover:border-[#39D5F5] cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5 text-[#39D5F5]" />
              <span>معاينة الموقع العام</span>
            </button>
          </header>

          <main className="flex-1 p-6 lg:p-8">
            {loading && (
              <div className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/50 p-10 text-center text-sm text-[#A8B8C8]">
                جاري تحميل بيانات لوحة التحكم...
              </div>
            )}

            {error && (
              <div className="rounded-2xl border border-rose-400/40 bg-rose-950/50 p-6 text-sm text-rose-200">
                {error}
              </div>
            )}

            {!loading && !error && data && (
              <>
                {activeTab === 'leads' && (
                  <AdminLeadsPanel
                    token={token}
                    leads={data.leads}
                    onUpdated={(leads) => setData({ ...data, leads })}
                  />
                )}
                {activeTab === 'content' && (
                  <AdminSiteContentPanel
                    token={token}
                    initialContent={data.siteContent}
                    onSaved={(siteContent) => {
                      setData({ ...data, siteContent });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'about' && (
                  <AdminAboutPanel
                    token={token}
                    initialProfile={data.aboutProfile}
                    onSaved={(aboutProfile) => {
                      setData({ ...data, aboutProfile });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'packages' && (
                  <AdminPackagesPanel
                    token={token}
                    packages={data.packages}
                    onUpdated={(packages) => {
                      setData({ ...data, packages });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'transformations' && (
                  <AdminTransformationsPanel
                    token={token}
                    transformations={data.transformations}
                    onUpdated={(transformations) => {
                      setData({ ...data, transformations });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'testimonials' && (
                  <AdminTestimonialsPanel
                    token={token}
                    testimonials={data.testimonials}
                    onUpdated={(testimonials) => {
                      setData({ ...data, testimonials });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'faqs' && (
                  <AdminFaqPanel
                    token={token}
                    faqs={data.faqs}
                    onUpdated={(faqs) => {
                      setData({ ...data, faqs });
                      onPublicDataChanged();
                    }}
                  />
                )}
                {activeTab === 'future' && (
                  <AdminFutureModulesPanel
                    token={token}
                    futureClients={data.futureClients}
                    futurePlans={data.futurePlans}
                    onClientsUpdated={(futureClients) => setData({ ...data, futureClients })}
                    onPlansUpdated={(futurePlans) => setData({ ...data, futurePlans })}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
