import { Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';

interface ImageUploadButtonProps {
  token: string;
  label: string;
  onUploaded: (url: string) => void;
}

export function ImageUploadButton({ token, label, onUploaded }: ImageUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || 'تعذر رفع الصورة');
        return;
      }
      onUploaded(data.url);
    } catch {
      setError('فشل الاتصال أثناء رفع الصورة');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#39D5F5]/35 bg-[#061B32] px-4 py-2 text-xs font-bold text-[#8CEBFF] hover:border-[#39D5F5] hover:text-[#F4F8FC] disabled:opacity-60 cursor-pointer"
      >
        <Upload className="h-4 w-4" />
        <span>{uploading ? 'جاري الرفع...' : label}</span>
      </button>
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </div>
  );
}
