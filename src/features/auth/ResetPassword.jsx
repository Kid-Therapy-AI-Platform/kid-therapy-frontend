import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import AuthLayout, { AuthCard } from "@/components/AuthLayout";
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
      <AuthLayout
        background={nightBackground}
        title="الرابط غير صالح"
        subtitle="الصفحة دي بتفتح بعد تأكيد الكود. اطلب كودًا جديدًا لاسترجاع حسابك."
      >
        <Link
          to="/forgot-password"
          className="block rounded-2xl bg-brand-500 py-3 text-center font-bold text-white hover:bg-brand-600"
        >
          طلب كود جديد
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      background={nightBackground}
      title="كلمة مرور جديدة"
      subtitle="اختر كلمة مرور جديدة لحسابك"
    >
      <form onSubmit={handleSubmit} noValidate>
        <AuthCard>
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
        </AuthCard>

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
