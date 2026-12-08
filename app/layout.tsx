import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import { SITE_URL } from '@/lib/supabase/config';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Geo&Land Kosova — Geoinformation, Surveying & GIS',
    template: '%s · Geo&Land Kosova',
  },
  icons: { icon: { url: '/favicon.png', type: 'image/png', sizes: '128x128' } },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#16232a',
};

const THEME_INIT = `(function(){try{var s=localStorage.getItem('theme');var t=s==='dark'||s==='light'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();`;

const INTRO_GATE = `(function(){try{
  var path=location.pathname.replace(/\\/+$/,'')||'/';
  var home=path==='/'||path==='/index.html';
  var hashed=location.hash&&location.hash!=='#';
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen=false;
  try{seen=sessionStorage.getItem('geoland:intro:v1')==='1';}catch(e){seen=false;}
  if(!home||hashed||reduce||seen)return;
  document.documentElement.classList.add('gl-intro-pending');
  window.__glIntroBootAt=Date.now();
  window.setTimeout(function(){
    if(!document.getElementById('geoland-intro')){
      document.documentElement.classList.remove('gl-intro-pending');
    }
  },8000);
}catch(e){document.documentElement.classList.remove('gl-intro-pending');}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT}
        </Script>
        <Script id="geoland-intro-gate" strategy="beforeInteractive">
          {INTRO_GATE}
        </Script>
        {children}
      </body>
    </html>
  );
}
