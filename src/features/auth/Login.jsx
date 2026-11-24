import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import Input from "@/components/Input";
import Button from "@/components/Button";
import dayBackground from "@/assets/backgrounds/day.png";
import { loginUser } from "./authService";

const APP_NAME = "Tiny Steps";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const passwordReset = location.state?.passwordReset;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.id]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "اكتب بريدًا إلكترونيًا صحيحًا";
    if (!form.password) newErrors.password = "كلمة المرور مطلوبة";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    setServerError("");
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const data = await loginUser(form);
      // localStorage.setItem("token", data.token);
      // localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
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
        أهلاً بعودتك!
      </h2>
      <p className="mb-6 mt-1 text-center text-sm text-slate-700">
        مستعدين نكمل رحلة الشجاعة؟
      </p>
      {passwordReset && (
        <p className="mb-4 rounded-2xl bg-green-50 p-3 text-center text-sm text-green-800">
          تم تغيير كلمة المرور. سجّل الدخول بالكلمة الجديدة.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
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
          autoComplete="current-password"
        />

        <p className="mb-4 text-sm">
          <Link
            to="/forgot-password"
            className="font-semibold text-brand-900 hover:underline"
          >
            نسيت كلمة المرور؟
          </Link>
        </p>

        {serverError && (
          <p className="mb-4 rounded-2xl bg-red-50 p-3 text-center text-sm text-red-700">
            {serverError}
          </p>
        )}

        <Button type="submit" disabled={loading}>
          {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-700">
        معندكيش حساب؟{" "}
        <Link to="/signup" className="font-bold text-brand-900 hover:underline">
          إنشاء حساب جديد
        </Link>
      </p>
    </AuthLayout>
  );
}
