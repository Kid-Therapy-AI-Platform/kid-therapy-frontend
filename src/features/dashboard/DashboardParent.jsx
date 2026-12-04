import { Baby, Sparkles } from "lucide-react";
import dayBackground from "@/assets/backgrounds/day.png";
import logo from "../../assets/backgrounds/logo.png";

// TODO(backend): استبدل DATA كلها بنتيجة الـ API لما تجهز
const DATA = {
  profile: {
    parentName: "أحمد حسن",
    childName: "عمر",
    childAge: 6,
    level: 2,
    selectedFears: ["darkness"],
  },
};

const FEAR_LABELS = { darkness: "الظلام" };

function Card({ title, children }) {
  return (
    <section className="rounded-card bg-white/90 p-5 shadow-lg shadow-brand-400/20">
      {title && (
        <h2 className="mb-4 text-lg font-bold text-brand-900">{title}</h2>
      )}
      {children}
    </section>
  );
}

export default function DashboardParent() {
  const { profile } = DATA;

  return (
    <div
      className="min-h-screen bg-cover bg-fixed bg-center px-4 py-6"
      style={{ backgroundImage: `url(${dayBackground})` }}
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex items-center justify-between">
          <img src={logo} alt="مسار" className="h-14 w-auto" />
          <p className="font-semibold text-brand-900">
            أهلاً {profile.parentName}
          </p>
        </header>

        <Card title="بيانات الطفل">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
              <Baby className="size-8" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-brand-900">
                {profile.childName}
              </p>
              <p className="text-sm text-slate-600">{profile.childAge} سنوات</p>
            </div>
            <div className="ms-auto flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 font-bold text-brand-900">
              <Sparkles className="size-4" />
              المستوى {profile.level}
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            الخوف المختار:{" "}
            <span className="font-semibold text-brand-900">
              {profile.selectedFears.map((f) => FEAR_LABELS[f] ?? f).join("، ")}
            </span>
          </p>
        </Card>
      </div>
    </div>
  );
}
