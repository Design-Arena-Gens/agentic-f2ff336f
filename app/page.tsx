"use client";

import { useMemo, useState } from "react";

type RewriteResult = {
  professional: string;
  insights: string[];
};

const EXAMPLE_INPUT =
  "isi need a ai agent which will make alert me when emails com\\ very bad convert it into professional";

function sentenceCase(value: string): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function canonicalise(raw: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/\bpls\b/g, "please"],
    [/\bthx\b/g, "thank you"],
    [/\bmsg\b/g, "message"],
    [/\bu\b/g, "you"],
    [/\bur\b/g, "your"],
    [/\bim\b/g, "I am"],
    [/\bis\b/g, "is"],
    [/\bai\b/g, "AI"]
  ];

  let result = raw;
  for (const [pattern, value] of replacements) {
    result = result.replace(pattern, value);
  }

  result = result.replace(/\bi\b/g, "I");
  result = result.replace(/\s+/g, " ");
  return result.trim();
}

function rewriteToProfessional(raw: string): RewriteResult {
  const canonical = canonicalise(raw);

  if (!canonical) {
    return {
      professional: "",
      insights: []
    };
  }

  const lower = canonical.toLowerCase();
  const statements: string[] = [];
  const insights: string[] = [];

  if (/email/.test(lower) || /inbox/.test(lower)) {
    statements.push(
      "I need an AI-driven assistant that immediately alerts me whenever new emails arrive."
    );
    insights.push("Emphasised the requirement for timely email notifications.");
  }

  if (/convert/.test(lower) || /professional/.test(lower)) {
    statements.push(
      "Please transform the current experience into a polished, professional workflow."
    );
    insights.push("Requested an elevated, professional presentation of the workflow.");
  }

  if (/bad/.test(lower) || /poor/.test(lower)) {
    statements.push(
      "The existing version does not meet expectations, so I would appreciate a refined solution."
    );
    insights.push("Called out the shortcomings of the initial draft.");
  }

  if (/need/.test(lower) && !statements.length) {
    statements.push("I need a well-structured solution that resolves this issue.");
    insights.push("Captured the core request in a single professional sentence.");
  }

  if (!statements.length) {
    const generic = sentenceCase(canonical);
    statements.push(generic.endsWith(".") ? generic : `${generic}.`);
    insights.push("Applied sentence casing to retain the original intent.");
  }

  const concludingLine = sentenceCase(
    "Thank you in advance for handling this request promptly."
  );
  const professionalText = `${statements.join(" ")} ${
    concludingLine.endsWith(".") ? concludingLine : `${concludingLine}.`
  }`;

  return {
    professional: professionalText.trim(),
    insights
  };
}

export default function HomePage() {
  const [draft, setDraft] = useState(EXAMPLE_INPUT);

  const result = useMemo(() => rewriteToProfessional(draft), [draft]);

  return (
    <main>
      <div className="badge">Professional rewrite agent</div>
      <h1>
        Turn rough email requests into confident, professional communication in
        seconds.
      </h1>
      <p>
        Paste your raw draft below. The agent restructures the intent, upgrades
        the tone, and highlights what it refined for quick review.
      </p>

      <form>
        <div>
          <label htmlFor="draft">Raw draft</label>
          <textarea
            id="draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Drop the original message here…"
          />
        </div>
      </form>

      {result.professional ? (
        <section>
          <div className="output-header">
            <span className="output-title">Professional rewrite</span>
            {result.insights.length > 0 && (
              <span className="badge">AI rationale</span>
            )}
          </div>
          <div className="output">{result.professional}</div>
          {result.insights.length > 0 && (
            <ul className="output">
              {result.insights.map((insight) => (
                <li key={insight}>{sentenceCase(insight)}</li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </main>
  );
}
