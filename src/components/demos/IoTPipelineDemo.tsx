"use client";

import { useState } from "react";
import type { Locale, LocalizedText } from "@/data/types";

interface IoTPipelineDemoProps {
  locale?: Locale;
}

type ScenarioId = "nominal" | "thermal" | "disconnect" | "drift";

interface PipelineStage {
  index: string;
  name: LocalizedText;
  protocol: LocalizedText;
  latencyMs: Record<ScenarioId, LocalizedText>;
  role: LocalizedText;
  checks: Record<ScenarioId, LocalizedText>;
}

const STAGES: PipelineStage[] = [
  {
    index: "01",
    name: { fr: "Capteur ESP32", en: "ESP32 Sensor" },
    protocol: { fr: "Edge · JSON", en: "Edge · JSON" },
    latencyMs: {
      nominal: { fr: "4 ms", en: "4 ms" },
      thermal: { fr: "4 ms", en: "4 ms" },
      disconnect: { fr: "Buffering local", en: "Local buffering" },
      drift: { fr: "5 ms", en: "5 ms" },
    },
    role: {
      fr: "Acquisition des mesures physiques, horodatage UTC et mise en file locale en cas de perte réseau.",
      en: "Acquires physical readings, attaches UTC timestamps, and buffers locally during network outages.",
    },
    checks: {
      nominal: {
        fr: "Trame horodatée valide (température, vibration, tension).",
        en: "Valid timestamped frame (temperature, vibration, voltage).",
      },
      thermal: {
        fr: "Dépassement du seuil matériel détecté — drapeau prioritaire levé.",
        en: "Hardware threshold exceeded — priority flag raised.",
      },
      disconnect: {
        fr: "Broker injoignable : écriture dans le tampon circulaire flash.",
        en: "Broker unreachable: writing frames to local flash ring buffer.",
      },
      drift: {
        fr: "Biais lent détecté sur l’écart-type glissant (non bloquant).",
        en: "Slow drift detected on rolling std deviation (non-blocking).",
      },
    },
  },
  {
    index: "02",
    name: { fr: "Broker MQTT", en: "MQTT Broker" },
    protocol: { fr: "MQTT · QoS 1", en: "MQTT · QoS 1" },
    latencyMs: {
      nominal: { fr: "18 ms", en: "18 ms" },
      thermal: { fr: "15 ms", en: "15 ms" },
      disconnect: { fr: "Reprise en file", en: "Queued replay" },
      drift: { fr: "19 ms", en: "19 ms" },
    },
    role: {
      fr: "Ingestion asynchrone par topics structurés avec accusé de réception QoS 1 et contrôle de schéma.",
      en: "Asynchronous ingestion across structured topics with QoS 1 acknowledgments and schema checks.",
    },
    checks: {
      nominal: {
        fr: "Publication ACK sur industrial/line-04/telemetry.",
        en: "Publish ACK received on industrial/line-04/telemetry.",
      },
      thermal: {
        fr: "Routage prioritaire vers le topic /alerts.",
        en: "Priority routing to the /alerts topic.",
      },
      disconnect: {
        fr: "Rétention des trames et ré-émission ordonnée au retour du lien.",
        en: "Retains queued frames and replays in order once reconnected.",
      },
      drift: {
        fr: "Toutes les trames passent le schéma ; drapeau qualité conservé.",
        en: "Frames pass schema validation; quality flag preserved.",
      },
    },
  },
  {
    index: "03",
    name: { fr: "Flux WebSocket", en: "WebSocket Stream" },
    protocol: { fr: "WS · Temps réel", en: "WS · Real-time" },
    latencyMs: {
      nominal: { fr: "12 ms", en: "12 ms" },
      thermal: { fr: "10 ms", en: "10 ms" },
      disconnect: { fr: "Hors ligne (flag)", en: "Offline (flagged)" },
      drift: { fr: "13 ms", en: "13 ms" },
    },
    role: {
      fr: "Diffusion instantanée vers les écrans mobiles Flutter et web sans requêtes de polling inutiles.",
      en: "Instant fan-out to Flutter mobile and web monitoring screens with zero polling overhead.",
    },
    checks: {
      nominal: {
        fr: "Indicateur vert sur les tableaux de supervision.",
        en: "Healthy green status across monitoring dashboards.",
      },
      thermal: {
        fr: "Bandeau d’alerte temps réel poussé aux opérateurs.",
        en: "Real-time alert banner pushed immediately to operators.",
      },
      disconnect: {
        fr: "État « Dernière trame > 30 s » signalé sans faux zéro.",
        en: "Displays 'Last frame > 30s' instead of plotting misleading zeros.",
      },
      drift: {
        fr: "Courbe de tendance annotée d’un marqueur de vigilance.",
        en: "Trend line annotated with a preventive watch marker.",
      },
    },
  },
  {
    index: "04",
    name: { fr: "Scoring IA", en: "AI Scoring" },
    protocol: { fr: "Python · Service", en: "Python · Service" },
    latencyMs: {
      nominal: { fr: "46 ms", en: "46 ms" },
      thermal: { fr: "48 ms", en: "48 ms" },
      disconnect: { fr: "Rattrapage lot", en: "Batch catch-up" },
      drift: { fr: "52 ms", en: "52 ms" },
    },
    role: {
      fr: "Inférence asynchrone horodatée avec version du modèle, score d’anomalie et justification.",
      en: "Asynchronous inference stamped with model version, anomaly score, and driving feature.",
    },
    checks: {
      nominal: {
        fr: "Score d’anomalie 0,11 (sous seuil 0,70). Aucune alerte.",
        en: "Anomaly score 0.11 (below 0.70 threshold). No alert.",
      },
      thermal: {
        fr: "Score d’anomalie 0,94 — cause principale : gradient thermique +19 °C.",
        en: "Anomaly score 0.94 — main driver: +19 °C thermal gradient.",
      },
      disconnect: {
        fr: "Déduplication sur clé (device_id, seq) lors du rattrapage.",
        en: "Deduplicated by (device_id, seq) key during batch replay.",
      },
      drift: {
        fr: "Score 0,58 — recommandation de recalibrage capteur sous 48 h.",
        en: "Score 0.58 — sensor recalibration recommended within 48h.",
      },
    },
  },
  {
    index: "05",
    name: { fr: "ERP Cloud", en: "Cloud ERP" },
    protocol: { fr: "REST · Idempotent", en: "REST · Idempotent" },
    latencyMs: {
      nominal: { fr: "82 ms", en: "82 ms" },
      thermal: { fr: "76 ms", en: "76 ms" },
      disconnect: { fr: "Aucune écriture double", en: "Zero duplicate writes" },
      drift: { fr: "85 ms", en: "85 ms" },
    },
    role: {
      fr: "Synchronisation métier via API REST idempotente : création de tickets, historiques et KPI.",
      en: "Business sync via idempotent REST API: maintenance tickets, audit logs, and KPIs.",
    },
    checks: {
      nominal: {
        fr: "Agrégation horaire enregistrée sans ouverture de ticket.",
        en: "Hourly aggregate logged without opening a work order.",
      },
      thermal: {
        fr: "Ticket de maintenance prioritaire créé et assigné automatiquement.",
        en: "Urgent maintenance ticket created and assigned automatically.",
      },
      disconnect: {
        fr: "Clé d’idempotence vérifiée : zéro ticket dupliqué après reprise.",
        en: "Idempotency key verified: zero duplicate tickets after replay.",
      },
      drift: {
        fr: "Tâche préventive ajoutée au planning d’entretien.",
        en: "Preventive calibration task added to maintenance schedule.",
      },
    },
  },
];

