import { useState } from "react";
import { Link } from "react-router";
import { getSamplePlan, scenarios } from "./scenarios.mjs";
import "./demo.css";

export default function Demo({ standalone = false }) {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const scenario = scenarios.find((sample) => sample.id === scenarioId);
  const plan = getSamplePlan(scenarioId);

  return (
    <main className="pf-demo">
      <header className="pf-demo__hero">
        <p className="pf-demo__eyebrow">PrepForge / Interactive sample</p>
        <h1>From job description to interview plan</h1>
        <p>Try a fictional profile. This sample runs in your browser with no account, uploads, database, or AI requests.</p>
        {!standalone && <Link to="/login">Sign in for the full app</Link>}
      </header>

      <label className="pf-demo__picker">
        Sample role
        <select value={scenarioId} onChange={(event) => setScenarioId(event.target.value)}>
          {scenarios.map((sample) => <option key={sample.id} value={sample.id}>{sample.title}</option>)}
        </select>
      </label>

      <section className="pf-demo__grid" aria-label="Sample inputs">
        <article><h2>Job description</h2><p>{scenario.job}</p></article>
        <article><h2>Candidate evidence</h2><p>{scenario.candidate}</p></article>
      </section>

      <section className="pf-demo__grid" aria-label="Evidence review" aria-live="polite">
        <article>
          <h2>Supported skills</h2>
          <ul>{plan.matched.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </article>
        <article>
          <h2>Skills to practice</h2>
          <ul>{plan.gaps.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          <p>Skills without evidence go in the plan, not on the résumé.</p>
        </article>
      </section>

      <section className="pf-demo__grid" aria-label="Interview preparation">
        <article>
          <h2>Technical practice</h2>
          {plan.questions.map(({ skill, prompt, supported }) => (
            <details key={skill}>
              <summary>{skill} <small>{supported ? "Supported" : "Practice gap"}</small></summary>
              <p>{prompt}</p>
            </details>
          ))}
          <h3>Behavioral practice</h3>
          <p>Describe a trade-off in the sample project: what you decided, why, and how you would judge the outcome.</p>
        </article>
        <article>
          <h2>Preparation roadmap</h2>
          <ol>{plan.days.map(({ title, task }) => <li key={title}><strong>{title}</strong><p>{task}</p></li>)}</ol>
        </article>
      </section>

      <section className="pf-demo__sample">
        <h2>Evidence-backed résumé line</h2>
        <p>{plan.story}</p>
        <p>Only the synthetic candidate’s existing experience appears here.</p>
      </section>
    </main>
  );
}
