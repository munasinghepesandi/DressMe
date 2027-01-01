import { Check } from "lucide-react";
import { useStore } from "../context/StoreContext";

const Toast = () => {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[60] flex items-center gap-2.5 bg-[#171512] px-5 py-3 text-xs font-medium tracking-wide text-[#F8F6F2] shadow-2xl animate-toast-in"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B85D3B] text-white">
        <Check className="h-3 w-3" strokeWidth={2.5} />
      </span>
      <span>{toast.message}</span>
    </div>
  );
};

export default Toast;