const SCENARIOS: {
  id: ScenarioId;
  label: LocalizedText;
  summary: LocalizedText;
  payload: string;
}[] = [
  {
    id: "nominal",
    label: { fr: "Nominal", en: "Nominal" },
    summary: {
      fr: "Flux stable, latence totale ~162 ms, aucune anomalie signalée.",
      en: "Steady stream, ~162 ms total latency, no anomaly flagged.",
    },
    payload: `{
  "device_id": "esp32-line-04",
  "seq": 10842,
  "temp_c": 41.8,
  "vibration_rms": 0.72,
  "anomaly_score": 0.11,
  "erp_action": "log_aggregate"
}`,
  },
  {
    id: "thermal",
    label: { fr: "Anomalie thermique", en: "Thermal anomaly" },
    summary: {
      fr: "Montée brutale de température : notification immédiate + ticket ERP prioritaire.",
      en: "Rapid temperature spike: instant alert plus urgent ERP work order.",
    },
    payload: `{
  "device_id": "esp32-line-04",
  "seq": 10849,
  "temp_c": 88.4,
  "vibration_rms": 1.38,
  "anomaly_score": 0.94,
  "erp_action": "create_urgent_work_order"
}`,
  },
  {
    id: "disconnect",
    label: { fr: "Coupure réseau", en: "Network drop" },
    summary: {
      fr: "Tamponnage côté capteur, état « dégradé » visible en WebSocket, reprise sans doublon.",
      en: "Edge buffering, degraded state visible over WebSocket, deduplicated replay.",
    },
    payload: `{
  "device_id": "esp32-line-04",
  "seq": "10850..10867",
  "link_status": "replaying_buffer",
  "idempotency_key": "line04-10850-10867",
  "erp_action": "deduplicated_batch_ingest"
}`,
  },
  {
    id: "drift",
    label: { fr: "Dérive capteur", en: "Sensor drift" },
    summary: {
      fr: "Pas d’arrêt d’urgence mais biais lent détecté : maintenance préventive programmée.",
      en: "No emergency stop, but slow bias detected: preventive calibration scheduled.",
    },
    payload: `{
  "device_id": "esp32-line-04",
  "seq": 10912,
  "temp_c": 49.2,
  "rolling_bias_c": 3.6,
  "anomaly_score": 0.58,
  "erp_action": "schedule_calibration"
}`,
  },
];

