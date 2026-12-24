/** Resume: a small portrait, the work history, what colleagues say, and the PDF. */
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import inisAvatar from "@/assets/inis-avatar.png";
import esdrasAvatar from "@/assets/esdras-avatar.png";
import { CertificationsModal } from "./CertificationsModal";
import { portrait } from "@/components/canvas/shared";
import { experiences } from "@/data/resume";
import { translations } from "@/hooks/useTranslations";
import { generateResumePDF } from "@/utils/generateResumePDF";

const AVATARS: Record<string, string> = { "Inis Leahy": inisAvatar, "Esdras Lopes": esdrasAvatar };
// Inis moved on from Meta: the caption says where she is now and where she was
const ROLES: Record<string, string> = { "Inis Leahy": "Senior Product Designer @Udemy, former Facebook (Meta)" };
const quotes = translations.en.recommendationsItems;

export function ResumeView() {
  const [certs, setCerts] = useState(false);
  return (
    <article className="mn-resume">
      <header className="mn-r-head">
        <img src={portrait} alt="Rafael Bacellar" width={88} height={88} />
        <div>
          <h1>Rafael Bacellar</h1>
          <p>Senior product designer</p>
        </div>
        <div className="mn-r-acts">
        <button type="button" className="mn-link" onClick={() => setCerts(true)}>Certifications</button>
        <button type="button" className="mn-btn" onClick={() => generateResumePDF("en")}><ArrowDown size={16} strokeWidth={2} aria-hidden="true" /> Download resume</button>
        </div>
      </header>

      <section className="mn-r-sec" aria-labelledby="mn-exp">
        <h2 id="mn-exp">Experience</h2>
        <ol className="mn-r-exp">
          {experiences.map((e) => (
            <li key={e.company}>
              <p className="mn-r-p">{e.period}</p>
              <div><b>{e.company}</b><p>{e.title}</p><p className="mn-r-d">{e.description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mn-r-sec" aria-labelledby="mn-rec">
        <h2 id="mn-rec">Recommendations</h2>
        <div className="mn-r-quotes">
          {quotes.map((q) => (
            <figure key={q.author}>
              <blockquote>{q.quote}</blockquote>
              <figcaption><img src={AVATARS[q.author]} alt="" width={32} height={32} /><a className="mn-link" href={q.linkedin} target="_blank" rel="noreferrer">{q.author}</a><span>{ROLES[q.author] ?? q.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <AnimatePresence>{certs && <CertificationsModal key="certifications" onClose={() => setCerts(false)} />}</AnimatePresence>
    </article>
  );
}
