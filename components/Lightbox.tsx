'use client';

import { usePathname } from 'next/navigation';
import { getDict, localeFromPathname } from '@/lib/i18n';

export function Lightbox() {
  const pathname = usePathname();
  const d = getDict(localeFromPathname(pathname)).lightbox;
  return (
    <dialog className="lightbox" aria-label={d.viewer}>
      <button className="lightbox__close" data-lightbox-close type="button" aria-label={d.close}>
        ✕
      </button>
      <div className="lightbox__nav lightbox__nav--prev">
        <button data-lightbox-prev type="button" aria-label={d.prev}>
          ←
        </button>
      </div>
      <figure className="lightbox__figure">
        <img src="" alt="" />
        <figcaption className="lightbox__cap">
          <span data-lightbox-caption></span>
          <span>{d.hint}</span>
        </figcaption>
      </figure>
      <div className="lightbox__nav lightbox__nav--next">
        <button data-lightbox-next type="button" aria-label={d.next}>
          →
        </button>
      </div>
    </dialog>
  );
}
