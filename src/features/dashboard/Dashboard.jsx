export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <h1 className="text-2xl font-bold text-indigo-600">
        Welcome {user?.username}
      </h1>
    </div>
  );
}

