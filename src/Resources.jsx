import { URLs } from "./URLs.jsx";
import { Calls } from "./Calls.jsx";
export let Paths, Team, Resources;
let t = [
  {
    slug: "llm-gpu-memory-calculator",
    section: "GPU costs and memory",
    title: "LLM GPU memory calculator for inference",
    description:
      "Estimate VRAM for Llama 3.1 8B, Qwen2.5 or a custom model. See how context length, concurrency, cache precision and quantization affect memory.",
  },
  {
    slug: "cloud-gpu-price-comparison",
    section: "GPU costs and memory",
    title: "Cloud GPU price comparison for T4, L4, L40S, A100 and H100",
    description:
      "Compare H100 prices at Fluid, Runpod, Lambda and Modal. Filter Fluid’s rates by VRAM and budget, check a quote and export job, daily and weekly costs as CSV.",
  },
  {
    slug: "a100-vs-h100-training-cost",
    section: "GPU costs and memory",
    title: "When does an H100 cost less per training run than an A100?",
    description:
      "Use measured training time or token throughput to compare GPU costs per job, find the break-even point and estimate how many runs fit your budget.",
  },
  {
    slug: "spot-gpu-cost-calculator",
    section: "GPU costs and memory",
    title: "Spot vs. on-demand GPU cost calculator",
    description:
      "Compare the cost of finishing a GPU job on spot and on-demand machines. See how much time you can spend on checkpoints and replay before the savings disappear.",
  },
  {
    slug: "l4-vs-l40s-vs-a100",
    section: "GPU costs and memory",
    title: "L4 vs. L40S vs. A100 for LLM inference",
    description:
      "Compare memory capacity and hourly cost for four GPU configurations, then check how much throughput a larger GPU needs to pay for itself.",
  },
  {
    slug: "cloud-gpu-cli",
    section: "Running and recovering jobs",
    title: "Run a Python script on a cloud GPU from the command line",
    description:
      "Build a Fluid CLI command for a local project, compare connected cloud offers or use prepaid GPU credit, then download the trained model and metrics.",
  },
  {
    slug: "move-python-job-between-clouds",
    section: "Running and recovering jobs",
    title: "How to move a running Python job between clouds",
    description:
      "Follow an AWS to Lambda round trip, check whether your job can move and use the Fluid CLI to preview a destination, transfer state and verify progress.",
  },
  {
    slug: "resume-pytorch-training-checkpoint",
    section: "Running and recovering jobs",
    title: "How to resume PyTorch training on another GPU",
    description:
      "Download a runnable checkpoint example, compare a restarted run with uninterrupted training, and see when Fluid can move a live job between clouds.",
  },
  {
    slug: "coding-agent-gpu-jobs",
    section: "Running and recovering jobs",
    title: "Run Python on a GPU with Claude Code or Codex",
    description:
      "Connect your coding agent to Fluid, compare GPU quotes for a Python script, and follow the job from launch to logs and results.",
  },
  {
    slug: "pytorch-cuda-out-of-memory",
    section: "Running and recovering jobs",
    title: "How to fix CUDA out of memory in PyTorch",
    description:
      "Read a CUDA memory error, measure peak usage during a training step and check whether Fluid can retry a failed iteration on a larger GPU.",
  },
  {
    slug: "gpu-migration-benchmarks",
    section: "Running and recovering jobs",
    title: "GPU migration benchmarks for checkpoint and restore",
    description:
      "Compare checkpoint and restore times for nine models, download the timing data and see which steps contribute to a real migration pause.",
  },
  {
    slug: "fluid-vs-modal",
    section: "Provider comparisons",
    title: "Fluid vs. Modal for GPU training and batch inference",
    description:
      "Compare a stateful Python training run with parallel GPU inference. See when to use Modal Functions and how to run a Fluid job in your Modal workspace.",
  },
  {
    slug: "fluid-vs-runpod",
    section: "Provider comparisons",
    title: "Fluid vs. Runpod for GPU jobs, Pods and inference",
    description:
      "Choose a GPU workspace, a recoverable Python job or an inference endpoint. Follow a model from a Runpod notebook to a Fluid training run and back.",
  },
];
((Paths = {
  f: t,
}),
  [...t.map(({ slug: e }) => `/guides/${e}`)]);
let n = [
  "compute",
  "enterprise",
  "pricing",
  "events",
  "about",
  "contact",
  "cases",
  "guides",
  "terms-of-use",
  "privacy-policy",
  "security",
  "privacy",
  "terms",
  "sandboxes",
  "sandbox",
  "meet",
  "chat",
  "intro",
  "investor",
  "app",
  "docs",
  "get-team",
  "api",
  "auth",
  "ingest",
  "install",
  "skill",
  "login",
  "logout",
  "signin",
  "signup",
  "signout",
  "account",
  "settings",
  "billing",
  "dashboard",
  "console",
  "status",
  "health",
  "fluid",
  "portal",
  "missing",
  "moved",
  "404",
  "500",
  "sitemap",
  "robots",
  "llms",
  "llms-full",
  "favicon",
  "icon",
  "apple-icon",
  "manifest",
  "opengraph-image",
  "twitter-image",
  "admin",
  "manage",
  "connect",
  "onboarding",
  "meeting",
  "embed",
  "blog",
  "changelog",
  "research",
  "paper",
  "careers",
  "jobs",
  "help",
  "support",
  "legal",
  "team",
  "customers",
  "partners",
  "press",
  "brand",
  "download",
  "start",
  "new",
  "home",
  "index",
  "www",
];
Team = {
  U: "https://fluid.sh/investor",
  i: ["ju", "eldar", "fouzil", "tina"],
  e: n,
  D: true,
};
let i = "[A-Za-z0-9_-]+",
  a = "[a-z0-9-]+",
  s = RegExp(`^${i}$`),
  l = RegExp(`^${a}$`),
  c = new Set(["opengraph-image", "twitter-image"]),
  u = new Set(n);
function d(e) {
  return l.test(e) && !Calls.y(e) && !c.has(e);
}
let f = (e) => `/meet/manage/${encodeURIComponent(e)}`;
(n.join("|"),
  (Resources = {
    J: i,
    h: a,
    z: function (e) {
      let [t, n, r, o, ...i] = e.split("/");
      if ("" !== t || "meet" !== n || void 0 === r || i.length > 0) return null;
      if ("manage" === r)
        return void 0 !== o && s.test(o)
          ? {
              kind: "manage",
              token: o,
            }
          : null;
      return d(r)
        ? void 0 === o
          ? {
              kind: "person",
              member: r,
              type: "meeting",
            }
          : "chat" === o
            ? {
                kind: "person",
                member: r,
                type: "chat",
              }
            : null
        : null;
    },
    I: (e) => URLs.l(f(e)),
    M: function (e) {
      var t;
      return "manage" === e.kind
        ? f(e.token)
        : d((t = e.member)) && !u.has(t)
          ? "chat" === e.type
            ? `/${e.member}/chat`
            : `/${e.member}`
          : void 0;
    },
    q: d,
    O: f,
  }));
