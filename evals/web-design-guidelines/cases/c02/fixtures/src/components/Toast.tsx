import { useEffect } from "react";
import { XIcon } from "./icons";

type ToastProps = {
  message: string;
  onDismiss: () => void;
};

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="fixed bottom-4 right-4 flex items-center gap-3 rounded bg-gray-900 px-4 py-3 text-white shadow-lg transition-all duration-300">
      <p className="min-w-0 break-words text-sm">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="rounded p-1 hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-white"
      >
        <XIcon aria-hidden="true" />
      </button>
    </div>
  );
}
