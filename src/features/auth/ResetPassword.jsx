import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import Input from "@/components/Input";
import Button from "@/components/Button";
import nightBackground from "@/assets/backgrounds/night.png";
import { resetPassword } from "./authService";

export default function ResetPassword() {
  const location = useLocation();
  const { email, resetCode } = location.state ?? {};
  const navigate = useNavigate();

  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.id]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.password.length < 8)
      e.password = "كلمة المرور لازم تكون 8 أحرف على الأقل";
    if (form.confirmPassword !== form.password)
      e.confirmPassword = "كلمتا المرور غير متطابقتين";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    setServerError("");
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      await resetPassword({ email, resetCode, ...form });
      navigate("/login", { state: { passwordReset: true } });
    } catch (err) {
      setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!email || !resetCode) {
    return (
      <AuthLayout background={nightBackground}>
        <h1 className="mb-3 text-center text-2xl font-extrabold text-brand-900">
          الرابط غير صالح
        </h1>
        <p className="mb-6 text-center text-sm leading-7 text-slate-700">
          الصفحة دي بتفتح بعد تأكيد الكود. اطلب كودًا جديدًا لاسترجاع حسابك.
        </p>
        <Link
          to="/forgot-password"
          className="block rounded-full bg-brand-500 py-3 text-center font-bold text-white hover:bg-brand-600"
        >
          طلب كود جديد
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout background={nightBackground}>
      <h1 className="mb-2 text-center text-2xl font-extrabold text-brand-900">
        كلمة مرور جديدة
      </h1>
      <p className="mb-6 text-center text-sm text-slate-700">
        اختر كلمة مرور جديدة لحسابك
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <Input
          id="password"
          label="كلمة المرور الجديدة"
          type="password"
          placeholder="كلمة المرور الجديدة"
          icon={Lock}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="new-password"
        />
        <Input
          id="confirmPassword"
          label="تأكيد كلمة المرور"
          type="password"
          placeholder="تأكيد كلمة المرور"
          icon={Lock}
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        {serverError && (
          <p className="mb-4 rounded-2xl bg-red-50 p-3 text-center text-sm text-red-700">
            {serverError}
          </p>
        )}

        <Button type="submit" disabled={loading}>
          {loading ? "جارٍ الحفظ..." : "حفظ كلمة المرور"}
        </Button>
      </form>
    </AuthLayout>
  );
}
