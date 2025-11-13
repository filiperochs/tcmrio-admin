import { forwardRef } from "react";
import { LucideIcon } from "lucide-react";

interface InputWithIconProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon;
  label: string;
}

export const InputWithIcon = forwardRef<HTMLInputElement, InputWithIconProps>(
  ({ icon: Icon, label, id, className = "", ...props }, ref) => {
    return (
      <div>
        <label
          htmlFor={id}
          className="block text-sm font-medium text-zinc-700 mb-2"
        >
          {label}
        </label>
        <div className="relative">
          <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            ref={ref}
            id={id}
            className={`w-full rounded-lg border border-zinc-200 bg-white pl-10 pr-4 py-2.5 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 disabled:bg-zinc-50 disabled:cursor-not-allowed ${className}`}
            {...props}
          />
        </div>
      </div>
    );
  }
);

InputWithIcon.displayName = "InputWithIcon";

