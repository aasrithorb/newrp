import { Service } from "./Service.jsx";
import { URLs } from "./URLs.jsx";
import { Paths } from "./Resources.jsx";
import { Rates } from "./Rates.jsx";
import { PlanText } from "./PlanText.jsx";
import { Content } from "./Content.jsx";
export let GpuSpecs, FaqContent, Benchmarks, Markdown;
let a = (e, t, r, i, s) => ({
    id: e,
    name: t,
    memoryGb: r,
    arch: i,
    bandwidth: s,
    usdPerHour: Rates.o(Rates.catalog, t, r),
  }),
  l = [
    a("t4", "T4", 16, "Turing", "320 GB/s"),
    a("l4", "L4", 24, "Ada Lovelace", "300 GB/s"),
    a("l40s", "L40S", 48, "Ada Lovelace", "864 GB/s"),
    a("a100-40", "A100", 40, "Ampere", "1.6 TB/s"),
    a("a100-80", "A100", 80, "Ampere", "2.0 TB/s"),
    a("h100", "H100", 80, "Hopper", "3.35 TB/s"),
  ],
  c = [
    {
      model: "BERT-B",
      params: "110M",
      checkpoint: {
        criugpu: 2.5,
        fluid: 1.2,
      },
      restore: {
        criugpu: 1.7,
        fluid: 0.4,
      },
    },
    {
      model: "GPT2-S",
      params: "124M",
      checkpoint: {
        criugpu: 4.7,
        fluid: 1.6,
      },
      restore: {
        criugpu: 2.5,
        fluid: 0.8,
      },
    },
    {
      model: "BERT-L",
      params: "340M",
      checkpoint: {
        criugpu: 4.5,
        fluid: 1.6,
      },
      restore: {
        criugpu: 2.4,
        fluid: 0.8,
      },
    },
    {
      model: "GPT2-M",
      params: "355M",
      checkpoint: {
        criugpu: 8.2,
        fluid: 2.4,
      },
      restore: {
        criugpu: 3.6,
        fluid: 1.7,
      },
    },
    {
      model: "GPT2-L",
      params: "774M",
      checkpoint: {
        criugpu: 14.7,
        fluid: 3.8,
      },
      restore: {
        criugpu: 6.1,
        fluid: 3,
      },
    },
    {
      model: "Llama 3.2",
      params: "1B",
      checkpoint: {
        criugpu: 7.3,
        fluid: 2,
      },
      restore: {
        criugpu: 3.4,
        fluid: 1.3,
      },
    },
    {
      model: "GPT2-XL",
      params: "1.5B",
      checkpoint: {
        criugpu: 28.5,
        fluid: 6.1,
      },
      restore: {
        criugpu: 11.2,
        fluid: 5.4,
      },
    },
    {
      model: "Llama 3.2",
      params: "3B",
      checkpoint: {
        criugpu: 13.9,
        fluid: 3.3,
      },
      restore: {
        criugpu: 5.6,
        fluid: 2.6,
      },
    },
    {
      model: "Llama 3.1",
      params: "8B",
      checkpoint: {
        criugpu: 26.1,
        fluid: 5.9,
      },
      restore: {
        criugpu: 10.3,
        fluid: 5,
      },
    },
  ],
  u = [
    {
      title: "SOMA: Transactional Migration of Live Python Sessions Across Heterogeneous Runtimes",
      authors: "Eldar Hasanov, Ju Lin, Mohamed Fouzil Ali Syed Ali",
      where: "ACM Middleware 2026 Industry Track, pp. 58–65",
      href: Content.links.paper,
      kind: "paper",
    },
    {
      title: "Fluid: Portable State Capsules for Live GPU Workload Migration",
      authors: "Eldar Hasanov, Mohamed Fouzil Ali Syed Ali, Ju Lin",
      where: "Extended abstract, 2026",
      href: "",
      kind: "abstract",
    },
  ],
  h = {
    line: "Built at Clusy by researchers from UC Berkeley, Imperial College London, NVIDIA, NASA and USC.",
    founder: {
      name: "Eldar Hasanov",
      role: "Founder and CTO, leads Fluid’s migration engine",
      background:
        "BA in computer science, UC Berkeley. MSc in distributed systems, Imperial College London. Published with NVIDIA on distributed GPU training; LLM research at USC; applied ML with NASA.",
    },
    authors: ["Eldar Hasanov", "Mohamed Fouzil Ali Syed Ali", "Ju Lin"],
  };
