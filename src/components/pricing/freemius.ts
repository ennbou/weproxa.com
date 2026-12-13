// The Freemius product the pricing page sells. Copy the three values from the
// Freemius Developer Dashboard: Plans → Get Checkout → Overlay Code. The public
// key is the one Freemius puts in that snippet for web pages, so it is safe to
// publish. Never put the secret key here.
export const FREEMIUS_PRODUCT_ID = '48797';
export const FREEMIUS_PLAN_ID = '86193';
export const FREEMIUS_PUBLIC_KEY = 'pk_f7479366820b606d01be6d3d730db';

/** Shown at the top of the checkout. Freemius asks for a square image. */
export const FREEMIUS_IMAGE = 'https://weproxa.com/favicon.png';

/** The Professional plan's only pricing: one license key, active on up to 2 devices. */
export const FREEMIUS_LICENSES = 2;

export type BillingCycle = 'monthly' | 'annual' | 'lifetime';

export function isFreemiusConfigured(): boolean {
  return Boolean(FREEMIUS_PRODUCT_ID && FREEMIUS_PLAN_ID && FREEMIUS_PUBLIC_KEY);
}

/**
 * Freemius's hosted checkout page. Each buy link points here, so a purchase still
 * works when the overlay script is blocked or has not loaded yet.
 */
export function hostedCheckoutUrl(cycle: BillingCycle, trial: boolean): string {
  const url = new URL(
    `https://checkout.freemius.com/product/${FREEMIUS_PRODUCT_ID}/plan/${FREEMIUS_PLAN_ID}/licenses/${FREEMIUS_LICENSES}/`,
  );
  url.searchParams.set('billing_cycle', cycle);
  if (trial) {
    url.searchParams.set('trial', 'free');
  }
  return url.toString();
}
