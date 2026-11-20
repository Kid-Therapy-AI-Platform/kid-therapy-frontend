import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import Input from "@/components/Input";
import Button from "@/components/Button";
import dayBackground from "@/assets/backgrounds/day.png";
import { registerUser } from "./authService";

const APP_NAME = "اسم التطبيق"; // غيّره لاسم التطبيق النهائي

export default function Signup() {
  const [form, setForm] = useState({
    parentName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.id]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.parentName.trim()) e.parentName = "اسم ولي الأمر مطلوب";
    if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "اكتب بريدًا إلكترونيًا صحيحًا";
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
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout background={dayBackground}>
      <h1 className="mb-6 text-center text-4xl font-extrabold text-brand-900">
        {APP_NAME}
      </h1>

      <h2 className="text-center text-2xl font-bold text-brand-900">
        أنشئ حسابك
      </h2>
      <p className="mb-6 mt-1 text-center text-sm text-slate-700">
        ابدأ رحلة الشجاعة مع طفلك
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <Input
          id="parentName"
          label="اسم ولي الأمر"
          placeholder="اسم ولي الأمر"
          icon={User}
          value={form.parentName}
          onChange={handleChange}
          error={errors.parentName}
          autoComplete="name"
        />
        <Input
          id="email"
          label="البريد الإلكتروني"
          type="email"
          placeholder="البريد الإلكتروني"
          icon={Mail}
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          id="password"
          label="كلمة المرور"
          type="password"
          placeholder="كلمة المرور"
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
          {loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        عندك حساب بالفعل؟{" "}
        <Link to="/login" className="font-bold text-brand-900 hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </AuthLayout>
  );
}
