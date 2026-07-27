import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface FormFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {
  /** Visible label text for the input. */
  label: string;
  /** Validation error message, if any. Also drives aria-invalid. */
  error?: string;
}

/**
 * Reusable, accessible labeled text input.
 *
 * - Associates a <label> with the input via a generated id.
 * - Sets aria-invalid and aria-describedby when there is an error.
 * - Forwards refs so it can be registered with React Hook Form.
 */
export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, id, ...inputProps }, ref) => {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const errorId = `${fieldId}-error`;

    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={fieldId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
        <input
          id={fieldId}
          ref={ref}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          className={`rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            error
              ? 'border-red-500 focus:ring-red-400'
              : 'border-gray-300 focus:ring-blue-400'
          }`}
          {...inputProps}
        />
        {error && (
          <p id={errorId} role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  },
);

FormField.displayName = 'FormField';
