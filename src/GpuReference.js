// Mirrors HP backend/training/estimates.py and backend/training/spec.py.
export const gpuReferenceRates = [
  { chip: "T4", memoryGb: 16, usdPerHour: 0.59 },
  { chip: "L4", memoryGb: 24, usdPerHour: 0.80 },
  { chip: "A10G", memoryGb: 24, usdPerHour: 1.10 },
  { chip: "A100", memoryGb: 40, usdPerHour: 3.73 },
];

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatReferenceCost(dollars) {
  return dollars > 0 && dollars < 0.01 ? "< $0.01" : usd.format(dollars);
}

export function estimateGpuCost(gpuHours, hourlyRate) {
  return formatReferenceCost(gpuHours * hourlyRate);
}
