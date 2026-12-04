import { ArrowDown, ArrowUp, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import type {
  CoachingPackage,
  FaqItem,
  TestimonialItem,
  TransformationItem,
} from '../../types/coaching';
import { ImageUploadButton } from './ImageUploadButton';

interface PackagesPanelProps {
  token: string;
  packages: CoachingPackage[];
  onUpdated: (packages: CoachingPackage[]) => void;
}

export function AdminPackagesPanel({ token, packages, onUpdated }: PackagesPanelProps) {
  const [items, setItems] = useState<CoachingPackage[]>(packages);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  async function savePackage(pkg: CoachingPackage) {
    setSavingId(pkg.id);
    setMsg('');
    try {
      const res = await fetch(`/api/admin/packages/${pkg.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: pkg.name,
          durationDays: pkg.durationDays,
          durationLabel: pkg.durationLabel,
          priceEgp: pkg.priceEgp,
          taglineAr: pkg.taglineAr,
          isHighlighted: pkg.isHighlighted,
          isActive: pkg.isActive,
          sortOrder: pkg.sortOrder,
          features: pkg.features,
          whatsappMessageTemplate: pkg.whatsappMessageTemplate,
        }),
      });
      const data = (await res.json()) as { pkg?: CoachingPackage; error?: string };
      if (!res.ok || !data.pkg) {
        setMsg(data.error || 'تعذر تحديث الباقة');
        return;
      }
      const next = items.map((i) => (i.id === pkg.id ? data.pkg! : i));
      setItems(next);
      onUpdated(next);
      setMsg(`تم حفظ تعديلات باقة ${pkg.name} بنجاح.`);
    } catch {
      setMsg('فشل الاتصال بالخادم');
    } finally {
      setSavingId(null);
    }
  }

  async function movePackage(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setItems(copy);
    const res = await fetch('/api/admin/packages/reorder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ids: copy.map((p) => p.id) }),
    });
    const data = (await res.json()) as { packages?: CoachingPackage[] };
    if (res.ok && data.packages) {
      setItems(data.packages);
      onUpdated(data.packages);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#F4F8FC]">إدارة باقات التدريب (Coaching Packages)</h2>
        <p className="text-xs text-[#A8B8C8]">
          تعديل تفاصيل الباقات، الأسعار، المميزات، رسائل الواتساب المخصصة، والترتيب.
        </p>
      </div>

      {msg && (
        <div className="rounded-xl border border-[#39D5F5]/35 bg-[#092642] px-4 py-3 text-sm text-[#8CEBFF]">
          {msg}
        </div>
      )}

      <div className="space-y-5">
        {items.map((pkg, idx) => (
          <div
            key={pkg.id}
            className="rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/75 p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#39D5F5]/15 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-athletic text-2xl font-extrabold text-[#39D5F5]">
                  {pkg.code}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`تحريك باقة ${pkg.name} للأعلى`}
                    onClick={() => movePackage(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-[#39D5F5]/20 p-1.5 text-[#A8B8C8] hover:text-[#F4F8FC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`تحريك باقة ${pkg.name} للأسفل`}
                    onClick={() => movePackage(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="rounded-lg border border-[#39D5F5]/20 p-1.5 text-[#A8B8C8] hover:text-[#F4F8FC] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => savePackage(pkg)}
                disabled={savingId === pkg.id}
                className="inline-flex items-center gap-2 rounded-xl bg-[#39D5F5] px-4 py-2 text-xs font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>{savingId === pkg.id ? 'جاري الحفظ...' : `حفظ باقة ${pkg.code}`}</span>
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="block text-xs text-[#A8B8C8]">اسم الباقة</label>
                <input
                  type="text"
                  value={pkg.name}
                  onChange={(e) =>
                    setItems(items.map((p) => (p.id === pkg.id ? { ...p, name: e.target.value } : p)))
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A8B8C8]">عنوان المدة (مثال: 90 DAYS)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={pkg.durationLabel}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id ? { ...p, durationLabel: e.target.value } : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A8B8C8]">المدة بالأيام</label>
                <input
                  type="number"
                  value={pkg.durationDays}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id ? { ...p, durationDays: Number(e.target.value) } : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs text-[#A8B8C8]">السعر (EGP)</label>
                <input
                  type="number"
                  value={pkg.priceEgp}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id ? { ...p, priceEgp: Number(e.target.value) } : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC] tabular-nums"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs text-[#A8B8C8]">وصف مختصر بالعربية</label>
                <input
                  type="text"
                  value={pkg.taglineAr}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id ? { ...p, taglineAr: e.target.value } : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
                />
              </div>

              <div className="flex items-end gap-5 md:col-span-2">
                <label className="flex items-center gap-2 text-xs text-[#F4F8FC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pkg.isHighlighted}
                    onChange={(e) =>
                      setItems(
                        items.map((p) =>
                          p.id === pkg.id ? { ...p, isHighlighted: e.target.checked } : p,
                        ),
                      )
                    }
                    className="h-4 w-4 accent-[#39D5F5]"
                  />
                  <span>تمييز الباقة باللون السماوي</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-[#F4F8FC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pkg.isActive}
                    onChange={(e) =>
                      setItems(
                        items.map((p) =>
                          p.id === pkg.id ? { ...p, isActive: e.target.checked } : p,
                        ),
                      )
                    }
                    className="h-4 w-4 accent-[#39D5F5]"
                  />
                  <span>مفعّلة للجمهور</span>
                </label>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs text-[#A8B8C8]">المميزات (سطر لكل ميزة)</label>
                <textarea
                  rows={4}
                  dir="ltr"
                  value={pkg.features.join('\n')}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id
                          ? { ...p, features: e.target.value.split('\n').filter(Boolean) }
                          : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs text-[#A8B8C8]">قالب رسالة الواتساب</label>
                <textarea
                  rows={4}
                  dir="ltr"
                  value={pkg.whatsappMessageTemplate}
                  onChange={(e) =>
                    setItems(
                      items.map((p) =>
                        p.id === pkg.id ? { ...p, whatsappMessageTemplate: e.target.value } : p,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TransformationsPanelProps {
  token: string;
  transformations: TransformationItem[];
  onUpdated: (items: TransformationItem[]) => void;
}

export function AdminTransformationsPanel({
  token,
  transformations,
  onUpdated,
}: TransformationsPanelProps) {
  const [items, setItems] = useState<TransformationItem[]>(transformations);
  const [clientName, setClientName] = useState('');
  const [beforeImageUrl, setBeforeImageUrl] = useState('');
  const [afterImageUrl, setAfterImageUrl] = useState('');
  const [startingWeight, setStartingWeight] = useState('');
  const [finalWeight, setFinalWeight] = useState('');
  const [durationLabel, setDurationLabel] = useState('');
  const [mainGoal, setMainGoal] = useState('Fat Loss');
  const [story, setStory] = useState('');
  const [testimonialQuote, setTestimonialQuote] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const editingItem = editingId ? items.find((item) => item.id === editingId) : undefined;
      if (editingId && !editingItem) {
        setError('تعذر العثور على التحول المطلوب تعديله');
        return;
      }

      const res = await fetch(
        editingId ? `/api/admin/transformations/${editingId}` : '/api/admin/transformations',
        {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          clientName,
          beforeImageUrl,
          afterImageUrl,
          startingWeight,
          finalWeight,
          durationLabel,
          mainGoal,
          story,
          testimonialQuote,
          isPublished: editingItem?.isPublished ?? true,
          sortOrder: editingItem?.sortOrder ?? 1,
        }),
        },
      );
      const data = (await res.json()) as { transformation?: TransformationItem; error?: string };
      if (!res.ok || !data.transformation) {
        setError(data.error || (editingId ? 'تعذر تحديث التحول' : 'تعذر إضافة التحول'));
        return;
      }
      const next = editingId
        ? items.map((item) => (item.id === editingId ? data.transformation! : item))
        : [...items, data.transformation];
      setItems(next);
      onUpdated(next);
      if (editingId) {
        setSuccess('تم تحديث بيانات التحول بنجاح');
        cancelEdit();
        return;
      }
      setClientName('');
      setBeforeImageUrl('');
      setAfterImageUrl('');
      setStartingWeight('');
      setFinalWeight('');
      setDurationLabel('');
      setStory('');
      setTestimonialQuote('');
      setSuccess('تمت إضافة التحول للمعرض بنجاح');
    } catch {
      setError('فشل الاتصال بالخادم');
    } finally {
      setSubmitting(false);
    }
  }

  function startEditing(item: TransformationItem) {
    setEditingId(item.id);
    setClientName(item.clientName);
    setBeforeImageUrl(item.beforeImageUrl);
    setAfterImageUrl(item.afterImageUrl);
    setStartingWeight(item.startingWeight);
    setFinalWeight(item.finalWeight);
    setDurationLabel(item.durationLabel);
    setMainGoal(item.mainGoal);
    setStory(item.story);
    setTestimonialQuote(item.testimonialQuote);
    setError('');
    setSuccess('');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function cancelEdit() {
    setEditingId(null);
    setClientName('');
    setBeforeImageUrl('');
    setAfterImageUrl('');
    setStartingWeight('');
    setFinalWeight('');
    setDurationLabel('');
    setMainGoal('Fat Loss');
    setStory('');
    setTestimonialQuote('');
    setError('');
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/transformations/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = items.filter((i) => i.id !== id);
      setItems(next);
      onUpdated(next);
      if (editingId === id) cancelEdit();
    }
  }

  async function handleTogglePublish(item: TransformationItem) {
    const res = await fetch(`/api/admin/transformations/${item.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...item, isPublished: !item.isPublished }),
    });
    const data = (await res.json()) as { transformation?: TransformationItem };
    if (res.ok && data.transformation) {
      const next = items.map((i) => (i.id === item.id ? data.transformation! : i));
      setItems(next);
      onUpdated(next);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#F4F8FC]">إدارة معرض التحولات (Transformations)</h2>
        <p className="text-xs text-[#A8B8C8]">
          ارفع صور قبل وبعد الحقيقية للمتدربين مع القصة والمدة.
        </p>
      </div>

      <form
        id="transformation-form"
        ref={formRef}
        onSubmit={handleAdd}
        className="grid gap-4 rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/75 p-6 md:grid-cols-2"
      >
        <div className="md:col-span-2">
          <h3 className="text-sm font-bold text-[#F4F8FC]">
            {editingId ? 'تعديل بيانات التحول' : 'إضافة تحول جديد'}
          </h3>
        </div>
        <div>
          <label className="block text-xs text-[#A8B8C8]">اسم المتدرب أو اللقب *</label>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="مثال: كريم م."
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs text-[#A8B8C8]">مدة التحول *</label>
          <input
            type="text"
            required
            value={durationLabel}
            onChange={(e) => setDurationLabel(e.target.value)}
            placeholder="مثال: 90 يوماً"
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs text-[#A8B8C8]">الهدف الرئيسي *</label>
          <input
            type="text"
            required
            value={mainGoal}
            onChange={(e) => setMainGoal(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-[#A8B8C8]">وزن البداية (اختياري)</label>
            <input
              type="text"
              value={startingWeight}
              onChange={(e) => setStartingWeight(e.target.value)}
              placeholder="95 kg"
              className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A8B8C8]">الوزن النهائي (اختياري)</label>
            <input
              type="text"
              value={finalWeight}
              onChange={(e) => setFinalWeight(e.target.value)}
              placeholder="82 kg"
              className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F8FC]">صورة قبل (Before) *</span>
            <ImageUploadButton
              token={token}
              label="رفع صورة قبل"
              onUploaded={(url) => setBeforeImageUrl(url)}
            />
          </div>
          <input
            type="text"
            required
            dir="ltr"
            value={beforeImageUrl}
            onChange={(e) => setBeforeImageUrl(e.target.value)}
            placeholder="/uploads/..."
            className="w-full rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
          />
        </div>

        <div className="rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F8FC]">صورة بعد (After) *</span>
            <ImageUploadButton
              token={token}
              label="رفع صورة بعد"
              onUploaded={(url) => setAfterImageUrl(url)}
            />
          </div>
          <input
            type="text"
            required
            dir="ltr"
            value={afterImageUrl}
            onChange={(e) => setAfterImageUrl(e.target.value)}
            placeholder="/uploads/..."
            className="w-full rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs text-[#A8B8C8]">قصة التحول المختصرة *</label>
          <textarea
            rows={2}
            required
            value={story}
            onChange={(e) => setStory(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs text-[#A8B8C8]">رأي المتدرب (اختياري)</label>
          <input
            type="text"
            value={testimonialQuote}
            onChange={(e) => setTestimonialQuote(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        {error && (
          <div className="md:col-span-2 rounded-xl border border-rose-400/40 bg-rose-950/50 px-4 py-2 text-xs text-rose-200">
            {error}
          </div>
        )}
        {success && (
          <div
            role="status"
            className="md:col-span-2 rounded-xl border border-[#39D5F5]/30 bg-[#39D5F5]/10 px-4 py-2 text-xs text-[#8CEBFF]"
          >
            {success}
          </div>
        )}

        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-2.5 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
          >
            {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>
              {submitting
                ? editingId
                  ? 'جاري الحفظ...'
                  : 'جاري الإضافة...'
                : editingId
                  ? 'حفظ التعديلات'
                  : 'إضافة التحول للمعرض'}
            </span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl border border-[#39D5F5]/30 px-5 py-2.5 text-sm font-bold text-[#A8B8C8] hover:border-[#39D5F5]/60 hover:text-[#F4F8FC] disabled:opacity-60 cursor-pointer"
            >
              <X className="h-4 w-4" />
              إلغاء
            </button>
          )}
        </div>
      </form>

      {items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-4 space-y-3"
            >
              <div className="grid grid-cols-2 gap-2">
                <img
                  src={item.beforeImageUrl}
                  alt={`${item.clientName} قبل`}
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-lg object-cover"
                />
                <img
                  src={item.afterImageUrl}
                  alt={`${item.clientName} بعد`}
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-[#F4F8FC]">{item.clientName}</p>
                <p className="text-xs text-[#8CEBFF]">
                  {item.mainGoal} · {item.durationLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#39D5F5]/15 pt-2">
                <button
                  type="button"
                  onClick={() => handleTogglePublish(item)}
                  className="text-xs font-semibold text-[#39D5F5] hover:underline cursor-pointer"
                >
                  {item.isPublished ? 'منشور (إخفاء)' : 'مخفي (نشر)'}
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => startEditing(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8CEBFF] hover:text-[#F4F8FC] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    تعديل
                  </button>
                  <button
                    type="button"
                    aria-label={`حذف تحول ${item.clientName}`}
                    onClick={() => handleDelete(item.id)}
                    className="text-rose-300 hover:text-rose-200 cursor-pointer"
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

interface TestimonialsPanelProps {
  token: string;
  testimonials: TestimonialItem[];
  onUpdated: (items: TestimonialItem[]) => void;
}

export function AdminTestimonialsPanel({
  token,
  testimonials,
  onUpdated,
}: TestimonialsPanelProps) {
  const [items, setItems] = useState<TestimonialItem[]>(testimonials);
  const [clientName, setClientName] = useState('');
  const [clientImageUrl, setClientImageUrl] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState<string>('');
  const [error, setError] = useState('');

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/testimonials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        clientName,
        clientImageUrl,
        reviewText,
        rating: rating ? Number(rating) : null,
        isPublished: true,
      }),
    });
    const data = (await res.json()) as { testimonial?: TestimonialItem; error?: string };
    if (!res.ok || !data.testimonial) {
      setError(data.error || 'تعذر إضافة التقييم');
      return;
    }
    const next = [...items, data.testimonial];
    setItems(next);
    onUpdated(next);
    setClientName('');
    setClientImageUrl('');
    setReviewText('');
    setRating('');
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = items.filter((i) => i.id !== id);
      setItems(next);
      onUpdated(next);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#F4F8FC]">إدارة آراء العملاء (Testimonials)</h2>
        <p className="text-xs text-[#A8B8C8]">
          أضف تقييمات المتدربين الحقيقية مع خيار إضافة صورة وتقييم نجوم إذا كان متوفراً.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="grid gap-4 rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/75 p-6 md:grid-cols-2"
      >
        <div>
          <label className="block text-xs text-[#A8B8C8]">اسم العميل *</label>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        <div>
          <label className="block text-xs text-[#A8B8C8]">التقييم (اختياري)</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          >
            <option value="">بدون نجوم</option>
            <option value="5">5 نجوم</option>
            <option value="4">4 نجوم</option>
            <option value="3">3 نجوم</option>
          </select>
        </div>

        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#39D5F5]/20 bg-[#061B32] p-4">
          <input
            type="text"
            dir="ltr"
            value={clientImageUrl}
            onChange={(e) => setClientImageUrl(e.target.value)}
            placeholder="رابط صورة العميل (اختياري)"
            className="flex-1 min-w-[200px] rounded-lg border border-[#39D5F5]/20 bg-[#092642] px-3 py-2 text-xs text-[#F4F8FC]"
          />
          <ImageUploadButton
            token={token}
            label="رفع صورة العميل"
            onUploaded={(url) => setClientImageUrl(url)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs text-[#A8B8C8]">نص التقييم *</label>
          <textarea
            rows={3}
            required
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>

        {error && <p className="md:col-span-2 text-xs text-rose-300">{error}</p>}

        <div className="md:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-2.5 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة تقييم جديد</span>
          </button>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-4 rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-4"
          >
            <div>
              <p className="font-bold text-[#F4F8FC]">{item.clientName}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#A8B8C8]">{item.reviewText}</p>
            </div>
            <button
              type="button"
              aria-label={`حذف تقييم ${item.clientName}`}
              onClick={() => handleDelete(item.id)}
              className="text-rose-300 hover:text-rose-200 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

interface FaqPanelProps {
  token: string;
  faqs: FaqItem[];
  onUpdated: (items: FaqItem[]) => void;
}

export function AdminFaqPanel({ token, faqs, onUpdated }: FaqPanelProps) {
  const [items, setItems] = useState<FaqItem[]>(faqs);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/faqs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ question, answer, isPublished: true }),
    });
    const data = (await res.json()) as { faq?: FaqItem };
    if (res.ok && data.faq) {
      const next = [...items, data.faq];
      setItems(next);
      onUpdated(next);
      setQuestion('');
      setAnswer('');
    }
  }

  async function handleSaveFaq(faq: FaqItem) {
    const res = await fetch(`/api/admin/faqs/${faq.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(faq),
    });
    const data = (await res.json()) as { faq?: FaqItem };
    if (res.ok && data.faq) {
      const next = items.map((f) => (f.id === faq.id ? data.faq! : f));
      setItems(next);
      onUpdated(next);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/faqs/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const next = items.filter((f) => f.id !== id);
      setItems(next);
      onUpdated(next);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#F4F8FC]">إدارة الأسئلة الشائعة (FAQ)</h2>
        <p className="text-xs text-[#A8B8C8]">إضافة، تعديل، وحذف الأسئلة الشائعة في الموقع.</p>
      </div>

      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-[#39D5F5]/25 bg-[#092642]/75 p-6"
      >
        <div>
          <label className="block text-xs text-[#A8B8C8]">السؤال *</label>
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>
        <div>
          <label className="block text-xs text-[#A8B8C8]">الإجابة *</label>
          <textarea
            rows={2}
            required
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm text-[#F4F8FC]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#39D5F5] px-5 py-2 text-sm font-bold text-[#061B32] hover:bg-[#8CEBFF] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة سؤال</span>
        </button>
      </form>

      <div className="space-y-3">
        {items.map((faq) => (
          <div
            key={faq.id}
            className="rounded-2xl border border-[#39D5F5]/20 bg-[#092642]/70 p-4 space-y-3"
          >
            <input
              type="text"
              value={faq.question}
              onChange={(e) =>
                setItems(items.map((f) => (f.id === faq.id ? { ...f, question: e.target.value } : f)))
              }
              className="w-full rounded-lg border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-sm font-bold text-[#F4F8FC]"
            />
            <textarea
              rows={2}
              value={faq.answer}
              onChange={(e) =>
                setItems(items.map((f) => (f.id === faq.id ? { ...f, answer: e.target.value } : f)))
              }
              className="w-full rounded-lg border border-[#39D5F5]/20 bg-[#061B32] px-3 py-2 text-xs text-[#A8B8C8]"
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleSaveFaq(faq)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#39D5F5] hover:underline cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>حفظ التعديل</span>
              </button>
              <button
                type="button"
                aria-label={`حذف سؤال ${faq.question}`}
                onClick={() => handleDelete(faq.id)}
                className="text-rose-300 hover:text-rose-200 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
