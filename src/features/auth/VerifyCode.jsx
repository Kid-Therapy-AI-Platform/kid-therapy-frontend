import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/Button";
import envelopeBackground from "@/assets/backgrounds/envelope.png";
import { forgotPassword, verifyCode } from "./authService";
export default function VerifyCode() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  // لو فتحت الصفحة مباشرة من غير إيميل، نرجّعك لأول خطوة
  if (!email) return <Navigate to="/forgot-password" replace />;

  const handleChange = (e) => {
    // أرقام فقط، 6 خانات كحد أقصى
    setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!/^\d{6}$/.test(code)) {
      setError("اكتب الكود المكوّن من 6 أرقام");
      return;
    }

    setLoading(true);
    try {
      // الباك بيتحقق بس، ومش بيرجّع توكن. هنبعت الإيميل والكود لصفحة الريست.
      await verifyCode({ email, resetCode: code });
      navigate("/reset-password", {
        state: { email, resetCode: code },
        replace: true,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setInfo("");
    try {
      await forgotPassword({ email });
      setCode("");
      setInfo("أرسلنا لك كودًا جديدًا");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout background={envelopeBackground}>
      <h1 className="mb-2 text-center text-2xl font-extrabold text-brand-900">
        اكتب الكود
      </h1>
      <p className="mb-6 text-center text-sm leading-7 text-slate-700">
        لو البريد{" "}
        <span dir="ltr" className="font-semibold">
          {email}
        </span>{" "}
        مسجّل عندنا، هتوصلك رسالة فيها كود من 6 أرقام.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="code" className="sr-only">
          كود التحقق
        </label>
        <input
          id="code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          dir="ltr"
          placeholder="______"
          value={code}
          onChange={handleChange}
          className={`mb-2 w-full rounded-full border bg-brand-50/80 py-3 text-center text-2xl font-bold tracking-[0.5em] text-slate-800 outline-none transition placeholder:text-slate-300 focus:ring-2 focus:ring-brand-400 ${
            error ? "border-red-400" : "border-brand-100"
          }`}
        />

        {error && (
          <p className="mb-4 rounded-2xl bg-red-50 p-3 text-center text-sm text-red-700">
            {error}
          </p>
        )}
        {info && (
          <p className="mb-4 rounded-2xl bg-green-50 p-3 text-center text-sm text-green-800">
            {info}
          </p>
        )}

        <div className="mt-4">
          <Button type="submit" disabled={loading}>
            {loading ? "جارٍ التحقق..." : "تأكيد"}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        ما وصلكش الكود؟{" "}
        <button
          type="button"
          onClick={handleResend}
          className="font-bold text-brand-900 hover:underline"
        >
          إعادة الإرسال
        </button>
      </p>

      <p className="mt-3 text-center text-sm">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 font-bold text-brand-900 hover:underline"
        >
          <ArrowRight className="size-4" />
          العودة لتسجيل الدخول
        </Link>
      </p>
    </AuthLayout>
  );
}
