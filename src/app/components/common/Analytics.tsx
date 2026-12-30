import Script from "next/script";

/**
 * GA4 loader. The small init snippet runs right away so every event is queued
 * in `dataLayer`; the heavy gtag.js file loads after the page has finished
 * loading (`lazyOnload`), keeping it off the critical path. Queued events are
 * sent as soon as it arrives.
 */
export default function Analytics({ gaId }: { gaId: string }) {
  return (
    <>
      <Script
        id="ga-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
        }}
      />
      <Script
        id="ga-lib"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="lazyOnload"
      />
    </>
  );
}
