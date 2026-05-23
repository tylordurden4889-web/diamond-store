"use client";

import Script from "next/script";

export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const fb = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  const tt = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;

  return (
    <>
      {/* Google Analytics 4 */}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga}', { page_path: window.location.pathname });
            `}
          </Script>
        </>
      )}

      {/* Meta (Facebook) Pixel */}
      {fb && (
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
              document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${fb}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* TikTok Pixel */}
      {tt && (
        <Script id="tiktok-pixel" strategy="afterInteractive">
          {`
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=i+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
              ttq.load('${tt}');
              ttq.page();
            }(window, document, 'ttq');
          `}
        </Script>
      )}
    </>
  );
}

// helpers usable in any client component
export const track = {
  viewItem: (id: string, name: string, value: number) => {
    if (typeof window === "undefined") return;
    (window as any).gtag?.("event", "view_item", { items: [{ item_id: id, item_name: name }], value });
    (window as any).fbq?.("track", "ViewContent", { content_ids: [id], value, currency: "LKR" });
    (window as any).ttq?.track?.("ViewContent", { content_id: id, value, currency: "LKR" });
  },
  addToCart: (id: string, value: number) => {
    if (typeof window === "undefined") return;
    (window as any).gtag?.("event", "add_to_cart", { value });
    (window as any).fbq?.("track", "AddToCart", { content_ids: [id], value, currency: "LKR" });
    (window as any).ttq?.track?.("AddToCart", { content_id: id, value, currency: "LKR" });
  },
  beginCheckout: (value: number) => {
    if (typeof window === "undefined") return;
    (window as any).gtag?.("event", "begin_checkout", { value });
    (window as any).fbq?.("track", "InitiateCheckout", { value, currency: "LKR" });
    (window as any).ttq?.track?.("InitiateCheckout", { value, currency: "LKR" });
  },
  purchase: (id: string, value: number) => {
    if (typeof window === "undefined") return;
    (window as any).gtag?.("event", "purchase", { transaction_id: id, value, currency: "LKR" });
    (window as any).fbq?.("track", "Purchase", { value, currency: "LKR" });
    (window as any).ttq?.track?.("CompletePayment", { value, currency: "LKR" });
  },
};
