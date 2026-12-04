import { STORE_CONFIG } from '../../data/storeConfig';

export default function StoreLogo({ light = false, size = 'md' }) {
  const sizes = {
    sm: { box: 'w-7 h-7 sm:w-8 sm:h-8 text-xs', title: 'text-sm sm:text-base', sub: 'text-[8px] sm:text-[9px]' },
    md: { box: 'w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm', title: 'text-sm sm:text-lg', sub: 'text-[8px] sm:text-[10px]' },
    lg: { box: 'w-14 h-14 text-xl', title: 'text-2xl', sub: 'text-xs' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none shrink-0">
      <div
        className={`${s.box} rounded-sm flex items-center justify-center font-serif tracking-widest font-semibold border transition-colors shrink-0 ${
          light
            ? 'border-white/40 bg-white/10 text-white'
            : 'border-[#242321] bg-[#242321] text-[#F8F5F0]'
        }`}
      >
        {STORE_CONFIG.shortName}
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`${s.title} font-serif tracking-[0.12em] sm:tracking-[0.18em] font-semibold whitespace-nowrap ${
            light ? 'text-white' : 'text-[#242321]'
          }`}
        >
          {STORE_CONFIG.storeName}
        </span>
        <span
          className={`${s.sub} tracking-[0.14em] sm:tracking-[0.22em] uppercase mt-0.5 sm:mt-1 whitespace-nowrap ${
            light ? 'text-white/70' : 'text-[#9A8065]'
          }`}
        >
          {STORE_CONFIG.tagline}
        </span>
      </div>
    </div>
  );
}
