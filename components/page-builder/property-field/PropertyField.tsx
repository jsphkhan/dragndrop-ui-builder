type PropertyFieldProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
};

export function PropertyField({
  label,
  value,
  onChange,
  multiline,
}: PropertyFieldProps) {
  const shared =
    "mt-1 w-full rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-sm text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  return (
    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-300">
      {label}
      {multiline ? (
        <textarea
          className={`${shared} min-h-[72px] resize-y`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className={shared}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
