import { getPasswordStrength, PasswordStrength } from "../validate";

interface StrengthMeterProps {
  password: string;
}

const barClasses: Record<PasswordStrength, string> = {
  weak: "h-full w-1/3 rounded-full bg-rose-500 transition-all duration-300",
  medium: "h-full w-2/3 rounded-full bg-amber-500 transition-all duration-300",
  strong: "h-full w-full rounded-full bg-emerald-500 transition-all duration-300",
};

const labelClasses: Record<PasswordStrength, string> = {
  weak: "text-xs font-semibold text-rose-600",
  medium: "text-xs font-semibold text-amber-600",
  strong: "text-xs font-semibold text-emerald-600",
};

const labelText: Record<PasswordStrength, string> = {
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
};

export default function StrengthMeter({ password }: StrengthMeterProps) {
  if (!password) {
    return null;
  }

  const strength = getPasswordStrength(password);

  return (
    <div className="mt-1.5 flex flex-col gap-1">
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
        <div className={barClasses[strength]} />
      </div>
      <span className={labelClasses[strength]}>
        Strength: {labelText[strength]}
      </span>
    </div>
  );
}
