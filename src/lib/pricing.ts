/* Vekt pricing: the ONE place prices live (owner decision 2026-12-21: $39 list, $29 launch price).
   To end the launch window, set launchActive to false: every Buy line then shows the list price only. */
export const pricing = {
  currency: '$',
  list: 39,
  launch: 29,
  launchActive: true,
};
export const currentPrice = () => (pricing.launchActive ? pricing.launch : pricing.list);
