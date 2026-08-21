import { useState } from "react";
import { Compass, Leaf, Users, Building2, Briefcase, ArrowRight, Sparkles, RotateCcw } from "lucide-react";

const QUESTIONS = [
  {
    dim: "aime",
    label: "Ce que tu aimes",
    q: "Le week-end, qu'est-ce qui te donne envie de t'y mettre sans qu'on te le demande ?",
    options: [
      "Construire ou réparer quelque chose de mes mains",
      "Discuter, débattre, convaincre quelqu'un",
      "Dessiner, écrire, créer une ambiance",
      "Comprendre comment un système ou un problème fonctionne",
    ],
  },
  {
    dim: "aime",
    label: "Ce que tu aimes",
    q: "Dans un groupe de travail, quel rôle prends-tu naturellement ?",
    options: [
      "Celui qui organise et garde le cap",
      "Celui qui a les idées originales",
      "Celui qui aide les autres à avancer",
      "Celui qui vérifie que tout est juste et solide",
    ],
  },
  {
    dim: "aime",
    label: "Ce que tu aimes",
    q: "Face à un problème compliqué, tu préfères...",
    options: [
      "Chercher seul(e) jusqu'à trouver la solution",
      "En discuter avec d'autres pour avancer ensemble",
      "Trouver une solution originale, différente des autres",
      "Suivre une méthode logique, étape par étape",
    ],
  },
  {
    dim: "doue",
    label: "Ce dans quoi tu excelles",
    q: "Qu'est-ce qu'on te complimente le plus souvent ?",
    options: [
      "Ta logique et ta capacité à résoudre des problèmes",
      "Ta facilité à parler et à convaincre",
      "Ton sens artistique ou ta créativité",
      "Ton calme et ton sens de l'organisation",
    ],
  },
  {
    dim: "doue",
    label: "Ce dans quoi tu excelles",
    q: "Au lycée, dans quelle matière les efforts te coûtaient le moins ?",
    options: [
      "Maths / Physique",
      "Français / Philosophie / Histoire",
      "SVT / Sciences de la vie",
      "Arts / Technologie / Informatique",
    ],
  },
  {
    dim: "doue",
    label: "Ce dans quoi tu excelles",
    q: "Dans un projet de groupe, quelle tâche tu prends sans hésiter ?",
    options: [
      "La partie technique ou les calculs",
      "La présentation orale devant le groupe",
      "La partie créative — visuel, mise en scène, storytelling",
      "La coordination et le planning de l'équipe",
    ],
  },
  {
    dim: "besoin",
    label: "Ce dont ta communauté a besoin",
    q: "Quel problème autour de toi, à Tana, te dérange vraiment quand tu y penses ?",
    options: [
      "Le manque d'accès à l'information ou à la formation",
      "La santé et l'accès aux soins",
      "L'économie informelle et le manque d'opportunités",
      "L'environnement et les ressources naturelles",
    ],
  },
  {
    dim: "besoin",
    label: "Ce dont ta communauté a besoin",
    q: "Si tu pouvais changer une seule chose dans ta communauté cette année, ce serait plutôt...",
    options: [
      "Plus d'outils technologiques accessibles à tous",
      "Plus de soutien pour les petits entrepreneurs",
      "Plus d'éducation et d'orientation pour les jeunes",
      "Plus de préservation de la nature et des ressources",
    ],
  },
  {
    dim: "besoin",
    label: "Ce dont ta communauté a besoin",
    q: "Quel type d'initiative locale t'inspire le plus quand tu en entends parler ?",
    options: [
      "Une appli ou un outil qui simplifie la vie des gens",
      "Une association qui aide les plus démunis",
      "Une coopérative ou petite entreprise qui crée des emplois",
      "Un projet de reboisement ou de protection de l'environnement",
    ],
  },
  {
    dim: "vivre",
    label: "Ce qui peut te faire vivre",
    q: "Question réaliste : que dit ta situation actuelle sur les études que tu peux viser ?",
    options: [
      "Je dois viser une filière courte, avec des débouchés rapides",
      "Je peux viser des études longues si la filière est solide",
      "Je cherche surtout une bourse ou une filière publique accessible",
      "Je suis assez libre de choisir selon mes envies",
    ],
  },
  {
    dim: "vivre",
    label: "Ce qui peut te faire vivre",
    q: "Dans 10 ans, ce qui compterait le plus pour toi dans un métier serait...",
    options: [
      "Un revenu stable et prévisible",
      "La possibilité de créer ma propre activité",
      "L'impact concret sur les gens autour de moi",
      "La reconnaissance et l'évolution de carrière",
    ],
  },
  {
    dim: "vivre",
    label: "Ce qui peut te faire vivre",
    q: "Comment tu vois les 5 prochaines années, financièrement ?",
    options: [
      "Un salaire fixe rapidement — la stabilité avant tout",
      "Investir du temps dans un métier passion, même si ça paie moins au début",
      "Une filière qui ouvre la porte à travailler ou étudier à l'étranger",
      "Monter quelque chose à moi, quitte à prendre des risques",
    ],
  },
];

