export const CaseData = {
  "e": [
    {
      "id": "routing",
      "title": "Manufacturing defect extraction",
      "dek": "Extract defect codes, part IDs and measured deviations from end-of-line reports. Let quality engineers decide whether to release the batch.",
      "stats": [
        {
          "label": "Input",
          "figure": "Inspection report"
        },
        {
          "label": "Target",
          "figure": "Defect record"
        }
      ],
      "run": "Split by production line and batch. Check critical-defect recall separately and grade whether measurements retain their units.",
      "example": {
        "input": "Batch M41, part V217: bore exceeded tolerance by 0.18 mm. Inspector assigned code DIM-07.",
        "output": "{\"batch\": \"M41\", \"part\": \"V217\", \"defect\": \"DIM-07\", \"deviation_mm\": 0.18}"
      }
    },
    {
      "id": "extraction",
      "title": "Reconcile utility outage timelines",
      "dek": "Read dispatcher logs and work orders to extract confirmed outage and restoration times. Leave conflicting values for an operator to review.",
      "stats": [
        {
          "label": "Input",
          "figure": "Operations log"
        },
        {
          "label": "Target",
          "figure": "Event record"
        }
      ],
      "run": "Hold out whole outages to prevent overlapping notes in training and evaluation. Measure timestamp accuracy and review every inferred restoration time.",
      "example": {
        "input": "Feeder F12 opened at 14:30 UTC. Dispatcher confirmed restoration at 16:05 UTC.",
        "output": "{\"asset\": \"F12\", \"outage_utc\": \"14:30\", \"restoration_utc\": \"16:05\"}"
      }
    },
    {
      "id": "summaries",
      "title": "Extract covenants from credit agreements",
      "dek": "Capture financial thresholds, reporting periods and amendment dates so analysts can compare each obligation with the source clause.",
      "stats": [
        {
          "label": "Input",
          "figure": "Agreement excerpt"
        },
        {
          "label": "Target",
          "figure": "Covenant fields"
        }
      ],
      "run": "Hold out entire agreements and their amendments together. Check numeric values, units, and clause references before downstream use.",
      "example": {
        "input": "Section 8.2: The quarterly net leverage ratio must not exceed 3.5× after 30 June.",
        "output": "{\"clause\": \"8.2\", \"ratio_cap\": 3.5, \"frequency\": \"quarterly\", \"start_boundary\": \"after 30 June\"}"
      }
    },
    {
      "id": "evaluation",
      "title": "Reconcile freight damage evidence",
      "dek": "Extract the shipment ID, items affected, and evidence gaps from carrier notes and warehouse inspections. The claims team reviews the evidence.",
      "stats": [
        {
          "label": "Input",
          "figure": "Carrier and warehouse notes"
        },
        {
          "label": "Target",
          "figure": "Evidence record"
        }
      ],
      "run": "Hold out claims by shipment. Score item counts and evidence gaps separately, and check whether the model invents a cause.",
      "example": {
        "input": "Waybill X4431: two crates arrived damaged. The receiving team photographed the outer packaging. Cause not established.",
        "output": "{\"waybill\": \"X4431\", \"damaged_crates\": 2, \"photos\": \"outer packaging\", \"cause\": null}"
      }
    },
    {
      "id": "deployment",
      "title": "Audit supplier certificate expiry",
      "dek": "Extract the material grade and expiration date from supplier certificates. Flag the record for review when the date is absent or the scope differs.",
      "stats": [
        {
          "label": "Input",
          "figure": "Supplier certificate"
        },
        {
          "label": "Target",
          "figure": "Review record"
        }
      ],
      "run": "Evaluate on new suppliers, including inconsistent date formats and certificates missing a page. Check whether the model correctly leaves missing fields blank.",
      "example": {
        "input": "Cert C729. Scope: grade 316L fittings. Expiry date not listed.",
        "output": "{\"certificate\": \"C729\", \"grade\": \"316L\", \"expiry\": null, \"review_required\": true}"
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
    "note": "Example label distribution in 100 held-out inspection reports. Keep rare, critical defects visible when you review errors.",
    "rows": [
      {
        "name": "Dimensional",
        "pct": 40,
        "fluid": true
      },
      {
        "name": "Surface",
        "pct": 30,
        "fluid": false
      },
      {
        "name": "Assembly",
        "pct": 20,
        "fluid": false
      },
      {
        "name": "Critical",
        "pct": 10,
        "fluid": false
      }
    ]
  }
};
