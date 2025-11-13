interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h2 className="mb-2 text-2xl font-bold text-zinc-900">{title}</h2>
      {description && (
        <p className="text-sm text-zinc-600">{description}</p>
      )}
    </div>
  );
}