export function IoTPipelineDemo({ locale = "fr" }: IoTPipelineDemoProps) {
  const isEn = locale === "en";
  const [scenarioId, setScenarioId] = useState<ScenarioId>("nominal");
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const stage = STAGES[activeStageIdx];

  return (
    <div
      className="demo-panel"
      aria-label={
        isEn
          ? "Interactive IoT AI ERP pipeline explorer"
          : "Explorateur interactif du pipeline IoT IA ERP"
      }
    >
      <div className="demo-panel__header">
        <div>
          <h3 className="demo-panel__title">
            {isEn
              ? "Interactive trace · IoT → AI → ERP telemetry pipeline"
              : "Traceur interactif · Pipeline télémétrie IoT → IA → ERP"}
          </h3>
          <p style={{ margin: "4px 0 0", fontSize: "13.5px", color: "var(--faint)" }}>
            {isEn
              ? "Pick a scenario then click each stage to inspect its role and triggered action (synthetic illustrative data)."
              : "Sélectionnez un scénario puis cliquez sur chaque étage pour inspecter son rôle et l’action déclenchée (données synthétiques illustratives)."}
          </p>
        </div>
        <span className="demo-panel__badge">
          {isEn ? "Interactive demo" : "Démo interactive"}
        </span>
      </div>

      <div className="demo-tabs" style={{ marginBottom: "22px" }}>
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="demo-tab"
            aria-pressed={scenarioId === item.id}
            onClick={() => setScenarioId(item.id)}
          >
            {item.label[locale]}
          </button>
        ))}
      </div>

      <div className="pipeline-nodes">
        {STAGES.map((item, idx) => (
          <button
            key={item.index}
            type="button"
            className="pipeline-node"
            aria-pressed={activeStageIdx === idx}
            onClick={() => setActiveStageIdx(idx)}
          >
            <span className="pipeline-node__idx tabular">{item.index}</span>
            <span className="pipeline-node__name">{item.name[locale]}</span>
            <span className="pipeline-node__sub tabular">
              {item.latencyMs[scenarioId][locale]}
            </span>
          </button>
        ))}
      </div>

      <div className="demo-split">
        <div>
          <p
            style={{
              margin: "0 0 6px",
              fontSize: "12.5px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            {isEn ? "Stage" : "Étage"} {stage.index} · {stage.protocol[locale]}
          </p>
          <h4
            style={{
              margin: "0 0 10px",
              fontSize: "21px",
              fontWeight: 400,
              color: "var(--ink)",
            }}
          >
            {stage.name[locale]}
          </h4>
          <p
            style={{
              margin: "0 0 14px",
              fontSize: "15px",
              color: "var(--quiet)",
              lineHeight: 1.68,
            }}
          >
            {stage.role[locale]}
          </p>
          <div
            style={{
              padding: "14px 16px",
              background: "rgba(9,13,12,0.55)",
              borderLeft: "2px solid var(--accent)",
              fontSize: "14.5px",
              color: "var(--ink)",
            }}
          >
            <strong style={{ fontWeight: 400, color: "var(--accent)" }}>
              {isEn ? "Behavior" : "Comportement"} ({scenario.label[locale]}):
            </strong>{" "}
            {stage.checks[scenarioId][locale]}
          </div>
          <p style={{ margin: "12px 0 0", fontSize: "13.5px", color: "var(--faint)" }}>
            {isEn ? "Scenario summary:" : "Résumé scénario :"} {scenario.summary[locale]}
          </p>
        </div>

        <div>
          <pre className="code-block" style={{ marginTop: 0 }}>
            {scenario.payload}
          </pre>
          <p className="code-caption">
            {isEn
              ? "Illustrative synthetic frame matching the REST / MQTT contract."
              : "Trame synthétique illustrative transmise au contrat REST / MQTT."}
          </p>
        </div>
      </div>
    </div>
  );
}
