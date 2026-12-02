import logo from "../assets/backgrounds/logo.png";

export default function AuthLayout({ background, title, subtitle, children }) {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat px-4 py-8"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center">
        <h1 className="mx-auto mb-2 w-64 sm:w-72">
          <img src={logo} alt="مسار" className="h-auto w-full" />
        </h1>

        {title && (
          <h2 className="text-center text-2xl font-bold text-brand-900">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mb-6 mt-1 text-center text-sm text-slate-600">
            {subtitle}
          </p>
        )}

        {children}
      </div>
    </div>
  );
}

export function AuthCard({ children }) {
  return (
    <div className="mb-5 rounded-card bg-white/90 p-5 shadow-lg shadow-brand-400/20">
      {children}
    </div>
  );
}
