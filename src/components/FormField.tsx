interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
}

export function FormField({ label, helper, ...props }: FormFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-navy">
      {label}
      <input
        className="rounded-md border border-line bg-white px-3 py-2.5 text-sm font-normal text-navy outline-none focus:border-royal focus:ring-2 focus:ring-blue-100"
        {...props}
      />
      {helper && <span className="text-xs font-normal text-muted">{helper}</span>}
    </label>
  );
}
