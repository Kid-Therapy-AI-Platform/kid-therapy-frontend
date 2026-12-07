import Ring from "./Ring";
import EmptyNote from "../components/EmptyNote";
import { fmt } from "../features/dashboard/data";

export default function AssessmentCard({ assessment }) {
  return (
    <section
      id="assessment"
      className="bg-wash rounded-panel p-6 border border-white/60 flex flex-col items-center text-center scroll-mt-6"
    >
      <h2 className="text-lg font-bold text-ink mb-3 self-start">
        نتيجة التقييم
      </h2>
      {!assessment ? (
        <EmptyNote>لم يتم إجراء التقييم بعد.</EmptyNote>
      ) : (
        <>
          <Ring value={assessment.score}>
            <div className="text-3xl font-bold text-ink leading-none">
              {assessment.score}%
            </div>
          </Ring>
          <span className="mt-4 px-3 py-1 rounded-full bg-mint text-ink text-sm font-semibold">
            مستوى {assessment.severity}
          </span>
          <p className="mt-2 text-xs text-muted">
            تاريخ التقييم:{" "}
            {fmt(assessment.assessedAt, {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </>
      )}
    </section>
  );
}