const STEPS = [
  { icon: Compass, title: "Se connaître", desc: "Auto-évaluation Ikigai" },
  { icon: Users, title: "Se connecter", desc: "Filières + échanges alumni" },
  { icon: Building2, title: "S'immerger", desc: "Journées d'immersion en fac" },
  { icon: Briefcase, title: "Tester", desc: "Simulations de stage" },
];

const PROFILE_FIELDS = [
  { key: "prenom", label: "Prénom", type: "text", placeholder: "Ton prénom" },
  { key: "age", label: "Âge", type: "number", placeholder: "Ex: 18" },
  {
    key: "serie",
    label: "Série du Bacc",
    type: "select",
    options: ["Série A", "Série C", "Série D", "Série OSE", "Autre"],
  },
  {
    key: "situation_familiale",
    label: "Situation familiale",
    type: "select",
    options: [
      "Vit avec ses deux parents",
      "Famille monoparentale",
      "Vit avec un tuteur / la famille élargie",
      "Préfère ne pas répondre",
    ],
  },
  {
    key: "situation_economique",
    label: "Situation économique du foyer",
    type: "select",
    options: [
      "À l'aise financièrement",
      "Revenus modestes",
      "Situation financière difficile",
      "Préfère ne pas répondre",
    ],
  },
  {
    key: "handicap",
    label: "Situation de handicap ou besoin spécifique",
    type: "select",
    options: [
      "Aucun",
      "Handicap moteur",
      "Handicap visuel",
      "Handicap auditif",
      "Autre besoin spécifique",
      "Préfère ne pas répondre",
    ],
  },
];

