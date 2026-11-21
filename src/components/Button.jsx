import { ArrowLeft } from "lucide-react";

export default function Button({ children, ...props }) {
  return (
    <button
      className="flex w-full items-center justify-center gap-2  rounded-full bg-brand-500 px-4 py-3 font-bold text-white shadow-md transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      <ArrowLeft className="size-5" />
      {children}
    </button>
  );
}
