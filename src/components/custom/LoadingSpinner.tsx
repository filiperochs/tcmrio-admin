import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({
  message = "Carregando...",
  fullScreen = false
}: LoadingSpinnerProps) {
  const containerClasses = fullScreen
    ? "min-h-screen bg-zinc-50 flex items-center justify-center"
    : "flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-12";

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
        <p className="text-sm text-zinc-500">{message}</p>
      </div>
    </div>
  );
}

