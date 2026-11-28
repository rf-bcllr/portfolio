/**
 * Content of the canvas direction. One Figma-style section per case: the case notes that used to
 * live on the project pages (challenge, what I did, results), and a stageshow stage built to show
 * the design thinking behind the product, annotated in Rafa's documentation style.
 */
import { useEffect, useRef, useState, type ComponentType } from "react";
import { IonArt, IonMoods, IonSheets, QuestPlay } from "@/components/stage/pieces/ProductPieces";
import { CalendarDay } from "@/components/stage/pieces/CalendarDay";
import { ChegueiHistory } from "@/components/stage/pieces/ChegueiHistory";
import { ArcoPay } from "@/components/stage/pieces/ArcoMore";
import { LessonFlow } from "@/components/stage/pieces/LessonFlow";
import { AiImgOptions, AiImgPrompt } from "@/components/stage/pieces/AiImagePieces";
import { ArcoSystem } from "@/components/stage/pieces/ArcoSystem";
import { CalendarSystem } from "@/components/stage/pieces/CalendarSystem";
import { ChegueiSystem } from "@/components/stage/pieces/ChegueiSystem";
import { LessonSystem } from "@/components/stage/pieces/LessonSystem";
import { SaudeRoute, SaudeStories } from "@/components/stage/pieces/SaudeFlows";
import { SaudeSystem } from "@/components/stage/pieces/SaudeSystem";
import { WritingSystem } from "@/components/stage/pieces/WritingSystem";
import { outcomeOf, projects } from "./shared";

export type Note = { t: string; d: string; a?: string };
export type Piece = { id: string; name: string; C: ComponentType; notes: Note[]; w?: number; h?: number };
export type Case = { challenge: string; did: string[]; results: string[]; meta: [string, string][] };
export type Sec = {
  id: string; title: string; facts: string; result: { value: string; label: string; measured: boolean };
  case?: Case; pieces: Piece[];
};

const fromProject = (slug: string) => {
  const p = projects.find((x) => x.slug === slug)!;
  return { facts: `${p.company} · ${p.year} · ${p.category}`, result: outcomeOf(p) };
};

