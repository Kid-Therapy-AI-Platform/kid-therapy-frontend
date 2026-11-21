import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import Input from "@/components/Input";
import Button from "@/components/Button";
import envelopeBackground from "@/assets/backgrounds/envelope.png";
import { forgetPassword } from "./authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("اكتب بريدًا إلكترونيًا صحيحًا");
      return;
    }
    setError("");

    setLoading(true);
    try {
      await forgetPassword({ email });
      setSent(true);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout background={envelopeBackground}>
      <h1 className="mb-2 text-center text-2xl font-extrabold text-brand-900">
        نسيت كلمة المرور؟
      </h1>

      {sent ? (
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <CheckCircle className="size-12 text-brand-600" />
          <p className="text-sm leading-7 text-slate-700">
            لو البريد ده مسجّل عندنا، هتوصلك رسالة فيها خطوات تغيير كلمة المرور.
            راجع صندوق الوارد، وفولدر الرسائل غير المرغوبة كمان.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-6 text-center text-sm text-slate-700">
            اكتب بريدك الإلكتروني وهنبعتلك خطوات استرجاع حسابك
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <Input
              id="email"
              label="البريد الإلكتروني"
              type="email"
              placeholder="البريد الإلكتروني"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              autoComplete="email"
            />

            {serverError && (
              <p className="mb-4 rounded-2xl bg-red-50 p-3 text-center text-sm text-red-700">
                {serverError}
              </p>
            )}

            <Button type="submit" disabled={loading}>
              {loading ? "جارٍ الإرسال..." : "إرسال"}
            </Button>
          </form>
        </>
      )}

      <p className="mt-6 text-center text-sm">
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
