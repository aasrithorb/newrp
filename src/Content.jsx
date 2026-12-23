import { Setup } from "./Setup.jsx";
import { URLs } from "./URLs.jsx";
export let Content;
let t = "vhVJJM3j2NQ",
  recording = {
    href: `https://www.youtube.com/watch?v=${t}`,
    embed: `https://www.youtube-nocookie.com/embed/${t}`,
    poster: "./fluid/events/middleware-2026-soma.jpg",
    label: "backup recording",
  };
const workspace = "http://localhost:3000";
const contactEmail = "aasrith@orbplatforms.com";
const callUrl = "https://cal.com/aasrith-hpo/30min";
let links = {
    start: workspace + "/login",
    dashboard: workspace + "/runs",
    sandboxes: workspace + "/projects/new",
    docs: "/guides",
    studio: "/studio",
    skill: Setup.V,
    llms: "./llms.txt",
    computeMd: "./fluid/index.md",
    enterpriseMd: "./fluid/enterprise.md",
    status: "https://status.fluid.sh",
    security: `${URLs.S}/security`,
    privacy: workspace + "/legal/privacy",
    terms: workspace + "/legal/terms",
    calls: callUrl,
    meet: callUrl,
    meetDirect: callUrl,
    meetEmbed: "https://www.clusy.io/meet/chat/embed",
    contact: "/contact",
    blog: "https://clusy.io/blog",
    x: "https://x.com/fluid_sh",
    linkedin: "https://www.linkedin.com/company/fluid-compute/",
    yc: "https://www.ycombinator.com/companies/fluid",
    paper: "/guides",
    abstract: "",
  },
  booking = {
    label: "Book a call",
    demo: "Book a call",
    button: "Book a call",
    length: "30 minutes with the team",
  },
  solutions = {
    label: "Solutions",
    items: [
      {
        id: "sandboxes",
        name: "Data & Models",
        line: "Prepare examples and choose a base model",
        href: "/#sandboxes",
      },
      {
        id: "jobs",
        name: "Training & Studio",
        line: "Fine-tune, evaluate and deploy your models",
        href: "/#jobs",
      },
    ],
  },
  l = "python train.py --config recipe.json",
  setup = {
    line: Setup.y,
    lead: "Copy an example brief",
    setup: {
      title: "Start with a project brief",
      how: "Paste into the project assistant and adapt it to your task.",
      copy: "Copy prompt",
      copied: "Copied",
      next: "Copied. Paste it into the Hyperparameter project assistant.",
    },
    works: ["Classification", "Extraction", "Summarization", "QA"],
    body: "Paste this line into your coding agent. Sign in and approve the clouds you want to connect. Start a new session to load the tools. Setup runs no jobs.",
    extras: [
      {
        name: "CLI",
        example: l,
      },
      {
        name: "MCP",
        example: "run · move · suspend · resume · logs",
      },
      {
        name: "Markdown",
        example: "every page has a .md twin",
      },
      {
        name: "llms.txt",
        example: `${new URL(URLs.S).host}/llms.txt`,
      },
    ],
  },
  enterprise = {
    title: "State-of-the-art GPU orchestration for GPU clouds | Fluid",
    hero: {
      headlines: {
        hyperbolic: "State-of-the-Art Migration Infrastructure",
      },
      sub: "Move Python jobs between GPUs, clouds and regions. Fluid saves the running program at a safe point so training can continue on another machine without starting over.",
      primary: "Talk to us",
      secondary: "Read the paper",
    },
    stages: [
      {
        id: "capture",
        step: "Capture",
        title: "Capture a running Python job",
        body: "Fluid saves the state of a supported program from inside its process. You can keep your training loop and skip writing checkpoint code.",
        points: [
          "Model weights and optimizer state",
          "Loop position and working files",
          "A fingerprint check before handoff",
        ],
      },
      {
        id: "move",
        step: "Move",
        title: "Move it while it runs",
        body: "In a published CPU to T4 test, the session stayed available through setup. It paused for about 22 seconds while Fluid drained requests, transferred state and checked the destination.",
        bars: {
          label: "One measured migration",
          rows: [
            {
              name: "Paused",
              share: 22.2 / 77,
              text: "22.2 s",
              ours: true,
            },
            {
              name: "Full move¹",
              share: 1,
              text: "77 s",
            },
          ],
        },
        note: "¹ SOMA, section 4.4. This small test used 77.5 KiB of compressed state. Total time includes setup and cleanup. A training job with more state can take longer.",
      },
      {
        id: "anywhere",
        step: "Anywhere",
        title: "Hardware-independent by design",
        body: "Fluid rebuilds the program on a compatible destination. A job using GPU tensors needs a GPU with enough free memory.",
        points: ["Across GPU types", "Across providers", "Across regions", "Across x86_64 and arm64"],
      },
    ],
    useCases: {
      title: "What fleets do with live migration",
      items: [
        {
          name: "Planned maintenance",
          body: "Move supported jobs to another node before repairs or upgrades. Check the handoff before releasing the source machine.",
        },
        {
          name: "Training on spot GPUs",
          body: "Use the notice period before a machine is reclaimed to save a running job and move it to another GPU.",
        },
        {
          name: "Pack jobs, free whole nodes",
          body: "Defragment the fleet live: consolidate scattered jobs onto fewer GPUs and hand whole nodes back for the big runs.",
        },
        {
          name: "Elastic compute",
          body: "Grow a job onto a bigger GPU the moment it needs one, and move it to a new environment as the work changes.",
        },
        {
          name: "Regional requirements",
          body: "Move workloads between regions to meet data-residency rules, follow free capacity or chase cheaper power.",
        },
        {
          name: "Sell your spare capacity",
          tag: "For GPU clouds",
          body: "Offer spare GPUs for interruptible work. Give jobs time to save their state before reclaiming a machine.",
        },
      ],
    },
    proof: {
  "title": "Read a paired comparison",
  "body": "Switch models to explore an illustrative timing comparison. A real project uses its own measured results to evaluate the baseline and adapter."
},
    stack: {
      title: "Integrates with your stack",
      body: "The engine runs in user space inside your own infrastructure, on the schedulers, frameworks and hardware your fleet already runs.",
      logos: [
        {
          name: "Kubernetes",
          src: "./fluid/stack/kubernetes.svg",
          kind: "mark",
        },
        {
          name: "Slurm",
          src: "./fluid/stack/slurm.svg",
          kind: "mark",
        },
        {
          name: "PyTorch",
          src: "./fluid/stack/pytorch.svg",
          kind: "mark",
        },
        {
          name: "TensorFlow",
          src: "./fluid/stack/tensorflow.svg",
          kind: "mark",
        },
        {
          name: "NVIDIA",
          src: "./fluid/stack/nvidia.svg",
          kind: "mark",
        },
        {
          name: "Python",
          src: "./fluid/stack/python.svg",
          kind: "mark",
        },
        {
          name: "Linux",
          src: "./fluid/stack/linux.svg",
          kind: "mark",
        },
        {
          name: "NumPy",
          src: "./fluid/stack/numpy.svg",
          kind: "mark",
        },
      ],
      facts: [
        "No root, no kernel module",
        "Agents only dial out; an owner approves each host",
        "SOC 2 Type I report",
      ],
    },
    team: {
      line: "Built by Orb Platforms Private Limited.",
      cta: "Meet the team",
    },
    how: {
      title: "Objects, not pages of memory",
      body: "Process snapshots copy memory pages, and need the same hypervisor or the same GPU chip to come back. Fluid captures the program’s live objects and how they relate: the optimizer still points at the restored parameters, tied weights still share storage. The destination rebuilds and verifies them before the job goes on. Where a capsule can’t represent a workload, a CRIU-based snapshot handles eligible same-chip moves.",
      steps: [
        {
          name: "Capture",
          body: "From inside the running process, with no root: execution position, live host and GPU objects, shared storage.",
        },
        {
          name: "Carry",
          body: "A portable capsule, smaller than a process snapshot, streamed to durable storage.",
        },
        {
          name: "Verify",
          body: "The destination rebuilds every object and checks it against its digest.",
        },
        {
          name: "Resume",
          body: "The loop goes on from the step it was on, on a different chip, provider or architecture.",
        },
      ],
    },
    deploy: {
      title: "Runs inside your infrastructure",
      items: [
        "User space: no root, no kernel module",
        "Agents only dial out; an owner approves each host",
        "SOC 2 Type I report",
      ],
    },
    research: {
      title: "Read the research",
      body: "The engine is published. The numbers on this page come from these papers.",
    },
    ask: {
      line: "Running a GPU fleet? Tell us about it.",
      cta: "Talk to us",
    },
    close: {
      title: "Talk to us",
      body: "Put live migration in your fleet. Licensing is per fleet, so the first step is a call about yours.",
      primary: "Book a call",
      secondary: "Contact us",
    },
  },
  about = {
  "hero": {
    "headline": "Build your model with Hyperparameter",
    "lead": "You know what a good answer looks like. Give Hyperparameter a few examples and a goal, then see how closely a fine-tuned model can match them."
  },
  "research": {
    "title": "Start with a decision",
    "body": "What should the model do when a customer asks for a refund and a password reset in the same message? Define the output and give your reviewers examples of the boundary.",
    "published": "A held-out set lets you check whether the tuned model makes that decision more reliably than its base model.",
    "cta": "Explore the guides"
  },
  "funding": {
    "title": "Bring your own evidence",
    "body": "Upload examples or choose a public dataset. Data Hub records the source revision and lets you review the license, file and sample before training.",
    "backers": [
      {
        "name": "Hugging Face",
        "href": "http://localhost:3000/data-hub"
      },
      {
        "name": "Kaggle",
        "href": "http://localhost:3000/data-hub"
      }
    ]
  },
  "founders": {
    "title": "Inside a project",
    "people": [
      {
        "name": "Choose your source",
        "role": "Project workflow",
        "bio": "Upload a file or import a supported public dataset. Select the training source when the project contains several files.",
        "links": [
          [
            "View guide",
            "/guides/llm-gpu-memory-calculator"
          ]
        ]
      },
      {
        "name": "Inspect the package",
        "role": "Project workflow",
        "bio": "Review the training specification, generated scripts, configuration, pinned dependencies and estimates. Changes to reviewed inputs can require a new approval.",
        "links": [
          [
            "View guide",
            "/guides/a100-vs-h100-training-cost"
          ]
        ]
      },
      {
        "name": "Choose evaluation inputs",
        "role": "Project workflow",
        "bio": "Use a held-out split or review a proposed benchmark suite. An overlap check can block evaluation when the test data is too similar to training data.",
        "links": [
          [
            "View guide",
            "/guides/gpu-migration-benchmarks"
          ]
        ]
      }
    ]
  },
  "backgrounds": {
    "label": "What you can build",
    "items": [
      {
        "name": "Ticket routing"
      },
      {
        "name": "Field extraction"
      },
      {
        "name": "Internal summaries"
      }
    ]
  }
},
  footer = {
    line: "A workspace for training and evaluating task-specific models.",
    columns: [
      {
        title: "Product",
        links: [
          ["Hyperparameter", "/"],
          ...solutions.items.map((e) => [e.name, e.href]),
          ["Enterprise", "/enterprise"],
          ["Pricing", "/pricing"],
          ["Case studies", "/cases"],
          ["Model guides", "/guides"],
          ["Docs", links.docs],
          
        ],
      },
      {
        title: "Workspace",
        links: [
          ["Studio", links.studio],
          ["Evaluations", workspace + "/evaluations"],
          
        ],
      },
      {
        title: "For agents",
        links: [
          ["Project brief", workspace + "/projects/new"],
          ["Data Hub", workspace + "/data-hub"],
          ["Model registry", workspace + "/models"],
        ],
      },
      {
        title: "Company",
        links: [
          ["About", "/about"],
          
          ["Events", "/events"],
          [booking.label, links.calls],
          ["Contact", links.contact],
          
          ["Privacy", links.privacy],
          ["Terms", links.terms],
        ],
      },
    ],
    copyright: "© 2026 Hyperparameter",
    by: "Hyperparameter is operated by Orb Platforms Private Limited.",
  },
  contact = {
  "headline": "Talk to Hyperparameter",
  "lead": "Tell us what goes into your model and what you need to get back.",
  "email": {
    "kind": "Email",
    "address": contactEmail,
    "line": "Product, workspace and billing questions",
    "write": "Write to us",
    "copy": "Copy",
    "copied": "Copied"
  },
  "call": {
    "kind": "Demo",
    "name": "Discuss your project",
    "pick": "Explore calls"
  },
  "more": [
    {
      "name": "Teams",
      "line": "Review how your team can build together",
      "href": "/enterprise"
    },
    {
      "name": "Pricing",
      "line": "Estimate a training run",
      "href": "/pricing"
    },
    {
      "name": "Guides",
      "line": "Follow a project step by step",
      "href": "/guides"
    }
  ],
  "investors": {
    "name": "Product walkthrough",
    "line": "Book a 30-minute walkthrough for your team"
  }
},
  questions = {
    title: "Questions, answered",
    more: { line: "Something else?", cta: "Talk to us", href: links.contact },
    sandboxes: { name: "Data & Models", items: [
  {
    "q": "What is Hyperparameter?",
    "a": "A guided workspace for preparing data, choosing a base model, and fine-tuning a small language model for a task you define.",
    "label": "Start a project",
    "href": "http://localhost:3000/projects/new"
  },
  {
    "q": "Can I bring my own examples?",
    "a": "Yes. Upload supported files or import a supported public dataset from Hugging Face or Kaggle. Review the source and your rights before training.",
    "label": "Open Data Hub",
    "href": "http://localhost:3000/data-hub"
  },
  {
    "q": "What does the dataset review check?",
    "a": "The profile shows fields, duplicates, missing values and conflicting labels. Review the proposed split and any changes before applying them.",
    "label": "Review datasets",
    "href": "http://localhost:3000/datasets"
  },
  {
    "q": "How does model selection work?",
    "a": "The workspace filters candidates using task, license, budget and evidence constraints. Compare the shortlisted models before approving a recommendation.",
    "label": "Browse models",
    "href": "http://localhost:3000/models"
  },
  {
    "q": "How do approvals work?",
    "a": "Each approval applies to the artifact reviewed. A change to that artifact can require a fresh approval.",
    "label": "Open workspaces",
    "href": "http://localhost:3000/settings#workspace"
  }
] },
    jobs: { name: "Training & Studio", items: [
  {
    "q": "Do I need to write the training script?",
    "a": "Hyperparameter generates a package from the reviewed training specification, with scripts, configuration and pinned dependencies. Review the package before approving execution.",
    "label": "Review projects",
    "href": "http://localhost:3000/projects"
  },
  {
    "q": "How does prepaid training work?",
    "a": "Paid runs need enough workspace credit for the approved hold. Billing records the final charge and releases unused credit when the run settles.",
    "label": "Open billing",
    "href": "http://localhost:3000/billing"
  },
  {
    "q": "How can I tell if fine-tuning helped?",
    "a": "Compare the baseline and tuned model on an approved holdout. Reports include task metrics and examples where the model got things wrong.",
    "label": "View evaluations",
    "href": "http://localhost:3000/evaluations"
  },
  {
    "q": "Can I deploy the model as an API?",
    "a": "An eligible registered version can be deployed to a project endpoint. Test it in the playground with the project API key.",
    "label": "Open playground",
    "href": "http://localhost:3000/playground"
  },
  {
    "q": "What can I build in Studio?",
    "a": "Configure a model workflow with preview and execution traces, or build a small browser app in the code workbench.",
    "label": "Explore Studio",
    "href": links.studio
  }
] },
  };