export const SECTIONS: Sec[] = [
  {
    id: "meu-arco", title: "Meu Arco", ...fromProject("meu-arco"),
    case: {
      challenge: "Arco had bought several school brands, each with its own platform. Teachers opened three tabs every morning, and 45% of support tickets were some version of “I can’t find where to…”. The brief was one app that did not erase each school’s identity.",
      did: ["Contextual research in 25+ schools, 150+ hours of observation", "8 design-thinking workshops to align competing brand teams", "One design system: 40+ components, 200+ variants, semantic theming", "120+ screens and 50+ prototypes, built daily with 5 engineers"],
      results: ["App rating 2.9 → 4.8★", "SUS score 90", "35% fewer support tickets", "100% rollout ahead of schedule"],
      meta: [["Role", "Product designer, research to handoff"], ["Team", "PM, 5 engineers"], ["Time", "16 weeks"]],
    },
    pieces: [
      { id: "arco-theme", w: 700, h: 680, name: "System · A home that assembles itself", C: ArcoSystem, notes: [
        { t: "A home made of modules", d: "Each school turns on the modules it offers. Switch to another child and the home rebuilds around that school.", a: ".ars-mods" },
        { t: "School colour as light", d: "The school’s colour only lights the background. Buttons and alerts come from the design system, so actions look the same at every school.", a: ".ars-school" },
        { t: "The tab bar follows", d: "A tab appears only if its module exists. A school without payments has no payments tab.", a: ".ars-tabs" },
      ] },
      { id: "arco-pay", w: 700, h: 680, name: "From isaac · One invoice for the family", C: ArcoPay, notes: [
        { t: "One invoice for the family", d: "Tuition, an English course and a second child at another school add up to one invoice with one Pay button.", a: ".arm-total" },
        { t: "Two apps became one", d: "Messaging came from ClassApp and payments from isaac. Meu Arco puts both in one account.", a: ".arm-card" },
      ] },
    ],
  },
  {
    id: "students-transportation", title: "Cheguei", ...fromProject("students-transportation"),
    case: {
      challenge: "At pickup, parents waited at the gate without knowing if the school knew they were there, and called the office to ask. Staff handled those calls, the gate and the children at the same time.",
      did: ["20+ hours riding with school transport, interviews with 20 parents and 10 drivers", "One system for three people: parent app, driver flow, school dashboard", "Notifications that reassure parents without exposing anyone’s privacy", "Usability tests with drivers, parents and administrators"],
      results: ["12k+ students onboarded in 6 months", "97% parent satisfaction", "85% fewer transport calls", "94% driver ease-of-use"],
      meta: [["Role", "Product designer"], ["Team", "PM, 3 engineers, safety consultant"], ["Time", "14 weeks"]],
    },
    pieces: [
      { id: "cq-system", w: 700, name: "Service · One tap, two people", C: ChegueiSystem, notes: [
        { t: "Two people, one event", d: "The parent’s tap and the school’s queue are the same event. Both ends were designed together, so each screen shows what the other just did.", a: '[data-target="cheguei"]' },
        { t: "Waiting time on every row", d: "Each arrival has a running timer, so staff can see who has waited longest.", a: ".cqs-timer" },
        { t: "Closing the pickup updates the parent", d: "When staff tap “Concluir”, the parent’s card changes to “Entregue” in real time.", a: ".cqs-status" },
        { t: "Staff can message the guardian", d: "The button under “Concluir” opens a message without leaving the queue.", a: ".cqs-msg" },
      ] },
      { id: "cq-history", w: 900, name: "Desktop · The school's record", C: ChegueiHistory, notes: [
        { t: "A record of every pickup", d: "Each pickup on the phones becomes a row in the desktop history: student, guardian, transport and gate.", a: ".is-new" },
        { t: "Backup for the school", d: "Who announced the arrival, who released the child and who collected them, with times. It is the school’s answer when a family asks.", a: ".chh-detail" },
      ] },
    ],
  },
  {
    id: "ai-image-generation", title: "Images for questions, with AI", ...fromProject("ai-image-generation"),
    case: {
      challenge: "Public-school teachers using FTD com Você needed images for their questions (math word problems, chemistry formulas) and rarely had them. Generation had to happen inside the activity, stay within a daily limit and keep the teacher in control.",
      did: ["A visual-support flag marks the questions that need an image", "Suggestions come from the question, so the prompt is never blank", "Four options, feedback and regenerate, under one daily limit shown in every place it applies", "Error, refusal and limit states, with event tracking for each step"],
      results: ["Concept validation in progress", "Prompt engineering, token management and agent design"],
      meta: [["Role", "Senior product designer, AI workflow"], ["Company", "FTD Educação"], ["Time", "2026"]],
    },
    pieces: [
      { id: "ai-prompt", w: 560, name: "Modal · The AI proposes, the teacher decides", C: AiImgPrompt, notes: [
        { t: "Suggestions come from the question", d: "The AI reads the question and offers three ideas. Picking one fills the description, and the teacher can still edit it.", a: ".ai-sugs" },
        { t: "Context comes along", d: "Subject, grade and the visual-support flag appear as tags.", a: ".is-rec" },
      ] },
      { id: "ai-options", w: 760, name: "Result · Four options, one daily budget", C: AiImgOptions, notes: [
        { t: "Four options, one choice", d: "For classroom images, four options work better than one guess. The teacher picks one and can expand the preview.", a: '[data-target="opt-1"]' },
        { t: "The daily limit appears twice", d: "The toast and the “Limites de hoje” card count the same generation, so the limit is never a surprise.", a: ".is-img" },
      ] },
    ],
  },
  {
    id: "calendar", title: "Teaching calendar",
    facts: "FTD Educação · 2026 · Web app · EdTech · Integration",
    result: { value: "In progress", label: "", measured: false },
    case: {
      challenge: "Teachers plan the year around holidays (which change by state), themed dates and the materials they create, and keep them in different places. The calendar brings these together and reaches the agenda they already use.",
      did: ["9 documented flows: browse, region, reminders, create from a day, settings, home widget", "One calendar-item component in 36 variants (format × action × ground × state)", "A Google Agenda connection that syncs one way", "A tracking plan with 11 events, reviewed with data and engineering"],
      results: ["In design review with content design", "Ready-for-dev flows for desktop, tablet and phone"],
      meta: [["Role", "Senior product designer"], ["Company", "FTD Educação"], ["Time", "2026"]],
    },
    pieces: [
      { id: "cal-day", w: 860, name: "A day · Themed dates make their own material", C: CalendarDay, notes: [
        { t: "Dates suggest lessons", d: "A themed date offers to create an activity or a lesson plan about itself, using AI.", a: ".cld-theme" },
        { t: "Material stays on its day", d: "Generated material and the teacher’s reminders appear in the day and as dots on the month.", a: ".cld-month" },
      ] },
      { id: "cal-sync", w: 720, name: "System · One calendar, two places", C: CalendarSystem, notes: [
        { t: "The sync rule is visible", d: "Connecting sends the teacher’s materials and reminders. Holidays and themed dates stay behind because every school calendar already has them.", a: '[data-target="status"]' },
        { t: "Sync goes one way", d: "Changes made in Google Agenda do not come back, so FTD stays the source for generated materials.", a: ".cls-gcal" },
        { t: "Everything the teacher creates joins the calendar", d: "Activities and lesson plans made with AI offer to join the calendar as soon as they are generated.", a: '[data-target="i5"]' },
        { t: "One item, three views", d: "The same item component renders the month chip, the week card and the mobile list.", a: '[data-target="i4"]' },
      ] },
    ],
  },
  {
    id: "ai-writing-assistant", title: "AI Writing Assistant", ...fromProject("ai-writing-assistant"),
    case: {
      challenge: "School messages reach thousands of families. After inappropriate-content incidents in 2025, schools needed moderation. Staff also wanted help writing clear, friendly messages without losing control of what was sent.",
      did: ["Moderation comes before writing help", "“Improve with AI” rewrites the writer’s own selection in place", "Feedback on every rewrite, and each answer leads to a next step", "A usage dashboard that shows schools whether the assistant helps"],
      results: ["Impact metrics coming soon", "Tone and length controls, impact tracking built in"],
      meta: [["Role", "Product designer"], ["Team", "PM, 3 engineers, AI/ML specialist"], ["Time", "10 weeks"]],
    },
    pieces: [
      { id: "wr-loop", w: 740, name: "Loop · Ask, rewrite, rate, measure", C: WritingSystem, notes: [
        { t: "AI only when asked", d: "Nothing is rewritten until the writer selects text and asks. The new version replaces it in the same field.", a: '[data-target="improve"]' },
        { t: "Feedback leads somewhere", d: "“Amei”, “Quero ajustar” and “Tente novamente” each answer the question and start the next action.", a: ".wrs-opts" },
        { t: "Ratings feed the dashboard", d: "Every rating appears in the usage dashboard, so the team can see whether the AI helps before rolling it out further.", a: ".wrs-dash" },
      ] },
    ],
  },
  {
    id: "lesson-plan-tool", title: "Lesson plans + learning profiles", ...fromProject("lesson-plan-tool"),
    case: {
      challenge: "FTD com Você licensed a third-party lesson-plan tool, and its plans ignored inclusive-education needs. Teachers needed plans by grade, topic and duration that adapt to their students.",
      did: ["A guided flow by grade, topic and duration", "Learning profiles based on observable needs, reusable across tools", "A profile selector shared by activities and lesson plans", "Prompt engineering for adapted steps the teacher can review"],
      results: ["$8.5k saved per month by replacing the third-party tool", "Inclusive-education ready"],
      meta: [["Role", "Senior product designer, AI workflow"], ["Company", "FTD Educação"], ["Time", "2026"]],
    },
    pieces: [
      { id: "lp-steps", w: 820, name: "Flow · A plan in three simple steps", C: LessonFlow, notes: [
        { t: "Three steps, always visible", d: "Prepare, define, adapt. The stepper shows where you are and checks off each finished step.", a: ".lpf-stepper" },
        { t: "Few fields per step", d: "Grade, subject and length first, then the theme, then who the plan adapts to. Nothing else is asked.", a: ".lpf-panels" },
        { t: "One button to finish", d: "On the last step, “Continuar” becomes “Criar plano de aula”, so the end of the form is clear.", a: '[data-target="next"]' },
      ] },
      { id: "lp-profile", w: 780, name: "System · A profile, made once, used everywhere", C: LessonSystem, notes: [
        { t: "Needs, not diagnoses", d: "Teachers describe a group with a checklist of observable needs, never a medical label.", a: ".lps-traits" },
        { t: "Create once, use everywhere", d: "The profile becomes a chip in the selector that activities and lesson plans share.", a: '[data-target="chip"]' },
        { t: "Visible adaptations", d: "The plan marks every step the profile changed, so the teacher can check what the AI did.", a: ".lps-tag" },
      ] },
    ],
  },
  {
    id: "health-food-delivery", title: "Saúde e Ponto", ...fromProject("health-food-delivery"),
    case: {
      challenge: "Busy professionals open delivery apps wanting something healthy, face hundreds of options and “fitness” labels they can’t trust, and order pizza again.",
      did: ["18 interviews and a competitive analysis of 8 apps", "Personas and journeys for 4 dietary profiles", "Nutrition shown before checkout, and points for healthy choices", "3 rounds of usability tests with 27 participants"],
      results: ["92% task completion", "8.7/10 satisfaction", "35% faster checkout", "2,500+ Behance views"],
      meta: [["Role", "Solo design and research"], ["Type", "Personal project"], ["Time", "8 weeks"]],
    },
    pieces: [
      { id: "sp-points", w: 700, h: 680, name: "System · Points for healthy choices", C: SaudeSystem, notes: [
        { t: "The reward shows on the product", d: "A healthy item shows what it earns (+1 ponto) next to its labels, before checkout.", a: ".sps-tags" },
        { t: "Picking up earns points", d: "The bag offers 10 more points for collecting in store and shows the total before paying.", a: ".sps-seg" },
        { t: "One ledger, two rewards", d: "Points arrive when the order is paid, and collecting in store earns more. Both go into the same ledger.", a: ".sps-ledger" },
      ] },
      { id: "sp-route", w: 700, h: 680, name: "Flow · Walk to your order", C: SaudeRoute, notes: [
        { t: "Choose how to go", d: "Bike, walk or run. The app estimates the time for each before the trip starts.", a: ".spf-modes" },
        { t: "The trip counts as exercise", d: "Speed, calories and heart rate make the pickup worth walking.", a: ".spf-stats" },
        { t: "Points for collecting", d: "Confirming at the store adds 10 points to the same ledger as the order.", a: ".spf-l-w" },
      ] },
      { id: "sp-stories", w: 700, h: 680, name: "Flow · From recipe to bag", C: SaudeStories, notes: [
        { t: "Stores publish recipes", d: "Markets and restaurants post short videos in Stories, next to the products they sell.", a: ".spf-by" },
        { t: "The recipe is the shopping list", d: "The bag icon opens the video’s ingredients, with quantities ready and points on each.", a: ".spf-row" },
        { t: "One tap adds the recipe", d: "Every ingredient goes into the bag, with the total and the points.", a: ".spf-bagcard" },
      ] },
    ],
  },
  {
    id: "ionic-ai-identity", title: "Mascots for iônica’s AI", ...fromProject("ionic-ai-identity"),
    case: {
      challenge: "Give iônica’s AI a face that students and teachers would want to talk to, and avoid the usual robot.",
      did: ["Two characters, two jobs: Lia discovers and íon explains", "A personality moodboard for each", "20+ alternatives explored before the final pair", "Naming with the content designers"],
      results: ["Identity in rollout; impact to be measured"],
      meta: [["Role", "Identity and character design"], ["Team", "AI squad and content team"], ["Time", "2026"]],
    },
    pieces: [
      { id: "ion-art", w: 1040, name: "Lia discovers, íon explains", C: IonArt, notes: [] },
      { id: "ion-sheets", w: 1040, name: "Character sheets", C: IonSheets, notes: [] },
      { id: "ion-moods", w: 1040, name: "Moodboards", C: IonMoods, notes: [] },
    ],
  },
  {
    id: "quest-for-the-next-product", title: "End-to-End: Quest for the Next Product", ...fromProject("quest-for-the-next-product"),
    case: {
      challenge: "Let visitors experience a design career instead of only reading about it.",
      did: ["A career as a 2D side-scrolling RPG, where each job is a chapter", "Projects as collectible cards, with design tools as part of the adventure", "Design and development, responsive from start to finish"],
      results: ["Playable on desktop and phone"],
      meta: [["Role", "Design and development"], ["Type", "Personal project"], ["Time", "2026"]],
    },
    pieces: [
      { id: "q-play", w: 1040, name: "Play it here · arrows to walk, space to jump", C: QuestPlay, notes: [] },
    ],
  },
];

