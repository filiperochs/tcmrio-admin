interface ErrorStateProps {
  message?: string;
  description?: string;
}

export function ErrorState({
  message = "Erro ao carregar dados",
  description
}: ErrorStateProps) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <p className="text-sm font-medium text-red-800">
        {message}
      </p>
      {description && (
        <p className="mt-2 text-xs text-red-600">{description}</p>
      )}
    </div>
  );
}

