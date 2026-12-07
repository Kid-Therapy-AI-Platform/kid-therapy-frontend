import { Gauge, TrendingDown, ListChecks, Star } from "lucide-react";
import { DATA } from "./data";
import SideNav from "../../components/SideNav";
import StatCard from "../../components/StatCard";
import Spark from "../../components/Spark";
import FearChart from "../../components/FearChart";
import ChildCard from "../../components/ChildCard";
import StepsCard from "../../components/StepsCard";
import StarsCard from "../../components/StarsCard";
import AssessmentCard from "../../components/AssessmentCard";
import logo from "../../assets/backgrounds/logo.png";

export default function DashboardParent() {
  const { profile, assessment, attempts, steps, stars } = DATA;
  const last = attempts.at(-1);
  const prev = attempts.at(-2);

  return (
    <div className="min-h-screen bg-page text-ink">
      <SideNav />
      <main
        id="overview"
        className="mx-auto max-w-6xl px-4 pt-6 pb-28 lg:pb-10 lg:pr-24 lg:pl-8 space-y-5"
      >
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">أهلًا {profile.parentName}</h1>
            <p className="text-sm text-muted">
              متابعة تقدّم {profile.childName} كما هو مسجّل في التطبيق
            </p>
          </div>
          <img src={logo} alt="مسار" className="h-12 w-auto" />
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="التقييم"
            icon={Gauge}
            value={assessment?.score ?? "—"}
            unit={assessment ? "من 100" : ""}
            note={assessment ? `مستوى ${assessment.severity}` : "لم يُجرَ بعد"}
          />
          <StatCard
            label="آخر درجة خوف"
            icon={TrendingDown}
            value={last?.fearScore ?? "—"}
            unit={last ? "من 10" : ""}
            note={prev ? `السابقة ${prev.fearScore}` : "لا محاولات بعد"}
          >
            <Spark values={attempts.map((a) => a.fearScore)} />
          </StatCard>
          <StatCard
            label="الخطوات المكتملة"
            icon={ListChecks}
            value={steps.length}
            note="في سلّم التعرّض"
          />
          <StatCard
            label="النجوم"
            icon={Star}
            tone="mint"
            value={stars.total}
            note="مجموع ما كسبه الطفل"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          <FearChart attempts={attempts} aiSummary={assessment?.aiSummary} />
          <ChildCard
            profile={profile}
            steps={steps.length}
            stars={stars.total}
            lastDate={last?.date}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          <StarsCard stars={stars} />
          <StepsCard steps={steps} />
          <AssessmentCard assessment={assessment} />
        </div>
      </main>
    </div>
  );
}
