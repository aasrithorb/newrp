import { Setup } from "./Setup.jsx";
export let Content;
const contactEmail = "aasrith@orbplatforms.com";
const callUrl = "https://cal.com/aasrith-hpo/30min";
let links = {
    start: "/meet",
    dashboard: "/guides/a100-vs-h100-training-cost",
    sandboxes: "/guides/coding-agent-gpu-jobs",
    docs: "/docs",
    studio: "/studio",
    skill: Setup.V,
    llms: "./llms.txt",
    computeMd: "./fluid/index.md",
    enterpriseMd: "./fluid/enterprise.md",
    security: "/legal/privacy",
    privacy: "/legal/privacy",
    terms: "/legal/terms",
    calls: callUrl,
    meet: callUrl,
    meetDirect: callUrl,
    contact: "/contact",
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
        line: "Show the model examples of good work",
        href: "/#sandboxes",
        page: "/data-hub",
      },
      {
        id: "jobs",
        name: "Training & Testing",
        line: "Teach a model and compare its answers",
        href: "/#jobs",
        page: "/training",
      },
    ],
  },
  l = "python train.py --config recipe.json",
  setup = {
    line: Setup.y,
    lead: "Copy an example brief",
    setup: {
      title: "Fine-tuning prompt",
      how: "Paste into the project assistant and tailor it to your data.",
      copy: "Copy prompt",
      copied: "Copied",
      next: "Copied. Paste it into the Hyperparameter project assistant.",
    },
    works: ["Sort reports", "Find key details", "Write summaries", "Answer questions"],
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
        example: "/llms.txt",
      },
    ],
  },
  about = {
  "hero": {
    "headline": "Build your model with Hyperparameter",
    "lead": "Your team knows its work best. Hyperparameter helps you teach an AI with your own examples, see how it performs, and turn it into a tool people can use."
  },
  "research": {
    "title": "Start with a job your team does often",
    "body": "Think of a plant operator handing over a shift. They need to know what broke, what was fixed, and what the next team should check. Show the model what a clear handover looks like.",
    "published": "Save some reports for later and try both models on those. See which one gives the next shift a clearer picture.",
    "cta": "See practical examples"
  },
  "funding": {
    "title": "Bring examples you trust",
    "body": "Bring past work your team has checked, or look for public examples you have permission to use.",
    "backers": [
      {
        "name": "Hugging Face",
        "href": "/guides/llm-gpu-memory-calculator"
      },
      {
        "name": "Kaggle",
        "href": "/guides/llm-gpu-memory-calculator"
      }
    ]
  },
  "founders": {
    "title": "Inside a project",
    "people": [
      {
        "name": "Pick examples",
        "role": "Project workflow",
        "bio": "Choose which examples show the model how your team does the job.",
        "links": [
          [
            "View guide",
            "/guides/llm-gpu-memory-calculator"
          ]
        ]
      },
      {
        "name": "Review what you’ll teach",
        "role": "Project workflow",
        "bio": "See which model you’ll train and what you’ll teach it. Check what it will cost before approving a run.",
        "links": [
          [
            "View guide",
            "/guides/a100-vs-h100-training-cost"
          ]
        ]
      },
      {
        "name": "See how it handles new work",
        "role": "Project workflow",
        "bio": "Give it examples it hasn’t seen and compare the answers with the way you do things today.",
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
        "name": "Incident reviews"
      },
      {
        "name": "Filing comparisons"
      },
      {
        "name": "Internal summaries"
      }
    ]
  }
},
  footer = {
    line: "Teach an AI your way of working. Build an app around it.",
    columns: [
      {
        title: "Product",
        links: [
          ["Hyperparameter", "/"],
          ...solutions.items.map((e) => [e.name, e.page]),
          ["Run Your Model", "/deployment"],
          ["Enterprise", "/enterprise"],
          ["Pricing", "/pricing"],
          ["Case studies", "/cases"],
          ["Model guides", links.docs],
          ["Docs", links.docs],
          
        ],
      },
      {
        title: "Workspace",
        links: [
          ["Studio", links.studio],
          ["Evaluations", "/guides/gpu-migration-benchmarks"],
          
        ],
      },
      {
        title: "For agents",
        links: [
          ["Project brief", "/guides/coding-agent-gpu-jobs"],
          ["Data Hub", "/data-hub"],
          ["Model registry", "/guides/l4-vs-l40s-vs-a100"],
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
    copyright: `© ${new Date().getFullYear()} Hyperparameter`,
    by: "Hyperparameter is operated by Orb Platforms Private Limited.",
  },
  contact = {
  "headline": "Talk to Hyperparameter",
  "lead": "Tell us what your team does today and where you want AI to help.",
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
      "line": "See what you pay for",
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
    "a": "Hyperparameter helps you teach an existing AI model one job using your own data. You can test how well it learned before your team starts using it.",
    "label": "Read the project brief guide",
    "href": "/guides/coding-agent-gpu-jobs"
  },
  {
    "q": "Can I use my own data?",
    "a": "Yes. Upload your files or bring in public data from Hugging Face or Kaggle. Use data you have permission to train on.",
    "label": "Read the data guide",
    "href": "/guides/llm-gpu-memory-calculator"
  },
  {
    "q": "How do I know if my data is ready?",
    "a": "See what’s missing, repeated, or inconsistent. Review any changes and keep some data aside to test the model later.",
    "label": "Read the dataset review guide",
    "href": "/guides/llm-gpu-memory-calculator"
  },
  {
    "q": "How do I choose a model?",
    "a": "Get a shortlist based on the job, your budget, and what each model’s license allows. Compare the options before picking one.",
    "label": "Read the model selection guide",
    "href": "/guides/l4-vs-l40s-vs-a100"
  },
  {
    "q": "How do approvals work?",
    "a": "You approve the version you reviewed. If the training plan changes, it may need your approval again.",
    "label": "Read the workspace guide",
    "href": "/guides/spot-gpu-cost-calculator"
  }
] },
    jobs: { name: "Training & Testing", items: [
  {
    "q": "Do I need to write the training script?",
    "a": "Hyperparameter prepares the training code and settings for you. Review the plan before you start the run.",
    "label": "Read the training guide",
    "href": "/guides/a100-vs-h100-training-cost"
  },
  {
    "q": "How does prepaid training work?",
    "a": "Add credit before training. We set aside enough to cover the approved run and return any unused credit to your balance.",
    "label": "Read the billing guide",
    "href": "/guides/cloud-gpu-price-comparison"
  },
  {
    "q": "How can I tell if fine-tuning helped?",
    "a": "Give the original and trained models the same work they haven’t seen. The report shows how each did and where it made mistakes.",
    "label": "Read the evaluation guide",
    "href": "/guides/gpu-migration-benchmarks"
  },
  {
    "q": "How can my team use the trained model?",
    "a": "Connect an approved model to your app, or run a supported model offline once you’ve set it up on your own machine.",
    "label": "Read the deployment guide",
    "href": "/guides/move-python-job-between-clouds"
  },
  {
    "q": "What can I build in Studio?",
    "a": "Build a small app around your trained model. Try it in Studio and check how it handles the job before sharing it with your team.",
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
      { name: "Data Hub", href: "/guides/llm-gpu-memory-calculator", label: "Read the Data Hub guide" },
      { name: "Studio", href: links.studio, label: "Explore Studio" },
    ],
  },
  booking: booking,
  compute: {
    title: "Hyperparameter | Build models for your industry",
    hero: {
      headlines: {
        hyperbolic: "Build models for your industry",
      },
      sub: "Hyperparameter is a guided workspace for creating and evaluating small language models.",
      primary: booking.label,
      signedIn: "Dashboard",
      secondary: "Read the docs",
      lead: "Start with your company’s data. Train a model that can do one job better and cost less to run. Run your model securely offline on your own machine.",
    },
    jobs: {
      title: "Training & Testing",
      sub: "Train your model. See how it does.",
      lead: "Check the cost before you start. Then give both models the same new work and see which one does it better.",
    },
    spot: {
      title: "Review before you run",
      body: "See what will run, how long it might take, and what it could cost before you give the go-ahead.",
      columns: ["Stage", "Review"],
      rows: [
        {
          name: "Plan",
          price: 1,
          priceText: "Draft",
          up: "broken",
          upText: "Review training",
        },
        {
          name: "Budget",
          price: 4,
          priceText: "Estimate",
          up: "whole",
          upText: "Check your balance",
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
      title: "Choose where training runs",
      body: "Check which service will run the training before you approve it.",
    },
    support: {
      title: "What you can run",
      body: "See the hourly cost of renting a machine to train your model.",
      columns: ["GPU", "VRAM", "vCPUs", "RAM", "Per hour"],
      note: "These are estimates. Check the cost of your run before you start.",
      more: "Full pricing",
    },
    byoc: {
      title: "Run it locally or in the cloud",
      body: "Available options depend on how your project is set up.",
      sides: [
        {
          name: "Prepaid training",
          line: "Set aside credit for a cloud training run before it starts.",
        },
        {
          name: "Local CPU",
          line: "With the right setup, train and test supported models on your own machine without paying for cloud compute.",
        },
      ],
      choice: {
        name: "Before you launch",
        line: "Review the plan and cost for the run you’re about to start.",
      },
    },
    run: {
      command: l,
    },
  },
  contact: contact,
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
