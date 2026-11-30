/**
 * The minimal direction's own layer over the canvas content: a short name, one line, a ground
 * colour and how the cover sits on it. Case facts, notes and stage pieces come from canvasFrames.
 */
import arco from "@/assets/thumbs/arco.webp";
import calendar from "@/assets/thumbs/calendar.webp";
import cheguei from "@/assets/thumbs/cheguei.webp";
import chegueiStaff from "@/assets/thumbs/cheguei-staff.webp";
import images from "@/assets/thumbs/images.webp";
import lesson from "@/assets/thumbs/lesson.webp";
import lia from "@/assets/ionic-local/lia-hover.webp";
import quest from "@/assets/quest-local/quest-logo.webp";
import saude from "@/assets/thumbs/saude.webp";
import writing from "@/assets/thumbs/writing.webp";
import { createElement, type ComponentType } from "react";
import meuArco from "@/assets/covers/meu-arco.webp";
import chegueiP from "@/assets/covers/students-transportation.webp";
import aiP from "@/assets/covers/ai-image-generation.webp";
import calP from "@/assets/covers/calendar.webp";
import wrP from "@/assets/covers/ai-writing-assistant.webp";
import lessonP from "@/assets/covers/lesson-plan-tool.webp";
import saudeP from "@/assets/covers/health-food-delivery.webp";
import { SECTIONS, type Sec } from "@/components/canvas/canvasFrames";
import { AiImgPrompt } from "@/components/stage/pieces/AiImagePieces";
import { ArcoSystem } from "@/components/stage/pieces/ArcoSystem";
import { CalendarDay } from "@/components/stage/pieces/CalendarDay";
import { ChegueiSystem } from "@/components/stage/pieces/ChegueiSystem";
import { LessonSystem } from "@/components/stage/pieces/LessonSystem";
import { SaudeRoute } from "@/components/stage/pieces/SaudeFlows";
import { WritingSystem } from "@/components/stage/pieces/WritingSystem";

export type Cover = { src: string; alt: string; left: number; top: number; width: number; flat?: boolean; round?: string };
export type Project = Sec & {
  name: string; line: string; company: string; year: string; ground: string; ratio: number; covers: Cover[];
  /** Stage pieces whose product runs off the foot of the panel */
  bleed: boolean;
  /** The project\u2019s own interaction, running on the cover: the live piece, placed and cropped in percentages of the cover */
  live?: { C: ComponentType; left: number; top: number; width: number; poster: string };
  /** A shorter name for the index under the covers */
  short?: string;
  /** The cover is one picture: it zooms gently instead of lifting its screens */
  still?: boolean;
  link?: { href: string; label: string };
};

type Look = Omit<Project, keyof Sec | "company" | "year">;

// left / top / width are percentages of the cover (top of its height)
const LOOKS: Record<string, Look> = {
  "meu-arco": {
    name: "Meu Arco", line: "One app for every school, and each school keeps its own look.", ground: "#3540cf", ratio: 0.8, bleed: true,
    covers: [{ src: arco, alt: "Meu Arco home on a phone", left: 11, top: 14, width: 78, round: "14% / 6.7%" }],
  },
  "students-transportation": {
    name: "Cheguei", line: "One tap tells the school a parent has arrived.", ground: "#ffc94a", ratio: 1, bleed: true,
    covers: [
      { src: cheguei, alt: "Cheguei, the parent’s phone", left: 6.5, top: 14, width: 48, round: "9% / 4.2%" },
      { src: chegueiStaff, alt: "Cheguei, the school’s phone", left: 45.5, top: 34, width: 48, round: "9% / 4.2%" },
    ],
  },
  "ai-image-generation": {
    name: "AI images", line: "Teachers generate the image a question needs without leaving it.", ground: "#cfe0f2", ratio: 1, bleed: false,
    covers: [{ src: images, alt: "Generate an image with AI, suggestions from the question", left: 10, top: 9.5, width: 80, round: "3.8% / 4.1%" }],
  },
  calendar: {
    name: "Teaching calendar", line: "The school year, its themed dates and every lesson in one calendar.", ground: "#ea5a36", ratio: 1.3, bleed: true,
    covers: [{ src: calendar, alt: "FTD calendar connected to Google Agenda", left: 8, top: 30, width: 108, round: "1.9% / 2.8%" }],
  },
  "ai-writing-assistant": {
    name: "Writing assistant", line: "Schools write clearer messages to families, with AI when they ask.", ground: "#bfe3d0", ratio: 1, bleed: true,
    covers: [{ src: writing, alt: "A school message improved with AI", left: 9, top: 12, width: 82, round: "2.7%" }],
  },
  "lesson-plan-tool": {
    name: "Lesson plans", line: "Lesson plans that adapt to the students in the room.", ground: "#f5bfd0", ratio: 0.95, bleed: true,
    covers: [{ src: lesson, alt: "Creating a learning profile", left: 10, top: 12.5, width: 80, round: "3.5%" }],
  },
  "health-food-delivery": {
    name: "Saúde e Ponto", line: "Healthy choices earn points at checkout.", ground: "#0f6b62", ratio: 0.8, bleed: true,
    covers: [{ src: saude, alt: "Walking to pick up an order, tracked in the app", left: 11, top: 16, width: 78, round: "14% / 6.7%" }],
  },
  "ionic-ai-identity": {
    name: "Mascots for iônica’s AI", short: "iônica mascots", line: "Lia and íon, two characters that give iônica’s AI a face.", ground: "#e7dcff", ratio: 0.8, bleed: false,
    covers: [{ src: lia, alt: "Lia on her star hovercraft", left: 8, top: 16, width: 84, flat: true }],
  },
  "quest-for-the-next-product": {
    name: "End-to-End: Quest for the Next Product", short: "Playable portfolio", line: "A side-scrolling game about a design career, playable in the browser.", ground: "#e2e6fc", ratio: 1.3, bleed: false,
    covers: [{ src: quest, alt: "End-to-End: Quest for the Next Product", left: 6, top: 22, width: 88, flat: true }],
    link: { href: "/play", label: "Play the game" },
  },
};

// The mascot and the game stay still: their covers are the art itself, and hover moves it
const ChegueiCover = () => createElement(ChegueiSystem, { cover: true });
const CalendarCover = () => createElement(CalendarDay, { cover: true });
const WritingCover = () => createElement(WritingSystem, { cover: true });
const LIVE: Record<string, NonNullable<Project["live"]>> = {
  "meu-arco": { C: ArcoSystem, left: -3.6, top: 9, width: 182, poster: meuArco },
  "students-transportation": { C: ChegueiCover, left: -0.1, top: 0, width: 115.9, poster: chegueiP },
  "ai-image-generation": { C: AiImgPrompt, left: 6.25, top: 5.75, width: 87.5, poster: aiP },
  calendar: { C: CalendarCover, left: 4, top: 4, width: 92, poster: calP },
  "ai-writing-assistant": { C: WritingCover, left: 4, top: 4, width: 92, poster: wrP },
  "lesson-plan-tool": { C: LessonSystem, left: 5.4, top: 8.1, width: 148.6, poster: lessonP },
  "health-food-delivery": { C: SaudeRoute, left: -3.6, top: 9, width: 182, poster: saudeP },
};

export const PROJECTS: Project[] = SECTIONS.map((s) => {
  const [company, year] = s.facts.split(" · ");
  return { ...s, ...LOOKS[s.id], live: LIVE[s.id], company, year };
});
