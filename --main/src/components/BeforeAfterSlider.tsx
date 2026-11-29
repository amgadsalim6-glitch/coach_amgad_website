import { MoveHorizontal } from 'lucide-react';
import { useState } from 'react';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  clientName: string;
}

export function BeforeAfterSlider({ beforeUrl, afterUrl, clientName }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);

  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#39D5F5]/25 bg-[#061B32] select-none"
      data-testid="before-after-slider"
    >
      {/* After Image (Full layer) */}
      {!afterErr ? (
        <img
          src={afterUrl}
          alt={`${clientName} بعد التغيير`}
          referrerPolicy="no-referrer"
          onError={() => setAfterErr(true)}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#092642] text-sm text-[#A8B8C8]">
          تعذر تحميل صورة بعد
        </div>
      )}

      {/* Before Image (Clipped by slider percentage) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {!beforeErr ? (
          <img
            src={beforeUrl}
            alt={`${clientName} قبل التغيير`}
            referrerPolicy="no-referrer"
            onError={() => setBeforeErr(true)}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#061B32] text-sm text-[#A8B8C8]">
            تعذر تحميل صورة قبل
          </div>
        )}
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 start-3 rounded-md bg-[#061B32]/85 px-2.5 py-1 text-xs font-bold text-[#F4F8FC]">
        قبل
      </span>
      <span className="pointer-events-none absolute top-3 end-3 rounded-md bg-[#39D5F5] px-2.5 py-1 text-xs font-bold text-[#061B32]">
        بعد
      </span>

      {/* Divider line & handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#39D5F5] shadow-[0_0_12px_rgba(57,213,245,0.8)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#061B32] bg-[#39D5F5] text-[#061B32] shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      {/* Accessible native range overlay for touch & keyboard */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`مقارنة قبل وبعد لـ ${clientName}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