export default function Lalako() {
  const [stage, setStage] = useState("hero"); // hero | profile | quiz | loading | result | error
  const [profile, setProfile] = useState({});
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const progress = Math.round((qIndex / QUESTIONS.length) * 100);

  function startProfile() {
    setStage("profile");
  }

  function updateProfileField(key, value) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  function startQuiz() {
    setStage("quiz");
    setQIndex(0);
    setAnswers([]);
  }

  function selectAnswer(optionText) {
    const q = QUESTIONS[qIndex];
    const newAnswers = [...answers, { dim: q.dim, question: q.q, answer: optionText }];
    setAnswers(newAnswers);
    if (qIndex + 1 < QUESTIONS.length) {
      setQIndex(qIndex + 1);
    } else {
      runAnalysis(newAnswers);
    }
  }

  async function runAnalysis(finalAnswers) {
    setStage("loading");
    try {
      const summary = finalAnswers
        .map((a, i) => `${i + 1}. [${a.dim}] ${a.question} → Réponse choisie : ${a.answer}`)
        .join("\n");

      const profileLines = PROFILE_FIELDS
        .map((f) => `${f.label} : ${profile[f.key] || "non renseigné"}`)
        .join("\n");

      const prompt = `Tu es un conseiller d'orientation malgache, spécialiste de la méthode Ikigai, qui aide un nouveau bachelier de Madagascar (zone urbaine, Antananarivo) à mieux se connaître avant de choisir sa filière universitaire.

Profil de l'étudiant :
${profileLines}

Voici ses réponses à un auto-questionnaire structuré selon les 4 piliers de l'Ikigai (aime / doué / besoin de la communauté / peut faire vivre) :

${summary}

Consignes importantes :
- Tiens compte de la situation économique et familiale pour suggérer des filières réalistes (ex: proximité d'un établissement public, existence de bourses, durée des études).
- Si une situation de handicap est mentionnée, propose des filières et un premier pas qui tiennent compte de l'accessibilité, sans jamais présenter le handicap comme un obstacle ni le mentionner de façon insistante ou négative.
- Si des champs sont "non renseigné" ou "Préfère ne pas répondre", ignore-les simplement, ne les commente pas.
- Adresse-toi à l'étudiant par son prénom s'il est renseigné.

Réponds UNIQUEMENT avec un objet JSON valide, sans markdown, sans texte autour, au format exact suivant :
{
  "profil_titre": "un titre court et inspirant de 4-6 mots résumant son profil Ikigai",
  "synthese": "2-3 phrases chaleureuses et concrètes expliquant le croisement de ses 4 dimensions, en tutoyant l'étudiant, adapté au contexte malgache",
  "filieres": ["filière 1", "filière 2", "filière 3"],
  "explication_filieres": "1-2 phrases expliquant pourquoi ces filières correspondent à son profil et à sa situation",
  "premier_pas": "une phrase concrète et actionnable sur ce qu'il peut faire cette semaine (ex: contacter tel type d'alumni, visiter telle fac)"
}`;

        const response = await fetch("/api/analyse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
        });

        const data = await response.json();

        if (!response.ok) {
          console.error("Erreur backend:", response.status, data);
          throw new Error(data?.error || `Erreur HTTP ${response.status}`);
        }

        const text = data?.text;
        if (!text) {
          console.error("Réponse inattendue:", data);
          throw new Error("Réponse vide ou bloquée par le modèle");
        }

        const clean = text.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(clean);

      setResult(parsed);
      setStage("result");
    } catch (err) {
      console.error("Erreur d'analyse:", err);
      setStage("error");
    }
  }

  function reset() {
    setStage("hero");
    setProfile({});
    setQIndex(0);
    setAnswers([]);
    setResult(null);
  }

  return (
    <div className="lalako-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap');

        .lalako-root {
          --bg: #10201a;
          --bg-alt: #16281f;
          --card: #1a2e24;
          --ink: #f3ecdd;
          --ink-dim: #a9a08d;
          --accent: #c1502e;
          --accent-soft: rgba(193, 80, 46, 0.16);
          --gold: #e8b04b;
          --line: rgba(243, 236, 221, 0.14);
          background: var(--bg);
          color: var(--ink);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: hidden;
        }

        .lalako-root * { box-sizing: border-box; }

        .display {
          font-family: 'Fraunces', serif;
        }

        .texture {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle at 20% 10%, rgba(232,176,75,0.06), transparent 40%),
                             radial-gradient(circle at 85% 30%, rgba(193,80,46,0.08), transparent 45%);
          pointer-events: none;
        }

        .wrap {
          position: relative;
          max-width: 720px;
          margin: 0 auto;
          padding: 56px 24px 80px;
        }

        .eyebrow {
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold);
          font-weight: 600;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hero-title {
          font-size: clamp(38px, 7vw, 58px);
          line-height: 1.05;
          font-weight: 600;
          margin: 0 0 20px;
          letter-spacing: -0.01em;
        }

        .hero-title em {
          color: var(--accent);
          font-style: italic;
          font-weight: 500;
        }

        .hero-sub {
          font-size: 17px;
          line-height: 1.6;
          color: var(--ink-dim);
          max-width: 520px;
          margin-bottom: 40px;
        }

        .cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--accent);
          color: var(--ink);
          border: none;
          padding: 15px 26px;
          border-radius: 100px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.15s ease, background 0.15s ease;
        }
        .cta:hover { background: #d95f39; transform: translateY(-1px); }
        .cta:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

        .path-rail {
          margin-top: 64px;
          position: relative;
        }

        .path-line {
          position: absolute;
          left: 21px;
          top: 22px;
          bottom: 22px;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent), var(--line) 90%);
        }

        .path-step {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 14px 0;
          position: relative;
        }

        .path-node {
          width: 44px;
          height: 44px;
          min-width: 44px;
          border-radius: 50%;
          background: var(--card);
          border: 1.5px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }

        .path-node svg { width: 19px; height: 19px; color: var(--gold); }

        .path-step-title {
          font-family: 'Fraunces', serif;
          font-weight: 600;
          font-size: 17px;
          margin: 6px 0 3px;
        }

        .path-step-desc {
          font-size: 14px;
          color: var(--ink-dim);
        }

        /* Quiz */
        .quiz-card {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 36px 30px;
        }

        .progress-track {
          height: 4px;
          background: var(--line);
          border-radius: 4px;
          margin-bottom: 28px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 4px;
          transition: width 0.35s ease;
        }

        .dim-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--gold);
          font-weight: 600;
          margin-bottom: 14px;
        }

        .q-text {
          font-family: 'Fraunces', serif;
          font-size: 24px;
          font-weight: 500;
          line-height: 1.35;
          margin-bottom: 28px;
        }

        .option-btn {
          display: block;
          width: 100%;
          text-align: left;
          background: transparent;
          border: 1px solid var(--line);
          color: var(--ink);
          padding: 16px 18px;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          margin-bottom: 10px;
          cursor: pointer;
          transition: border-color 0.15s ease, background 0.15s ease;
        }
        .option-btn:hover { border-color: var(--accent); background: var(--accent-soft); }
        .option-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

        .q-counter {
          font-size: 13px;
          color: var(--ink-dim);
          margin-top: 4px;
        }

        .profile-note {
          font-size: 13.5px;
          line-height: 1.6;
          color: var(--ink-dim);
          margin-bottom: 26px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--line);
        }

        .profile-field {
          margin-bottom: 18px;
        }

        .profile-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          color: var(--ink-dim);
          margin-bottom: 7px;
        }

        .profile-input {
          width: 100%;
          background: var(--bg-alt);
          border: 1px solid var(--line);
          color: var(--ink);
          padding: 12px 14px;
          border-radius: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
        }
        .profile-input:focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 1px;
        }
        select.profile-input {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23a9a08d' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
        }

        /* Loading */
        .loading-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 50vh;
          text-align: center;
        }
        .spinner {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 2.5px solid var(--line);
          border-top-color: var(--accent);
          animation: spin 0.8s linear infinite;
          margin-bottom: 22px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .loading-text {
          font-family: 'Fraunces', serif;
          font-size: 19px;
          font-style: italic;
          color: var(--ink-dim);
        }

        /* Result */
        .result-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--accent-soft);
          color: var(--gold);
          padding: 7px 14px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .result-title {
          font-family: 'Fraunces', serif;
          font-size: clamp(30px, 5vw, 40px);
          font-weight: 600;
          line-height: 1.15;
          margin-bottom: 18px;
        }

        .result-synth {
          font-size: 16.5px;
          line-height: 1.7;
          color: var(--ink-dim);
          margin-bottom: 36px;
        }

        .field-grid {
          display: grid;
          gap: 12px;
          margin-bottom: 24px;
        }

        .field-card {
          background: var(--card);
          border: 1px solid var(--line);
          border-radius: 14px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .field-num {
          font-family: 'Fraunces', serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--accent);
          min-width: 22px;
        }
        .field-name {
          font-weight: 600;
          font-size: 15.5px;
        }

        .field-explain {
          font-size: 14.5px;
          color: var(--ink-dim);
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .next-step {
          background: var(--accent-soft);
          border: 1px solid rgba(193,80,46,0.35);
          border-radius: 14px;
          padding: 20px 22px;
          margin-bottom: 32px;
        }
        .next-step-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--gold);
          font-weight: 700;
          margin-bottom: 8px;
        }
        .next-step-text {
          font-size: 15px;
          line-height: 1.55;
        }

        .restart-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 1px solid var(--line);
          color: var(--ink-dim);
          padding: 11px 18px;
          border-radius: 100px;
          font-size: 14px;
          cursor: pointer;
        }
        .restart-btn:hover { border-color: var(--ink-dim); color: var(--ink); }

        .footnote {
          margin-top: 56px;
          padding-top: 20px;
          border-top: 1px solid var(--line);
          font-size: 12.5px;
          color: var(--ink-dim);
          display: flex;
          align-items: center;
          gap: 7px;
        }

        @media (max-width: 480px) {
          .wrap { padding: 40px 18px 64px; }
          .quiz-card { padding: 26px 20px; }
        }
      `}</style>

      <div className="texture" />

      {stage === "hero" && (
        <div className="wrap">
          <div className="eyebrow"><Leaf size={13} /> Lalako — trouve ton chemin</div>
          <h1 className="hero-title">
            Tu as ton Bacc.<br />Mais sais-tu <em>qui tu es</em> ?
          </h1>
          <p className="hero-sub">
            Pas de conseiller, des salons universitaires qui vendent plus qu'ils n'informent.
            Lalako t'aide à te connaître avant de choisir — avec la méthode Ikigai et une
            analyse IA, en 5 minutes.
          </p>
          <button className="cta" onClick={startProfile}>
            Commencer mon auto-évaluation <ArrowRight size={17} />
          </button>

          <div className="path-rail">
            <div className="path-line" />
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div className="path-step" key={i}>
                  <div className="path-node"><Icon /></div>
                  <div>
                    <div className="path-step-title">{s.title}</div>
                    <div className="path-step-desc">{s.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stage === "profile" && (
        <div className="wrap">
          <div className="quiz-card">
            <div className="dim-label">Avant de commencer</div>
            <div className="q-text" style={{ fontSize: 22 }}>
              Quelques infos pour personnaliser tes résultats
            </div>
            <p className="profile-note">
              Ces informations restent sur cet appareil et ne sont utilisées que pour affiner
              tes suggestions de filières. Tout est facultatif — réponds seulement à ce que
              tu es à l'aise de partager.
            </p>

            {PROFILE_FIELDS.map((f) => (
              <div className="profile-field" key={f.key}>
                <label className="profile-label">{f.label}</label>
                {f.type === "select" ? (
                  <select
                    className="profile-input"
                    value={profile[f.key] || ""}
                    onChange={(e) => updateProfileField(f.key, e.target.value)}
                  >
                    <option value="">— Choisir —</option>
                    {f.options.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    className="profile-input"
                    type={f.type}
                    placeholder={f.placeholder}
                    value={profile[f.key] || ""}
                    onChange={(e) => updateProfileField(f.key, e.target.value)}
                  />
                )}
              </div>
            ))}

            <button className="cta" style={{ marginTop: 10 }} onClick={startQuiz}>
              Continuer vers le questionnaire <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}

      {stage === "quiz" && (
        <div className="wrap">
          <div className="quiz-card">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="dim-label">{QUESTIONS[qIndex].label}</div>
            <div className="q-text">{QUESTIONS[qIndex].q}</div>
            {QUESTIONS[qIndex].options.map((opt, i) => (
              <button key={i} className="option-btn" onClick={() => selectAnswer(opt)}>
                {opt}
              </button>
            ))}
            <div className="q-counter">Question {qIndex + 1} / {QUESTIONS.length}</div>
          </div>
        </div>
      )}

      {stage === "loading" && (
        <div className="loading-wrap">
          <div className="spinner" />
          <div className="loading-text">L'IA croise tes réponses…</div>
        </div>
      )}

      {stage === "error" && (
        <div className="wrap">
          <div className="quiz-card" style={{ textAlign: "center" }}>
            <p style={{ marginBottom: 20 }}>
              L'analyse n'a pas pu aboutir. Réessaie — ta connexion ou le service a peut-être eu un souci.
            </p>
            <button className="cta" onClick={() => runAnalysis(answers)}>Réessayer</button>
          </div>
        </div>
      )}

      {stage === "result" && result && (
        <div className="wrap">
          <div className="result-badge"><Sparkles size={13} /> Ton profil Ikigai</div>
          <h2 className="result-title">{result.profil_titre}</h2>
          <p className="result-synth">{result.synthese}</p>

          <div className="dim-label" style={{ marginBottom: 14 }}>Filières compatibles</div>
          <div className="field-grid">
            {result.filieres.map((f, i) => (
              <div className="field-card" key={i}>
                <div className="field-num">0{i + 1}</div>
                <div className="field-name">{f}</div>
              </div>
            ))}
          </div>
          <p className="field-explain">{result.explication_filieres}</p>

          <div className="next-step">
            <div className="next-step-label">Ton premier pas — cette semaine</div>
            <div className="next-step-text">{result.premier_pas}</div>
          </div>

          <button className="restart-btn" onClick={reset}>
            <RotateCcw size={14} /> Refaire l'évaluation
          </button>

          <div className="footnote">
            <Leaf size={13} /> Étape 1 sur 4 — se connecter aux alumni, s'immerger en fac et
            tester un stage sont les prochaines étapes de Lalako.
          </div>
        </div>
      )}
    </div>
  );
}
