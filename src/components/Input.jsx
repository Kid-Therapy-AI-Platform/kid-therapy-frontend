import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  label,
  id,
  error,
  icon: Icon,
  type = "text",
  ...props
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-4 last:mb-0">
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-brand-900"
      >
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-brand-600" />
        )}

        <input
          id={id}
          type={isPassword && show ? "text" : type}
          className={`w-full rounded-2xl border bg-brand-50 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-brand-400 ${
            Icon ? "ps-12" : "ps-4"
          } ${isPassword ? "pe-12" : "pe-4"} ${
            error ? "border-red-400" : "border-brand-100"
          }`}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            className="absolute end-4 top-1/2 -translate-y-1/2 text-brand-600"
          >
            {show ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
          </button>
        )}
      </div>

      {error && <p className="mt-1 px-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
