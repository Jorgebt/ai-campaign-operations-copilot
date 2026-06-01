"use client";

import { useState } from "react";

const sampleWorkflow =
  "Our enterprise marketing team spends too much time turning campaign briefs into channel-specific content for email, SMS, landing pages, and paid social. Approvals are slow, brand consistency is inconsistent, and campaign launch timelines are delayed. Teams use Google Docs, Slack, Salesforce, and Adobe Experience Manager, but the workflow is fragmented.";

function generatePlan(input) {
  return {
    executiveSummary:
      "This workflow is a strong candidate for an AI-enabled campaign operations copilot. The main opportunity is not simply generating content, but reducing handoff delays, standardizing campaign inputs, enforcing brand rules, and routing outputs into a human approval process.",
    bottlenecks: [
      "Teams manually adapt the same campaign idea across multiple channels.",
      "Brand and legal reviews create delays because quality checks happen late.",
      "Marketing, creative, and technical teams work across disconnected tools.",
      "There is limited visibility into where a campaign is blocked.",
    ],
    aiOpportunities: [
      "Extract structured campaign requirements from messy briefs.",
      "Generate first-draft channel-specific content using approved brand guidelines.",
      "Check outputs against tone, compliance, and formatting rules.",
      "Create a human-in-the-loop approval workflow before anything goes live.",
      "Produce a structured production handoff for engineering and marketing operations.",
    ],
    pocRecommendation:
      "Build a lightweight AI Campaign Operations Copilot. The POC should accept a campaign brief, extract key details, generate draft assets for multiple channels, identify missing information, flag brand/compliance risks, and route the output for human approval.",
    dataFlow: [
      "Input: Campaign brief, target audience, offer, channel list, brand rules.",
      "Processing: LLM extracts structured fields and generates channel-specific drafts.",
      "Validation: AI checks for missing data, brand alignment, and risky claims.",
      "Human Review: Marketing or legal reviewer approves, edits, or rejects.",
      "Output: Approved content package and implementation requirements.",
    ],
    risks: [
      {
        risk: "Hallucination",
        mitigation:
          "Ground outputs in approved brand guidelines, restrict unsupported claims, and add human approval.",
      },
      {
        risk: "Brand inconsistency",
        mitigation:
          "Use a controlled brand knowledge base and evaluation checklist.",
      },
      {
        risk: "Data privacy",
        mitigation:
          "Avoid sensitive customer data in the prototype and define access controls for production.",
      },
      {
        risk: "Integration failure",
        mitigation:
          "Add retries, fallback states, logging, and clear ownership for production.",
      },
    ],
    productionRequirements: [
      "Authentication and role-based access control.",
      "Secure API layer for approved enterprise systems.",
      "RAG or knowledge base connected to brand and compliance documentation.",
      "Evaluation tests for prompt quality and regression testing.",
      "Logging, monitoring, and audit trail.",
      "Human approval workflow before publishing.",
      "Clear handoff documentation for engineering teams.",
    ],
    originalInput: input,
  };
}

