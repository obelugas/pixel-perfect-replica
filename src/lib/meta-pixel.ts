// Meta (Facebook) Pixel. The base snippet loads in the document head from the
// root route; this module sends the events. The ID is public by design, so it
// lives in the code rather than in Secrets.
export const META_PIXEL_ID = "2269360130277954";

type MetaEvent = "PageView" | "ViewContent" | "AddToCart" | "InitiateCheckout";

// The standard-event fields this store sends, named as Meta expects them.
interface MetaEventParams {
  readonly content_ids?: ReadonlyArray<string>;
  readonly content_name?: string;
  readonly content_type?: "product" | "product_group";
  readonly value?: number;
  readonly currency?: string;
  readonly num_items?: number;
}

declare global {
  interface Window {
    fbq?: (command: "track", event: MetaEvent, params?: MetaEventParams) => void;
  }
}

// Standard Meta snippet: defines the fbq queue, loads fbevents.js and inits
// the pixel. PageView is not sent here: the root route sends it on every
// navigation, the first one included, so the first page is not counted twice.
export const metaPixelSnippet = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');`;

// Called only from effects and event handlers, so it always runs in the browser.
// fbq is missing when an ad blocker stops the snippet; the event is then skipped.
export function trackMetaEvent(event: MetaEvent, params?: MetaEventParams): void {
  if (window.fbq === undefined) {
    return;
  }
  if (params === undefined) {
    window.fbq("track", event);
    return;
  }
  // Sums of prices pick up float noise (209.69999…); Meta gets whole cents.
  const value = params.value === undefined ? undefined : Math.round(params.value * 100) / 100;
  window.fbq("track", event, { ...params, value });
}

// Shopify IDs come as gid://shopify/Product/123; Meta catalogs use the number.
export function shopifyNumericId(gid: string): string {
  return gid.split("/").pop() ?? gid;
}