/**
 * Numbered markers that follow the element each note describes while the piece animates;
 * a marker hides while its element is faded out or scrolled out of its container.
 */
export function Markers({ anchors, start = 1 }: { anchors: (string | undefined)[]; start?: number }) {
  const layer = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<({ x: number; y: number } | null)[]>([]);
  useEffect(() => {
    const el = layer.current;
    const root = el?.parentElement;
    if (!el || !root) return;
    let raf = 0;
    let on = false;
    const visible = (node: HTMLElement, cx: number, cy: number) => {
      for (let n: HTMLElement | null = node; n && n !== root; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (Number(cs.opacity) < 0.3 || cs.visibility === "hidden") return false;
        if (n !== node && cs.overflow !== "visible") {
          const r = n.getBoundingClientRect();
          if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) return false;
        }
      }
      return true;
    };
    const tick = () => {
      const rr = root.getBoundingClientRect();
      const s = rr.width / root.offsetWidth || 1;
      setPos(
        anchors.map((sel) => {
          if (!sel) return null;
          const node = root.querySelector<HTMLElement>(sel);
          if (!node) return null;
          const r = node.getBoundingClientRect();
          if (!r.width) return null;
          return visible(node, r.left + r.width / 2, r.top + r.height / 2) ? { x: (r.right - rr.left) / s, y: (r.top + Math.min(r.height / 2, 16 * s) - rr.top) / s } : null;
        }),
      );
      if (on) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(tick);
    });
    io.observe(root);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [anchors]);
  return (
    <div ref={layer} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      {pos.map((p, n) => (p ? <span key={n} className="fg-marker" style={{ left: p.x, top: p.y }}>{start + n}</span> : null))}
    </div>
  );
}
