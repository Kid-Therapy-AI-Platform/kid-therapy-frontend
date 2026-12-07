import { Star } from "lucide-react";
import { fmt } from "../features/dashboard/data";

export default function StarsCard({ stars }) {
  return (
    <section
      id="stars"
      className="bg-ink text-white rounded-panel p-6 scroll-mt-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">النجوم</h2>
        <span className="flex items-center gap-1.5 text-3xl font-bold">
          {stars.total}
          <Star size={24} className="fill-mint text-mint" aria-hidden="true" />
        </span>
      </div>
      {stars.items.length === 0 ? (
        <p className="text-sm text-white/70 py-6 text-center">
          لم يحصل الطفل على نجوم بعد.
        </p>
      ) : (
        <table className="w-full mt-4 text-sm">
          <thead className="text-white/60 text-xs">
            <tr>
              <th className="text-start font-medium pb-2">السبب</th>
              <th className="text-start font-medium pb-2">التاريخ</th>
              <th className="text-end font-medium pb-2">النجوم</th>
            </tr>
          </thead>
          <tbody>
            {stars.items.map((s, i) => (
              <tr key={i} className="border-t border-white/15">
                <td className="py-2">{s.reason}</td>
                <td className="py-2 text-white/70">{fmt(s.date)}</td>
                <td className="py-2 text-end font-bold">+{s.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