Content = {
  about: about,
  agentSetup: setup,
  backers: {
    lead: "Explore",
    backers: [
      { name: "Data Hub", href: workspace + "/data-hub", label: "Open Data Hub" },
      { name: "Studio", href: links.studio, label: "Explore Studio" },
    ],
  },
  booking: booking,
  compute: {
    title: "Hyperparameter | Train a model for your task",
    hero: {
      headlines: {
        hyperbolic: "Train a model for your task",
      },
      sub: "Hyperparameter is a guided workspace for creating and evaluating small language models.",
      primary: booking.label,
      signedIn: "Dashboard",
      secondary: "Read the docs",
      lead: "Bring your data and describe the outcome. Hyperparameter helps you choose, fine-tune and evaluate a small language model, then use it in your app.",
    },
    jobs: {
      title: "Training & Studio",
      sub: "From a training package to a deployed model",
      lead: "Approve the training recipe, compare results with the base model, and deploy an eligible version to a project endpoint.",
    },
    spot: {
      title: "Review before you run",
      body: "Inspect the generated scripts, runtime estimate and budget before approving a training run.",
      columns: ["Stage", "Review"],
      rows: [
        {
          name: "Recipe",
          price: 1,
          priceText: "Draft",
          up: "broken",
          upText: "Inspect package",
        },
        {
          name: "Budget",
          price: 4,
          priceText: "Estimate",
          up: "whole",
          upText: "Check workspace credit",
        },
        {
          name: "Training",
          price: 1,
          priceText: "Run",
          up: "whole",
          upText: "Approve launch",
          ours: true,
        },
      ],
    },
    capacity: {
      title: "Choose an execution provider",
      body: "Run with the provider configured for your installation. Review the execution target in the training package.",
    },
    support: {
      title: "What you can run",
      body: "Use GPU reference rates to estimate what a fine-tuning run may cost.",
      columns: ["GPU", "VRAM", "vCPUs", "RAM", "Per hour"],
      note: "Reference rates are estimates. Review the training package before launch.",
      more: "Full pricing",
    },
    byoc: {
      title: "Local or cloud execution",
      body: "The available providers depend on your installation.",
      sides: [
        {
          name: "Prepaid training",
          line: "Add workspace credit to cover the approved training hold.",
        },
        {
          name: "Local CPU",
          line: "Develop and test with a configured local CPU runtime and no cloud compute charge.",
        },
      ],
      choice: {
        name: "Before you launch",
        line: "Check the runtime estimate and approval for the exact package you reviewed.",
      },
    },
    run: {
      command: l,
    },
    move: {
      title: "Two ways to run Python jobs",
      body: "You can run separate jobs on Fluid Compute and in your connected clouds from one workspace.",
      spot: "Recovery depends on the notice period and whether the job can be saved.",
    },
    chips: {
      title: "Chips by the minute",
      body: "Pick a chip and go. You pay for the minutes your job computes; boot, moves and waiting are on us.",
      unit: "per GPU-hour",
    },
    providers: {
      title: "Runs where the GPUs are",
      body: "Live today, and next.",
      liveLabel: "Live",
      nextLabel: "Next",
    },
    python: {
      title: "Built for Python. Tuned for PyTorch",
      body: "Today Fluid runs Python jobs and is tuned for PyTorch: models, optimizers and tied weights come back as the same objects, not copies. TensorFlow and JAX state, NumPy arrays and data loaders come along too. Your code stays as it is.",
    },
    plans: {
      title: "Plans",
      body: "Start free. Move to Team when your jobs need more than one process.",
    },
    close: {
      title: "Your next job can move",
      body: "Start free, or hand the setup to your coding agent.",
    },
  },
  contact: contact,
  enterprise: enterprise,
  events: [],
  eventsIntro: {
  "title": "Meet the team",
  "lead": "Explore Hyperparameter with the people building it.",
  "none": {
    "title": "No public dates yet",
    "body": `No public event dates are listed yet. For a product walkthrough, contact ${contactEmail}.`
  },
  "close": "Bring your questions."
},
  faq: questions,
  footer: footer,
  links: links,
  solutions: solutions,
};