export default function Home() {
  const [workflow, setWorkflow] = useState("");
  const [plan, setPlan] = useState(null);

  const handleGenerate = () => {
    const input = workflow.trim() || sampleWorkflow;
    setPlan(generatePlan(input));
  };

  const handleSample = () => {
    setWorkflow(sampleWorkflow);
    setPlan(null);
  };

  const handleReset = () => {
    setWorkflow("");
    setPlan(null);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Forward Deployed AI Consultant POC
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-6xl">
            AI Campaign Operations Copilot
          </h1>
          <p className="max-w-3xl text-lg text-slate-300">
            A rapid prototype that turns an ambiguous enterprise marketing
            workflow into an AI transformation plan, including bottlenecks, POC
            recommendation, data flow, risks, and production handoff
            requirements.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h2 className="mb-3 text-2xl font-semibold">
              Business Workflow Input
            </h2>
            <p className="mb-5 text-sm text-slate-400">
              Describe a business process, bottleneck, or transformation
              opportunity. The prototype generates a structured AI solution
              plan.
            </p>

            <textarea
              value={workflow}
              onChange={(event) => setWorkflow(event.target.value)}
              placeholder="Example: Our marketing team spends too much time transforming campaign briefs into channel-specific content..."
              className="h-72 w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 p-4 text-sm text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            />

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={handleGenerate}
                className="rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Generate AI Transformation Plan
              </button>
              <button
                onClick={handleSample}
                className="rounded-2xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                Use Sample Scenario
              </button>
              <button
                onClick={handleReset}
                className="rounded-2xl border border-slate-700 px-5 py-3 font-semibold text-slate-400 transition hover:bg-slate-800"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h2 className="mb-3 text-2xl font-semibold">Prototype Purpose</h2>
            <p className="mb-5 text-sm text-slate-400">
              This POC is intentionally lightweight. It is designed to validate
              the workflow and create stakeholder alignment before production
              engineering.
            </p>

            <div className="space-y-4 text-sm text-slate-300">
              <div className="rounded-2xl bg-slate-950 p-4">
                <h3 className="mb-2 font-semibold text-cyan-300">
                  What this prototype demonstrates
                </h3>
                <p>
                  Discovery thinking, workflow analysis, AI opportunity mapping,
                  risk awareness, and production handoff structure.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950 p-4">
                <h3 className="mb-2 font-semibold text-cyan-300">
                  What production would require
                </h3>
                <p>
                  Secure integrations, RAG, evaluation tests, observability,
                  authentication, approval workflows, and monitoring.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950 p-4">
                <h3 className="mb-2 font-semibold text-cyan-300">
                  Interview positioning
                </h3>
                <p>
                  This is not a chatbot demo. It is a business-to-AI workflow
                  translation prototype for enterprise transformation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {plan && (
          <section className="mt-8 space-y-6">
            <ResultCard title="Executive Summary">
              <p>{plan.executiveSummary}</p>
            </ResultCard>

            <ResultCard title="Current Workflow Bottlenecks">
              <BulletList items={plan.bottlenecks} />
            </ResultCard>

            <ResultCard title="AI Opportunity Map">
              <BulletList items={plan.aiOpportunities} />
            </ResultCard>

            <ResultCard title="Recommended POC">
              <p>{plan.pocRecommendation}</p>
            </ResultCard>

            <ResultCard title="System Data Flow">
              <BulletList items={plan.dataFlow} />
            </ResultCard>

            <ResultCard title="Risk & Reliability Mitigation">
              <div className="grid gap-4 md:grid-cols-2">
                {plan.risks.map((item) => (
                  <div
                    key={item.risk}
                    className="rounded-2xl border border-slate-800 bg-slate-950 p-4"
                  >
                    <h3 className="mb-2 font-semibold text-rose-300">
                      {item.risk}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {item.mitigation}
                    </p>
                  </div>
                ))}
              </div>
            </ResultCard>

            <ResultCard title="Production Handoff Requirements">
              <BulletList items={plan.productionRequirements} />
            </ResultCard>

            <ResultCard title="Prototype vs Production">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-slate-950 p-4">
                  <h3 className="mb-2 font-semibold text-cyan-300">
                    Prototype
                  </h3>
                  <p className="text-sm text-slate-300">
                    Fast, lightweight, focused on validating the use case,
                    showing the workflow, and collecting stakeholder feedback.
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-950 p-4">
                  <h3 className="mb-2 font-semibold text-cyan-300">
                    Production
                  </h3>
                  <p className="text-sm text-slate-300">
                    Requires secure architecture, integrations, monitoring,
                    evaluations, access control, error handling, and human
                    approval controls.
                  </p>
                </div>
              </div>
            </ResultCard>
          </section>
        )}
      </section>
    </main>
  );
}

function ResultCard({ title, children }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="text-slate-300">{children}</div>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}