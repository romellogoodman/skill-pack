type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-sm">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative h-6 w-10 rounded-full bg-gray-300 transition-colors focus-visible:ring-2 aria-checked:bg-blue-600"
      >
        <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform" />
      </button>
    </label>
  );
}
