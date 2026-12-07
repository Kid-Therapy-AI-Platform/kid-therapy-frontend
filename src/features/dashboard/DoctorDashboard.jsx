import { useNavigate } from "react-router-dom";
import logout from "@/services/logout";
import logo from "../../assets/backgrounds/logo.png";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-page grid place-items-center p-6 text-center">
      <div className="bg-wash rounded-panel p-8 max-w-sm w-full">
        <img src={logo} alt="مسار" className="h-14 mx-auto" />
        <h1 className="mt-4 text-xl font-bold text-ink">لوحة الطبيب</h1>
        <p className="mt-1 text-sm text-muted">قيد الإنشاء</p>
        <button
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
          className="mt-6 rounded-full bg-ink text-white px-6 py-2.5 text-sm font-semibold"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
}
