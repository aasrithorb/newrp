import { useState } from "react";
import { formatReferenceCost, gpuReferenceRates } from "./GpuReference.js";

// Fluid Compute job rates, rate card v10. GPU and VRAM must both match.
const fluidRates = { T4: "0.49", L4: "0.65", A100: "1.95" };
const choices = gpuReferenceRates.filter(({ chip }) => Object.hasOwn(fluidRates, chip));
const examples = [
  { label: "Try a small test", chip: "T4", minutes: "60", repeat: "1" },
  { label: "Compare more memory", chip: "L4", minutes: "180", repeat: "1" },
  { label: "Plan ten repeat runs", chip: "T4", minutes: "180", repeat: "10" },
];
const plainReasons = {
  T4: "The lowest hourly rate in this comparison. Start here for a small test if your model fits in the available memory.",
  L4: "More space for the model and the examples it reads at once. It costs more per hour than the T4 in this comparison.",
  A100: "The most space of these choices. Compare it when a smaller option cannot fit the work, or when a measured faster run justifies the higher hourly rate.",
};
const defaultInputs = { gpus: "1", repeat: "1", hpMinutes: "180", fluidMinutes: "180" };

function numberInRange(raw, min, max, integer = false) {
  const value = Number(raw);
  return raw.trim() !== "" && Number.isFinite(value) && value >= min && value <= max &&
    (!integer || Number.isInteger(value)) ? value : null;
}

function EstimateField({ label, value, onChange, min, max, step = 1 }) {
  return <label>{label}<input type="number" min={min} max={max} step={step}
    value={value} onChange={event => onChange(event.target.value)} /></label>;
}

export function ComputeComparison() {
  const [chip, setChip] = useState("T4");
  const [input, setInput] = useState(defaultInputs);
  const [fluidOverride, setFluidOverride] = useState(null);
  const gpu = choices.find(item => item.chip === chip);
  const fluidRate = fluidOverride ?? fluidRates[chip];

  const gpus = numberInRange(input.gpus, 1, 64, true);
  const repeat = numberInRange(input.repeat, 1, 10000, true);
  const hpMinutes = numberInRange(input.hpMinutes, 0, 43200);
  const fluidMinutes = numberInRange(input.fluidMinutes, 0, 43200);
  const quote = numberInRange(fluidRate, 0, 1000);
  const valid = [gpus, repeat, hpMinutes, fluidMinutes, quote].every(value => value !== null);
  const hpCost = valid ? gpus * repeat * hpMinutes * gpu.usdPerHour / 60 : 0;
  const fluidCost = valid ? gpus * repeat * fluidMinutes * quote / 60 : 0;
  const max = Math.max(hpCost, fluidCost, 0.01);
  const gap = Math.round(Math.abs(hpCost - fluidCost) * 100) / 100;
  const difference = gap === 0 ? "Same estimated compute cost to the nearest cent" :
    `${hpCost < fluidCost ? "Hyperparameter" : "Fluid Compute"} is ${formatReferenceCost(gap)} lower in this scenario`;

  function bind(key) {
    return { value: input[key], onChange: value => setInput(current => ({ ...current, [key]: value })) };
  }

  return <section className="hp-cost-comparison" id="provider-comparison" aria-labelledby="provider-comparison-title">
    <header>
      <h2 className="hp-h2" id="provider-comparison-title">Compare provider compute costs</h2>
      <p>Try a sample first. The totals show the cost of renting the chip for one or more runs. The slower run can cost more even when its hourly rate is lower.</p>
    </header>
    <fieldset className="hp-cost-presets">
      <legend>Try an example</legend>
      {examples.map(example => <button key={example.label} type="button" onClick={() => {
        setChip(example.chip);
        setFluidOverride(null);
        setInput({ ...defaultInputs, repeat: example.repeat, hpMinutes: example.minutes, fluidMinutes: example.minutes });
      }}>{example.label}</button>)}
    </fieldset>
    <p className="hp-cost-reason"><strong>Why {chip}?</strong> {plainReasons[chip]}</p>
    <div className="hp-cost-inputs">
      <label>Machine<select value={chip} onChange={event => { setChip(event.target.value); setFluidOverride(null); }}>
        {choices.map(({ chip, memoryGb }) => <option key={chip} value={chip}>{chip} · {memoryGb} GB</option>)}
      </select></label>
      <EstimateField label="Chips used at the same time" min={1} max={64} {...bind("gpus")} />
      <EstimateField label="Number of runs" min={1} max={10000} {...bind("repeat")} />
      <EstimateField label="Hyperparameter minutes per run" min={0} max={43200} step="any" {...bind("hpMinutes")} />
      <EstimateField label="Fluid minutes per run" min={0} max={43200} step="any" {...bind("fluidMinutes")} />
      <EstimateField label="Fluid quote in USD per GPU-hour" min={0} max={1000} step="any" value={fluidRate} onChange={setFluidOverride} />
    </div>
    <div aria-live="polite" className="hp-cost-results">
      {valid ? <>
        <dl>
          <div><dt>Hyperparameter reference</dt><dd data-cost="hyperparameter">{formatReferenceCost(hpCost)}</dd><span aria-hidden="true" className="hp-cost-track"><i style={{ "--cost-share": hpCost / max }} /></span><small>{formatReferenceCost(gpu.usdPerHour)} per GPU-hour</small></div>
          <div><dt>Fluid Compute</dt><dd data-cost="fluid">{formatReferenceCost(fluidCost)}</dd><span aria-hidden="true" className="hp-cost-track"><i style={{ "--cost-share": fluidCost / max }} /></span><small>{formatReferenceCost(quote)} per GPU-hour</small></div>
        </dl>
        <p className="hp-cost-difference">{difference}.</p>
        <p>For Hyperparameter, {gpus} {gpus === 1 ? "chip" : "chips"} × {hpMinutes} minutes each × {repeat} {repeat === 1 ? "run" : "runs"} gives {formatReferenceCost(hpCost)} in this example.</p>
      </> : <p>Enter valid values in every field. Use whole numbers for GPUs and runs.</p>}
    </div>
    <p>Estimate only. The tool multiplies GPUs × runtime × hourly rate × runs. It excludes minimum billing increments, storage, transfer, taxes, and other charges. Check the actual quote and capacity before running.</p>
    <p>Fluid Compute is a third-party comparison option. Hyperparameter can display server-side Fluid account status when configured. This page does not launch Fluid jobs or send your inputs to Fluid. <a href="https://fluid.sh/pricing">Fluid published job pricing, rate card v10</a> · <a href="/legal/billing-refunds">Billing and refunds</a></p>
  </section>;
}
