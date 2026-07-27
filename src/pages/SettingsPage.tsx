import { SettingsForm } from '../components/form/SettingsForm';
import type { SettingsFormValues } from '../lib/settingsSchema';

export function SettingsPage() {
  const handleSubmit = (values: SettingsFormValues) => {
    // In a real app this would call an API. Logging keeps this
    // component free of side-effect assumptions for now.
    console.log('Settings saved:', values);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-600">
          Update your account details below.
        </p>
      </div>
      <SettingsForm onSubmit={handleSubmit} />
    </main>
  );
}