GpuSpecs = {
  Y: [
    "AWS",
    "Google Cloud",
    "Azure",
    "Oracle Cloud",
    "CoreWeave",
    "Lambda",
    "Nebius",
    "Crusoe",
    "RunPod",
    "Vast.ai",
    "Together AI",
    "Modal",
    "IBM Cloud",
    "DigitalOcean",
    "Fluidstack",
    "TensorWave",
  ],
  B: c,
  Z: l,
  O: {
    t4: {
      vcpus: "4–16",
      ramGb: "16–64",
    },
    l4: {
      vcpus: "4–32",
      ramGb: "16–128",
    },
    l40s: {
      vcpus: "16",
      ramGb: "128",
    },
    "a100-40": {
      vcpus: "12",
      ramGb: "85",
    },
    "a100-80": {
      vcpus: "12",
      ramGb: "170",
    },
    h100: {
      vcpus: "16",
      ramGb: "256",
    },
  },
  s: u,
  g: {
    AWS: {
      src: "./fluid/providers/aws.svg",
      kind: "full",
    },
    "Google Cloud": {
      src: "./fluid/providers/gcp.svg",
      kind: "full",
    },
    Azure: {
      src: "./fluid/providers/azure.svg",
      kind: "mark",
    },
    Modal: {
      src: "./fluid/providers/modal.svg",
      kind: "full",
    },
    Lambda: {
      src: "./fluid/providers/lambda.svg",
      kind: "full",
    },
    CoreWeave: {
      src: "./fluid/clouds/coreweave.svg",
      kind: "full",
    },
    Nebius: {
      src: "./fluid/clouds/nebius.svg",
      kind: "full",
    },
    Crusoe: {
      src: "./fluid/clouds/crusoe.svg",
      kind: "full",
      light: true,
    },
    RunPod: {
      src: "./fluid/clouds/runpod.svg",
      kind: "full",
      light: true,
    },
    "Vast.ai": {
      src: "./fluid/clouds/vast.svg",
      kind: "full",
      light: true,
    },
    "Together AI": {
      src: "./fluid/clouds/together.svg",
      kind: "full",
    },
    "Oracle Cloud": {
      src: "./fluid/clouds/oracle.svg",
      kind: "full",
    },
    "IBM Cloud": {
      src: "./fluid/clouds/ibm.svg",
      kind: "full",
    },
    Hetzner: {
      src: "./fluid/clouds/hetzner.svg",
      kind: "mark",
    },
    Scaleway: {
      src: "./fluid/clouds/scaleway.svg",
      kind: "mark",
    },
    OVHcloud: {
      src: "./fluid/clouds/ovh.svg",
      kind: "mark",
    },
    Vultr: {
      src: "./fluid/clouds/vultr.svg",
      kind: "mark",
    },
    DigitalOcean: {
      src: "./fluid/clouds/digitalocean.svg",
      kind: "mark",
    },
    Paperspace: {
      src: "./fluid/clouds/paperspace.svg",
      kind: "mark",
    },
    Fluidstack: {
      src: "./fluid/clouds/fluidstack.svg",
      kind: "full",
      light: true,
    },
    Hyperstack: {
      src: "./fluid/clouds/hyperstack.svg",
      kind: "full",
    },
    "Voltage Park": {
      src: "./fluid/clouds/voltagepark.svg",
      kind: "full",
    },
    DataCrunch: {
      src: "./fluid/clouds/datacrunch.svg",
      kind: "full",
    },
    TensorWave: {
      src: "./fluid/clouds/tensorwave.webp",
      kind: "full",
      light: true,
    },
    Jarvislabs: {
      src: "./fluid/clouds/jarvislabs.png",
      kind: "full",
    },
    "Cudo Compute": {
      src: "./fluid/clouds/cudo.svg",
      kind: "full",
    },
    "Latitude.sh": {
      src: "./fluid/clouds/latitude.svg",
      kind: "full",
    },
  },
  J: h,
};
let d = ["NVIDIA T4"],
  p = {
    name: "Model development",
    gpus: d,
    specs: [
      {
        k: "Sources",
        v: "Uploads and Data Hub",
      },
      {
        k: "Models",
        v: "Small language models",
      },
      {
        k: "Review",
        v: "Approval before training",
      },
    ],
    price: {
      from: "$1 per hour",
      note: "for the whole sandbox: GPU, CPU and memory",
    },
    features: [
      {
        id: "pause",
        title: "Review data",
        body: "Inspect missing fields, duplicate rows and conflicting labels before preparing a split.",
        metric: "dataset profile",
      },
      {
        id: "never",
        title: "Keep provenance",
        body: "Keep the original examples and track the dataset version used in your training run.",
        metric: "versioned inputs",
      },
      {
        id: "fork",
        title: "Compare models",
        body: "Compare candidates against the task, budget and evidence your team needs.",
        metric: "reviewable shortlist",
      },
      {
        id: "rewind",
        title: "Approve training",
        body: "Review the generated scripts, runtime estimate and budget before starting the run.",
        metric: "a1f3c9 → 7be204",
      },
    ],
    cta: {
      primary: "Start a project",
      secondary: "Read the docs",
      docs: "http://localhost:3000/docs",
    },
  };
