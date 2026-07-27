import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField } from './FormField';
import { settingsSchema, type SettingsFormValues } from '../../lib/settingsSchema';

export interface SettingsFormProps {
  /** Called with validated values on successful submit. */
  onSubmit: (values: SettingsFormValues) => void;
  /** Optional initial values (e.g. loaded from a user profile). */
  defaultValues?: Partial<SettingsFormValues>;
}

/**
 * Settings form: collects Full Name and Email, validated with Zod
 * via React Hook Form. Fully keyboard-navigable and screen-reader
 * friendly (labeled inputs, aria-invalid, live error text).
 */
export function SettingsForm({ onSubmit, defaultValues }: SettingsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      fullName: defaultValues?.fullName ?? '',
      email: defaultValues?.email ?? '',
    },
    mode: 'onBlur',
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-md flex-col gap-4"
      aria-label="Settings form"
    >
      <FormField
        label="Full Name"
        error={errors.fullName?.message}
        autoComplete="name"
        {...register('fullName')}
      />

      <FormField
        label="Email"
        type="email"
        error={errors.email?.message}
        autoComplete="email"
        {...register('email')}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? 'Saving…' : 'Save Changes'}
      </button>

      {isSubmitSuccessful && (
        <p role="status" className="text-sm text-green-600">
          Settings saved successfully.
        </p>
      )}
    </form>
  );
}
