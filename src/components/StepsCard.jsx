import { Check } from "lucide-react";
import { fmt } from "../features/dashboard/data";
import EmptyNote from "./EmptyNote";

export default function StepsCard({ steps }) {
  return (
    <section
      id="steps"
      className="bg-wash rounded-panel p-6 border border-white/60 scroll-mt-6"
    >
      <h2 className="text-lg font-bold text-ink mb-3">الخطوات المكتملة</h2>
      {steps.length === 0 ? (
        <EmptyNote>لم يكمل الطفل أي خطوة بعد.</EmptyNote>
      ) : (
        <ul className="space-y-2.5">
          {steps.map((s) => (
            <li key={s.id} className="flex items-center gap-3">
              <span className="size-7 rounded-full bg-mist grid place-items-center text-ink shrink-0">
                <Check size={15} aria-hidden="true" />
              </span>
              <span className="flex-1 text-sm text-ink">{s.title}</span>
              <time className="text-xs text-muted">{fmt(s.completedAt)}</time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
