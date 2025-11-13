interface StatCardProps {
  value: number | string;
  label: string;
  valueColor?: "default" | "green" | "red" | "zinc";
}

const valueColorClasses = {
  default: "text-zinc-900",
  green: "text-green-600",
  red: "text-red-600",
  zinc: "text-zinc-600",
};

export function StatCard({ value, label, valueColor = "default" }: StatCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4">
      <div className={`text-2xl font-bold ${valueColorClasses[valueColor]}`}>
        {value}
      </div>
      <div className="text-xs text-zinc-500">{label}</div>
    </div>
  );
}

