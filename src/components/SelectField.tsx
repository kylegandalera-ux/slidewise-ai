interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[] | number[];
}

export function SelectField({ label, options, ...props }: SelectFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-navy">
      {label}
      <select
        className="rounded-md border border-line bg-white px-3 py-2.5 text-sm font-normal text-navy outline-none focus:border-royal focus:ring-2 focus:ring-blue-100"
        {...props}
      >
        {options.map((option) => (
          <option key={String(option)} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
