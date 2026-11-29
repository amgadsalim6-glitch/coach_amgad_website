import { MessageCircle, Plus, Trash2, Users } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type {
  FutureClientAccount,
  FuturePlanTemplate,
  LeadStatus,
  PackageCode,
  SubscriptionLead,
} from '../../types/coaching';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

interface LeadsPanelProps {
  token: string;
  leads: SubscriptionLead[];
  onUpdated: (leads: SubscriptionLead[]) => void;
}

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: 'جديد',
  contacted: 'تم التواصل',
  converted: 'مشترك فعلي',
  archived: 'مؤرشف',
};

export function AdminLeadsPanel({ token, leads, onUpdated }: LeadsPanelProps) {
  const [items, setItems] = useState<SubscriptionLead[]>(leads);
  const [filterStatus, setFilterStatus] = useState<'all' | LeadStatus>('all');
  const [filterPackage, setFilterPackage] = useState<'all' | PackageCode>('all');

  async function handleStatusChange(id: string, status: LeadStatus) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    const data = (await res.json()) as { lead?: SubscriptionLead };
    if (res.ok && data.lead) {
      const next = items.map((l) => (l.id === id ? data.lead! : l));
      setItems(next);
      onUpdated(next);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = items.filter((l) => l.id !== id);
      setItems(next);
      onUpdated(next);
    }
  }

  const filtered = items.filter((lead) => {
    if (filterStatus !== 'all' && lead.status !== filterStatus) return false;
    if (filterPackage !== 'all' && lead.selectedPackage !== filterPackage) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#F4F8FC]">طلبات الاشتراك والعملاء المحتملين</h2>
          <p className="text-xs text-[#A8B8C8]">
            عرض وإدارة جميع الطلبات الواردة مع الباقة المختارة وتفاصيل الجسم.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="تصفية حسب الحالة"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | LeadStatus)}
            className="rounded-xl border border-[#39D5F5]/25 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
          >
            <option value="all">كل الحالات ({items.length})</option>
            <option value="new">جديد</option>
            <option value="contacted">تم التواصل</option>
            <option value="converted">مشترك فعلي</option>
            <option value="archived">مؤرشف</option>
          </select>

          <select
            aria-label="تصفية حسب الباقة"
            value={filterPackage}
            onChange={(e) => setFilterPackage(e.target.value as 'all' | PackageCode)}
            className="rounded-xl border border-[#39D5F5]/25 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
          >
            <option value="all">كل الباقات</option>
            <option value="BASIC">BASIC</option>
            <option value="PRO">PRO</option>
            <option value="VIP">VIP</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#39D5F5]/30 bg-[#092642]/50 p-10 text-center">
          <Users className="mx-auto h-8 w-8 text-[#39D5F5]" />
          <p className="mt-3 text-sm font-bold text-[#F4F8FC]">لا توجد طلبات مطابقة حالياً</p>
          <p className="mt-1 text-xs text-[#A8B8C8]">
            ستظهر هنا جميع طلبات الاشتراك المرسلة من نموذج الموقع العام.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => (
            <div
              key={lead.id}
              data-testid={`admin-lead-row-${lead.id}`}
              className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/80 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#F4F8FC]">{lead.fullName}</h3>
                    <span className="font-athletic text-sm font-bold text-[#39D5F5]">
                      {lead.selectedPackage}
                    </span>
                    <span className="text-xs text-[#A8B8C8]">
                      · {STATUS_LABELS[lead.status]}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#A8B8C8] tabular-nums">
                    العمر: {lead.age} {lead.gender ? `· ${lead.gender}` : ''} · الوزن:{' '}
                    {lead.currentWeightKg} كجم · الطول: {lead.heightCm} سم
                  </p>
                  <p className="mt-1 text-xs text-[#8CEBFF]">
                    الهدف: {lead.mainGoal} · الخبرة: {lead.trainingExperience}
                  </p>
                  {lead.notes && (
                    <p className="mt-2 text-xs text-[#F4F8FC]/85">ملاحظات: {lead.notes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      lead.whatsappNumber,
                      `مرحباً ${lead.fullName}، بخصوص طلب اشتراكك في باقة ${lead.selectedPackage}:\n${buildPackageWhatsAppMessage(lead.selectedPackage)}`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#39D5F5] px-3.5 py-2 text-xs font-bold text-[#061B32] hover:bg-[#8CEBFF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span dir="ltr">{lead.whatsappNumber}</span>
                  </a>

                  <select
                    aria-label={`تغيير حالة ${lead.fullName}`}
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                    className="rounded-xl border border-[#39D5F5]/25 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
                  >
                    <option value="new">جديد</option>
                    <option value="contacted">تم التواصل</option>
                    <option value="converted">مشترك فعلي</option>
                    <option value="archived">مؤرشف</option>
                  </select>

                  <button
                    type="button"
                    aria-label={`حذف طلب ${lead.fullName}`}
                    onClick={() => handleDelete(lead.id)}
                    className="rounded-xl border border-rose-400/25 p-2 text-rose-300 hover:bg-rose-950/50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface FutureModulesPanelProps {
  token: string;
  futureClients: FutureClientAccount[];
  futurePlans: FuturePlanTemplate[];
  onClientsUpdated: (clients: FutureClientAccount[]) => void;
  onPlansUpdated: (plans: FuturePlanTemplate[]) => void;
}

export function AdminFutureModulesPanel({
  token,
  futureClients,
  futurePlans,
  onClientsUpdated,
  onPlansUpdated,
}: FutureModulesPanelProps) {
  const [clients, setClients] = useState<FutureClientAccount[]>(futureClients);
  const [plans, setPlans] = useState<FuturePlanTemplate[]>(futurePlans);

  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cGoal, setCGoal] = useState('Body Recomposition');
  const [cPkg, setCPkg] = useState<PackageCode>('PRO');

  const [pType, setPType] = useState<'workout' | 'nutrition'>('workout');
  const [pTitle, setPTitle] = useState('');
  const [pSummary, setPSummary] = useState('');
  const [pCalories, setPCalories] = useState('');

  async function addClient(e: FormEvent) {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch('/api/admin/future/clients', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fullName: cName,
        email: cEmail,
        whatsappNumber: cPhone,
        fitnessGoal: cGoal,
        activePackageCode: cPkg,
        subscriptionStart: today,
        subscriptionEnd: today,
        status: 'planned',
      }),
    });
    const data = (await res.json()) as { client?: FutureClientAccount };
    if (res.ok && data.client) {
      const next = [data.client, ...clients];
      setClients(next);
      onClientsUpdated(next);
      setCName('');
      setCEmail('');
      setCPhone('');
    }
  }

  async function deleteClient(id: string) {
    const res = await fetch(`/api/admin/future/clients/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = clients.filter((c) => c.id !== id);
      setClients(next);
      onClientsUpdated(next);
    }
  }

  async function addPlan(e: FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/future/plans', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        planType: pType,
        title: pTitle,
        summary: pSummary,
        targetCalories: pType === 'nutrition' && pCalories ? Number(pCalories) : null,
        scheduleJson: '[]',
      }),
    });
    const data = (await res.json()) as { plan?: FuturePlanTemplate };
    if (res.ok && data.plan) {
      const next = [data.plan, ...plans];
      setPlans(next);
      onPlansUpdated(next);
      setPTitle('');
      setPSummary('');
      setPCalories('');
    }
  }

  async function deletePlan(id: string) {
    const res = await fetch(`/api/admin/future/plans/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = plans.filter((p) => p.id !== id);
      setPlans(next);
      onPlansUpdated(next);
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/70 p-5">
        <p className="font-athletic text-xs font-bold tracking-widest text-[#39D5F5]">
          PHASE 2 DATABASE FOUNDATION
        </p>
        <h2 className="mt-1 text-xl font-bold text-[#F4F8FC]">
          إدارة المتدربين وخطط التمرين والتغذية (المرحلة الثانية)
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#A8B8C8]">
          هذه الوحدات متصلة فعلياً بجداول قاعدة البيانات المستقبلية (clients, workout_plans,
          nutrition_plans) لتجهيز حسابات المتدربين وقوالب الخطط قبل إطلاق بوابة المتدربين في
          المرحلة الثانية.
        </p>
      </div>

      {/* Future Client Accounts */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#F4F8FC]">11. تجهيز حسابات المتدربين (Future Clients)</h3>
        <form
          onSubmit={addClient}
          className="grid gap-3 rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-5 md:grid-cols-5"
        >
          <input
            type="text"
            required
            placeholder="اسم المتدرب"
            value={cName}
            onChange={(e) => setCName(e.target.value)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <input
            type="email"
            required
            dir="ltr"
            placeholder="client@email.com"
            value={cEmail}
            onChange={(e) => setCEmail(e.target.value)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <input
            type="tel"
            required
            dir="ltr"
            placeholder="010xxxxxxxx"
            value={cPhone}
            onChange={(e) => setCPhone(e.target.value)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <select
            value={cPkg}
            onChange={(e) => setCPkg(e.target.value as PackageCode)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          >
            <option value="BASIC">BASIC</option>
            <option value="PRO">PRO</option>
            <option value="VIP">VIP</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#39D5F5] px-4 py-2 text-xs font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>إضافة متدرب</span>
          </button>
        </form>

        {clients.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {clients.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-xl border border-[#39D5F5]/20 bg-[#092642]/60 p-4 text-xs"
              >
                <div>
                  <p className="font-bold text-[#F4F8FC]">
                    {c.fullName} · <span className="text-[#39D5F5]">{c.activePackageCode}</span>
                  </p>
                  <p className="mt-0.5 text-[#A8B8C8]" dir="ltr">
                    {c.email} · {c.whatsappNumber}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteClient(c.id)}
                  className="text-rose-300 hover:text-rose-200 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Future Workout & Nutrition Plans */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#F4F8FC]">
          12. قوالب خطط التمرين والتغذية (Future Workout &amp; Nutrition Plans)
        </h3>
        <form
          onSubmit={addPlan}
          className="grid gap-3 rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-5 md:grid-cols-4"
        >
          <select
            value={pType}
            onChange={(e) => setPType(e.target.value as 'workout' | 'nutrition')}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          >
            <option value="workout">خطة تمرين (Workout)</option>
            <option value="nutrition">خطة تغذية (Nutrition)</option>
          </select>
          <input
            type="text"
            required
            placeholder="عنوان الخطة (مثال: Push Pull Legs)"
            value={pTitle}
            onChange={(e) => setPTitle(e.target.value)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <input
            type="text"
            required
            placeholder="ملخص الخطة"
            value={pSummary}
            onChange={(e) => setPSummary(e.target.value)}
            className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <div className="flex gap-2">
            {pType === 'nutrition' && (
              <input
                type="number"
                placeholder="سعرات"
                value={pCalories}
                onChange={(e) => setPCalories(e.target.value)}
                className="w-24 rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#F4F8FC]"
              />
            )}
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#39D5F5] px-4 py-2 text-xs font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>حفظ القالب</span>
            </button>
          </div>
        </form>

        {plans.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2">
            {plans.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-[#39D5F5]/20 bg-[#092642]/60 p-4 text-xs"
              >
                <div>
                  <p className="font-bold text-[#F4F8FC]">
                    {p.title} ·{' '}
                    <span className="text-[#8CEBFF]">
                      {p.planType === 'workout' ? 'Workout' : 'Nutrition'}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[#A8B8C8]">{p.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deletePlan(p.id)}
                  className="text-rose-300 hover:text-rose-200 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
