/* Vekt Pro pricing helpers. The prices themselves live in pro-launch.ts (`pro.price`), beside the release switch
   and the checkout URL. The upgrade from Vekt is the difference between the two products, derived from Vekt's own
   pricing.ts so the two can never drift: $40 at list ($79 - $39), $30 for Vekt launch buyers ($59 - $29). */
import { pricing as vekt } from './pricing';
import { pro } from './pro-launch';

export const proPricing = pro.price;
export const proCurrentPrice = () => (proPricing.launchActive ? proPricing.launch : proPricing.list);
export const upgradeAtList = () => proPricing.list - vekt.list;
export const upgradeForLaunchBuyers = () => proPricing.launch - vekt.launch;
export const vektPricing = vekt;
