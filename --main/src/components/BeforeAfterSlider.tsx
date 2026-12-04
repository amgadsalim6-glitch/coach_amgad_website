import { ReactCompareSlider, ReactCompareSliderHandle } from 'react-compare-slider';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  clientName: string;
}

export function BeforeAfterSlider({ beforeUrl, afterUrl, clientName }: BeforeAfterSliderProps) {
  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#64BFEC]/30 bg-[#0E1C36] select-none"
      data-testid="before-after-slider"
    >
      <ReactCompareSlider
        aria-label={`مقارنة قبل وبعد لـ ${clientName}`}
        className="absolute inset-0"
        defaultPosition={50}
        itemOne={
          <div className="relative h-full w-full bg-[#0E1C36]">
            <img
              src={beforeUrl}
              alt={`${clientName} قبل التغيير`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        }
        itemTwo={
          <div className="relative h-full w-full bg-[#0E1C36]">
            <img
              src={afterUrl}
              alt={`${clientName} بعد التغيير`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>
        }
        handle={
          <ReactCompareSliderHandle
            buttonStyle={{
              backgroundColor: '#64BFEC',
              borderColor: '#0E1C36',
              color: '#0E1C36',
            }}
            linesStyle={{ outline: '1px solid #64BFEC', boxShadow: '0 0 12px rgba(100, 191, 236, 0.8)' }}
          />
        }
      />

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 start-3 z-10 rounded-md bg-[#0E1C36]/85 px-2.5 py-1 text-xs font-bold text-[#D9F2FF]">
        قبل
      </span>
      <span className="pointer-events-none absolute top-3 end-3 z-10 rounded-md bg-[#64BFEC] px-2.5 py-1 text-xs font-bold text-[#0E1C36]">
        بعد
      </span>
    </div>
  );
}
