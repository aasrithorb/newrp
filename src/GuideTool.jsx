import { useState } from "react";

import { estimateGpuCost, gpuReferenceRates } from "./GpuReference.js";

const prices = Object.fromEntries(gpuReferenceRates.map(({ chip, usdPerHour }) => [chip, usdPerHour]));

function Budget({ compare }) {
  const [hours, setHours] = useState(2);
  const [gpu, setGpu] = useState("T4");
  const amount = rate => estimateGpuCost(hours, rate);
  return <section className={compare ? "_6vqRkq_inputs" : "cph_RW_tool"}>
    <h3>{compare ? "Compare reference costs" : "Estimate the training budget"}</h3>
    <p>GPU-hours are GPU count × runtime in hours. These reference estimates exclude other charges.</p>
    <div className="cph_RW_settings">
      <label>Estimated GPU hours <input type="number" min="0" max="8760" step="0.25" value={hours}
        onChange={event => setHours(Math.min(8760, Math.max(0, Number(event.target.value))))}/></label>
      {!compare && <label>GPU <select value={gpu} onChange={event => setGpu(event.target.value)}>
        {Object.keys(prices).map(chip => <option key={chip}>{chip}</option>)}</select></label>}
    </div>
    <div className={compare ? "_6vqRkq_result" : "cph_RW_verdict"} aria-live="polite">
      {compare ? <table><thead><tr><th>GPU</th><th>Per hour</th><th>Estimate</th></tr></thead>
        <tbody>{Object.entries(prices).map(([chip, rate]) => <tr key={chip}><th>{chip}</th><td>${rate.toFixed(2)}</td><td>{amount(rate)}</td></tr>)}</tbody></table>
        : <strong>{amount(prices[gpu])} for {hours} GPU hours on {gpu}</strong>}
    </div>
  </section>;
}

function RequestBuilder() {
  const [prompt, setPrompt] = useState("Route this ticket: I was charged twice.");
  const [limit, setLimit] = useState(64);
  return <section className="_4mgDKW_builder"><h3>Build a playground request</h3>
    <div className="_4mgDKW_grid"><label>Prompt<textarea aria-label="Prompt" value={prompt} maxLength={65536} onChange={e => setPrompt(e.target.value)}/></label>
      <label>Maximum output tokens<input type="number" min="1" max="2048" value={limit} onChange={e => setLimit(Math.max(1, Math.min(2048, Math.trunc(Number(e.target.value)))))}/></label></div>
    <div className="_4mgDKW_snippet"><p>POST /api/projects/&#123;project_id&#125;/playground</p>
      <pre>{prompt.trim() ? JSON.stringify({prompt, max_tokens:limit}, null, 2) : "Enter a prompt to build the request."}</pre></div>
    <p>Preview only. Send the payload from your application with the deployed project’s bearer key.</p>
  </section>;
}

function SampleProfile() {
  const [value,setValue] = useState('{"text":"Password reset","label":"Access"}\n{"text":"Duplicate charge","label":"Billing"}');
  const rows=value.split(/\r?\n/).filter(line=>line.trim());
  let valid=0;
  const labels=new Set();
  for (const row of rows) {
    try {
      const record=JSON.parse(row);
      if (typeof record?.text === "string" && record.text.trim() && typeof record.label === "string" && record.label.trim()) {
        valid++; labels.add(record.label);
      }
    } catch { /* An incomplete line is counted below while the reader types. */ }
  }
  return <section className="sQ47Hq_box"><h3>Profile a tiny JSONL sample</h3>
    <label className="sQ47Hq_controls">One text and label pair per line<textarea rows="4" value={value} onChange={e=>setValue(e.target.value)}/></label>
    <p className="sQ47Hq_result" role="status">{valid} valid examples · {labels.size} distinct labels · {rows.length-valid} lines to review</p>
    <p>This local preview checks the two fields in this example. Open Data Hub for the project’s full measured profile.</p>
  </section>;
}

const reviews = {
  "move-python-job-between-clouds": {title:"Check release readiness",style:"_4dGroG_check",steps:["Identify the registered version","Review measured evaluation evidence","Try a representative input in the playground"]},
  "pytorch-cuda-out-of-memory": {title:"Inspect the approval",style:"_48ulSW_reader",steps:["Identify the artifact under review","Verify the version matches the proposed action","Review the updated budget or release evidence"]},
  "spot-gpu-cost-calculator": {title:"Review your workspace",style:"jY12XG_panel",steps:["Confirm the active workspace","Identify the project reviewer","Check the available workspace credit"]},
};
function Review({review}) {
  const [checked,setChecked]=useState([]);
  return <section className={review.style}><h3>{review.title}</h3>
    {review.steps.map(step=><p key={step}><label><input type="checkbox" checked={checked.includes(step)}
      onChange={e=>setChecked(e.target.checked ? [...checked,step] : checked.filter(s=>s!==step))}/> {step}</label></p>)}
    <p role="status">{checked.length} of {review.steps.length} reviewed</p></section>;
}
export function GuideTool({slug}) {
  if (reviews[slug]) return <Review review={reviews[slug]}/>;
  if (slug === "cloud-gpu-cli") return <RequestBuilder/>;
  if (slug === "llm-gpu-memory-calculator") return <SampleProfile/>;
  return <Budget compare={slug === "cloud-gpu-price-comparison"}/>;
}

