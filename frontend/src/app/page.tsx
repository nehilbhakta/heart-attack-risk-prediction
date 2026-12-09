export const dynamic = "force-dynamic";

import Link from "next/link";
import { api, pct } from "@/lib/api";

export default async function Home() {
  const [dash, patients, metrics] = await Promise.all([
    api.dashboard(),
    api.listPatients(),
    api.metrics().catch(() => null),
  ]);
  const sorted = [...patients].sort(
    (a, b) => (b.latest_probability ?? 0) - (a.latest_probability ?? 0)
  );
  return (
    <div>
      <section className="masthead">
        <p className="section-label">Cohort overview · Simulated data</p>
        <h1>Heart attack risk, at a glance</h1>
        <p className="lede">
          20 simulated patients, 7 days of vitals each, scored by an XGBoost
          model trained on the UCI Cleveland heart disease dataset. High-risk
          patients raise an alert — the local version of the AWS Lambda + SNS
          step from the original project.
        </p>
        <div className="masthead-meta" aria-label="Dashboard summary">
          <span><strong>XGBoost</strong> · UCI Cleveland</span>
          <span><strong>FastAPI</strong> backend</span>
          <span>{dash.total_patients} simulated patients</span>
          <span>{dash.high_risk_patients} high risk</span>
        </div>
      </section>

      <div className="stat-strip" aria-label="Cohort summary">
        <div className="stat-cell">
          <div className="stat-label">Simulated patients</div>
          <div className="stat-num">{dash.total_patients}</div>
          <div className="stat-sub">7 days of vitals each</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">High-risk patients</div>
          <div className="stat-num alert">{dash.high_risk_patients}</div>
          <div className="stat-sub">of {dash.total_patients} patients</div>
        </div>
        <div className="stat-cell">
          <div className="stat-label">Open alerts</div>
          <div className="stat-num">{dash.open_alerts}</div>
          <div className="stat-sub">Need review</div>
        </div>
      </div>

      {metrics && (
        <section aria-label="Model performance">
          <div className="section-head">
            <p className="section-label">Model</p>
            <h2 className="section-title">XGBoost on UCI Cleveland, 303 rows</h2>
            <p className="model-note">Honest, reproducible metrics from the held-out test set and 5-fold cross-validation.</p>
          </div>
          <div className="model-strip">
            <div className="model-cell">
              <div className="stat-label">Test ROC-AUC</div>
              <div className="stat-num">{metrics.test_roc_auc.toFixed(3)}</div>
            </div>
            <div className="model-cell">
              <div className="stat-label">5-fold CV ROC-AUC</div>
              <div className="stat-num">{metrics.cv_roc_auc_mean.toFixed(3)} ± {metrics.cv_roc_auc_std.toFixed(3)}</div>
            </div>
            <div className="model-cell">
              <div className="stat-label">Test accuracy</div>
              <div className="stat-num">{metrics.test_accuracy.toFixed(3)}</div>
            </div>
            <div className="model-cell">
              <div className="stat-label">Test recall</div>
              <div className="stat-num">{metrics.test_recall.toFixed(3)}</div>
            </div>
          </div>
        </section>
      )}

      <div className="section-head">
        <p className="section-label">Cohort</p>
        <h2 className="section-title">Patients — highest risk first</h2>
        <p className="muted">All patients are simulated demo data, not real people.</p>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Patient</th>
              <th scope="col" className="num">Age</th>
              <th scope="col">Sex</th>
              <th scope="col" className="num">Avg heart rate</th>
              <th scope="col" className="num">Avg systolic</th>
              <th scope="col" className="num">Active days</th>
              <th scope="col">Risk</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((p, i) => (
              <tr key={p.id}>
                <td className="rank">{String(i + 1).padStart(2, "0")}</td>
                <td className="patient-name">
                  <Link href={`/patients/${p.id}`}>{p.label}</Link>{" "}
                  <span className="badge sim">Simulated</span>
                </td>
                <td className="num">{p.age}</td>
                <td>{p.sex === 1 ? "Male" : "Female"}</td>
                <td className="num">{p.avg_heart_rate ? `${Math.round(p.avg_heart_rate)} bpm` : "—"}</td>
                <td className="num">{p.avg_systolic ? Math.round(p.avg_systolic) : "—"}</td>
                <td className="num">{p.active_days ?? 0}/7</td>
                <td className="risk-cell">
                  <span className="risk">
                    <span className={`badge ${p.latest_risk_band ?? "low"}`}>
                      {p.latest_risk_band ?? "—"} risk
                    </span>
                    <span className="pct">{pct(p.latest_probability)}</span>
                  </span>
                  <div className="risk-bar">
                    <span
                      className={p.latest_risk_band ?? "low"}
                      style={{ width: `${Math.round((p.latest_probability ?? 0) * 100)}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
