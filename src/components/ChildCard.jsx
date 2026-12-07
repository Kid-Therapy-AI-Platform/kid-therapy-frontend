import { fmt } from "../features/dashboard/data";

export default function ChildCard({ profile, steps, stars, lastDate }) {
  const initial = profile.childName?.[0] ?? "؟";
  const nums = [
    ["المستوى", profile.level],
    ["الخطوات", steps],
    ["النجوم", stars],
  ];
  return (
    <section
      id="child"
      className="bg-wash rounded-panel p-6 border border-white/60 flex flex-col items-center text-center scroll-mt-6"
    >
      <div
        className="size-20 rounded-full bg-mist grid place-items-center text-3xl font-bold text-ink"
        aria-hidden="true"
      >
        {initial}
      </div>
      <h2 className="mt-3 text-xl font-bold text-ink">{profile.childName}</h2>
      <p className="text-sm text-muted">
        {profile.childAge} سنوات · الخوف من {profile.fear}
      </p>
      <dl className="mt-5 grid grid-cols-3 gap-2 w-full">
        {nums.map(([k, v]) => (
          <div key={k} className="bg-tint/70 rounded-2xl py-3">
            <dd className="text-2xl font-bold text-ink leading-none">
              {v ?? "—"}
            </dd>
            <dt className="text-xs text-muted mt-1">{k}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted">
        {lastDate ? `آخر محاولة: ${fmt(lastDate)}` : "لا توجد محاولات بعد"}
      </p>
    </section>
  );
}