FaqContent = {
  sandboxes: p,
};
let f = {
  "hero": {
    "headline": "One workspace from brief to deployment",
    "split": 3,
    "sub": "Data owners, reviewers and developers can work from the same project brief. Each approval points to the version the team actually reviewed.",
    "primary": "Meet the team",
    "secondary": "Explore guides"
  },
  "index": [
    {
      "id": "spot",
      "n": "01",
      "name": "Workspace",
      "short": "Workspace"
    },
    {
      "id": "sandboxes",
      "n": "02",
      "name": "Training",
      "short": "Training"
    },
    {
      "id": "cloud",
      "n": "03",
      "name": "Deployment",
      "short": "Deployment"
    }
  ],
  "spot": {
    "name": "Workspace",
    "title": "Give every reviewer the same evidence",
    "lead": "Choose a workspace, describe the task and pin the source examples. Data owners can review proposed repairs while project reviewers inspect the exact artifact under consideration.",
    "specs": [
      {
        "k": "Source",
        "v": "Uploaded files or pinned public imports"
      },
      {
        "k": "Review",
        "v": "Duplicates, missing fields and conflicting labels"
      },
      {
        "k": "Access",
        "v": "Workspace-scoped projects and roles"
      },
      {
        "k": "Budget",
        "v": "Approved holds on prepaid credit"
      }
    ],
    "more": "Explore the comparison",
    "calc": {
      "title": "Plan your training capacity",
      "lead": "Explore a hypothetical monthly budget. Set a GPU count, two utilization scenarios and an hourly rate to compare their costs.",
      "note": "Illustrative capacity planning based on a 730-hour month. Review the actual training package before approving spend."
    }
  },
  "sandboxes": {
    "name": "Training",
    "title": "Make the training run reviewable",
    "lead": "Compare compatible base models, inspect the generated scripts and check the budget. Reviewers approve the specific package the execution provider will receive.",
    "specs": [
      {
        "k": "Inputs",
        "v": "Approved dataset and model revision"
      },
      {
        "k": "Package",
        "v": "Scripts, dependencies and configuration"
      },
      {
        "k": "Execution",
        "v": "Configured local or remote provider"
      },
      {
        "k": "Output",
        "v": "Run logs and adapter artifacts"
      }
    ],
    "more": "See the workflow",
    "features": [
      {
        "id": "pause",
        "title": "Profile the examples",
        "body": "Review measured data quality and confirm the training split."
      },
      {
        "id": "rewind",
        "title": "Keep the source",
        "body": "A pinned revision and checksum let the team trace imported examples."
      },
      {
        "id": "fork",
        "title": "Compare candidates",
        "body": "Inspect license, cost and task compatibility before selection."
      },
      {
        "id": "swap",
        "title": "Approve the package",
        "body": "Review the scripts, estimate and execution target before launch."
      },
      {
        "id": "grow",
        "title": "Register the adapter",
        "body": "Keep the trained version linked to its base model and evaluation report."
      }
    ],
    "close": {
      "title": "Know what changed",
      "body": "A changed artifact can require fresh approval before the next step."
    }
  },
  "cloud": {
    "name": "Deployment",
    "title": "Put the reviewed model to work",
    "lead": "Deploy an eligible registered version to a project endpoint. Use the playground to try a representative input, or connect the model to a Studio workflow.",
    "specs": [
      {
        "k": "Release",
        "v": "Registered model version"
      },
      {
        "k": "Evidence",
        "v": "Measured evaluation against a baseline"
      },
      {
        "k": "Access",
        "v": "Project endpoint and key"
      },
      {
        "k": "Testing",
        "v": "Playground and Studio previews"
      }
    ],
    "more": "Explore the comparison",
    "uses": [
      {
        "title": "Compare on a holdout",
        "body": "Inspect disagreements between the baseline and the tuned model on the same examples."
      },
      {
        "title": "Review exceptions",
        "body": "A missed or unverifiable quality target can require a written override."
      },
      {
        "title": "Preview a workflow",
        "body": "Add validation and inspect the execution trace before using real requests."
      },
      {
        "title": "Manage the endpoint",
        "body": "Use the deployment details for the approved version and rotate its project key when needed."
      }
    ],
    "facts": [
      "Versioned artifacts",
      "Project-scoped access",
      "Reviewable releases"
    ]
  },
  "close": {
    "title": "Bring your team’s first task",
    "body": "Show us a representative input and the output you want. Walk through how your team could measure, train and test it.",
    "primary": "Request a demo",
    "secondary": "Contact us"
  }
};
Benchmarks = { f };
Markdown = {
  q: () => "# Hyperparameter\n\nTrain a small language model for the task your team knows best. Describe the goal, bring examples and compare the tuned model against a baseline before deployment.\n\n## Build your first task-specific model\n\nPick the step in front of you, from preparing examples to testing the endpoint.\n\n- **Approve and fine-tune**. Review the exact training package and budget before a run starts.\n- **Inference API**. Use the project endpoint for an approved deployed model.\n- **Prepaid billing**. Review available credit, run holds and settled charges.\n- **Project brief**. Describe the job in plain language and define what success looks like.\n- **Model workflows**. Compose an application around a model and inspect how it runs.\n- **Cerebellum Cloud**. Explore configured remote inference and endpoint routing.\n- **Evaluate the model**. Compare the trained model with its baseline on approved examples.\n- **Select a base model**. Compare compatible models using the constraints that matter to your task.\n- **Prepare training data**. Profile your examples, inspect data quality and preserve the source.\n- **Deploy and test**. Serve an approved model version through a project endpoint.\n- **Approvals and evidence**. Review the actual artifact each decision applies to.\n- **Model registry**. Review trained adapters and the evidence behind each version.\n- **Workspaces and roles**. Keep projects, apps, approvals and credit scoped to the right team.\n\n## Know the budget before you train\n\nInspect the training estimate and fund the workspace before approving a paid run.\n\n- **T4**. Reference GPU rate of $0.59 per hour.\n- **L4**. Reference GPU rate of $0.80 per hour.\n- **A10G**. Reference GPU rate of $1.10 per hour.\n- **A100**. Reference GPU rate of $3.73 per hour.\n- **Fund the intended workspace**. Open Billing, confirm the workspace and use its funding instructions. Credit is posted after payment verification.\n- **Review charges**. Paid training requires enough credit for the approved hold. Billing activity records the final charge and returned unused credit.\n\n## What would you teach your model?\n\nExplore three example projects, each with a task you can define and a result you can check.\n\n- **Support ticket routing**. Train a small classifier to label incoming requests by intent.\n- **Prepare examples**. Pair historical ticket text with the queue labels your team uses. Review conflicting labels and remove sensitive data before import.\n- **Evaluate before rollout**. Hold out distinct tickets and compare the fine-tuned and base models. Inspect mistakes between neighboring queues.\n- **Document field extraction**. Turn recurring text fields into structured values.\n- **Define the target**. Pair each text example with the fields you expect, including how missing values should appear.\n- **Validate the output**. Use held-out documents and test both field accuracy and valid JSON in a Studio workflow.\n- **Internal summaries**. Create consistent summaries from recurring internal text.\n- **Show the expected format**. Provide examples of the intended length, tone and details to retain.\n- **Evaluate omissions**. Review representative outputs for missed facts, unsupported additions and formatting errors.\n\n",
  V: () => "# Hyperparameter for teams\n\nData owners, reviewers and developers can work from the same project brief. Each approval points to the version the team actually reviewed.\n\n## Give your team a shared path to production\n\nData owners, reviewers and developers can work from the same project brief. Each approval points to the version the team actually reviewed.\n\n- **Choose the workspace**. Use Settings to check which workspace is active before importing a dataset, saving an app or requesting funds.\n- **Assign approval responsibility**. Workspace administrators manage members and roles. Review and approval actions require the appropriate permissions.\n- **Inspect the pending decision**. Open the current proposal and inspect the underlying data, package, model version or benchmark suite.\n- **Review changes again**. An approval is bound to the reviewed artifact. A changed artifact can require a fresh decision.\n- **Review release evidence**. Deploy a registered version that has the required measured evaluation. A quality target that was missed or could not be verified can require a written reviewer override.\n- **Try the endpoint**. Test responses in the playground. Keep the project API key private and rotate it when needed. Deployment availability depends on the configured runtime.\n\n## Approvals and evidence\n\nReview the actual artifact each decision applies to.\n\n- **Inspect the pending decision**. Open the current proposal and inspect the underlying data, package, model version or benchmark suite.\n- **Review changes again**. An approval is bound to the reviewed artifact. A changed artifact can require a fresh decision.\n\n## Deploy and test\n\nServe an approved model version through a project endpoint.\n\n- **Review release evidence**. Deploy a registered version that has the required measured evaluation. A quality target that was missed or could not be verified can require a written reviewer override.\n- **Try the endpoint**. Test responses in the playground. Keep the project API key private and rotate it when needed. Deployment availability depends on the configured runtime.\n\n"
};
