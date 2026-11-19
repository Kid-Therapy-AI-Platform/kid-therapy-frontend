export default function AuthLayout({ background, children }) {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat p-4"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="w-full max-w-md rounded-card bg-white/70 p-6 shadow-xl backdrop-blur-md sm:p-8">
        {children}
      </div>
    </div>
  );
}
