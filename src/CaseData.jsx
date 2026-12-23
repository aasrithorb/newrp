export const CaseData = {
  "e": [
    {
      "id": "routing",
      "title": "Summarize a climate bulletin",
      "dek": "Pair weather bulletins with editor-reviewed summaries. Specify the region, comparison period and unit that every summary must retain.",
      "stats": [
        {
          "label": "Input",
          "figure": "Bulletin"
        },
        {
          "label": "Target",
          "figure": "Summary"
        }
      ],
      "run": "Hold out bulletins from other regions. Review missing units and statements of trend that the source never made.",
      "example": {
        "input": "Seasonal outlook: coastal nights were warmer than the previous ten-year average. Interior stations showed little change.",
        "output": "Coastal nights were warmer than the ten-year average. Interior temperatures stayed roughly steady."
      }
    },
    {
      "id": "extraction",
      "title": "Extract fields from simulation reports",
      "dek": "For each report, label the simulation run, observation time and region of interest. Include records where one of those fields is absent.",
      "stats": [
        {
          "label": "Input",
          "figure": "Run report"
        },
        {
          "label": "Target",
          "figure": "JSON fields"
        }
      ],
      "run": "Score each field on unseen reports and validate the JSON before sending it downstream.",
      "example": {
        "input": "Run 071 ended at 14:30 UTC. The report does not identify the region.",
        "output": "{ \"run\": \"071\", \"observed_at\": \"14:30 UTC\", \"region\": null }"
      }
    },
    {
      "id": "summaries",
      "title": "Route maritime incident reports",
      "dek": "Train a text classifier to route incident notes to the right operations queue. Include ambiguous notes that mention both a delay and an equipment issue.",
      "stats": [
        {
          "label": "Input",
          "figure": "Incident note"
        },
        {
          "label": "Target",
          "figure": "Queue label"
        }
      ],
      "run": "Compare the baseline and adapter on held-out incidents. Inspect repeated mistakes on less common labels.",
      "example": {
        "input": "Vessel delayed at berth 4. Crew reports a failed hydraulic pump.",
        "output": "Equipment incident"
      }
    },
    {
      "id": "evaluation",
      "title": "Normalize research annotations",
      "dek": "Use curator-reviewed text to teach a consistent record format. Include examples where the evidence is uncertain so the expected answer can preserve that uncertainty.",
      "stats": [
        {
          "label": "Input",
          "figure": "Annotation"
        },
        {
          "label": "Target",
          "figure": "Curated record"
        }
      ],
      "run": "Use the model to assist text curation. A reviewer can inspect each extracted field against its source.",
      "example": {
        "input": "Candidate structure is consistent with the reference, but one loop is unresolved.",
        "output": "{ \"reference_match\": \"likely\", \"unresolved\": \"one loop\" }"
      }
    },
    {
      "id": "deployment",
      "title": "Test a reporting endpoint",
      "dek": "Once a model version has measured evaluation evidence, test it with fresh observation notes in the playground. Verify that the output uses your field names and handles missing values.",
      "stats": [
        {
          "label": "Input",
          "figure": "Release"
        },
        {
          "label": "Target",
          "figure": "Project API"
        }
      ],
      "run": "Use the project endpoint and keep the key on the server. Return to the evaluation report if new examples expose a failure mode.",
      "example": {
        "input": "Observation 219 was recorded at 08:15 UTC. No location was supplied.",
        "output": "{ \"id\": \"219\", \"observed_at\": \"08:15 UTC\", \"location\": null }"
      }
    }
  ],
  "A": {
    "method": "Illustrative text workflows with example inputs and target outputs. Each project evaluates its own held-out examples.",
    "summary": [
      {
        "label": "Example workflows",
        "figure": "5"
      },
      {
        "label": "Review",
        "figure": "Data"
      },
      {
        "label": "Compare",
        "figure": "Models"
      },
      {
        "label": "Release",
        "figure": "API"
      }
    ]
  },
  "V": {
    "title": "Design a holdout",
    "claim": "keep examples from each queue",
    "note": "Illustrative label mix in a 100-ticket test set. Choose a split that represents the requests your own team handles.",
    "rows": [
      {
        "name": "Billing",
        "pct": 40,
        "fluid": true
      },
      {
        "name": "Account access",
        "pct": 30,
        "fluid": false
      },
      {
        "name": "Technical support",
        "pct": 20,
        "fluid": false
      },
      {
        "name": "Other",
        "pct": 10,
        "fluid": false
      }
    ]
  }
};
