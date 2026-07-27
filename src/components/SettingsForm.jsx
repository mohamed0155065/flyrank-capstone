import { useState } from 'react';
import './SettingsForm.css';

const FREQUENCIES = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

const initialState = {
  displayName: '',
  email: '',
  websiteUrl: '',
  checkFrequency: 'weekly',
  emailAlerts: true,
  timezone: 'UTC',
};

/**
 * Settings form for a tracked site's ranking preferences.
 * Controlled, single-source-of-state form with inline validation
 * on submit. Calls onSave(values) with the sanitized form data.
 */
export default function SettingsForm({ onSave, timezones = ['UTC', 'GMT', 'EST', 'PST', 'CET'] }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | saving | saved

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function validate(current) {
    const nextErrors = {};

    if (!current.displayName.trim()) {
      nextErrors.displayName = 'Enter a display name.';
    }

    if (!/^\S+@\S+\.\S+$/.test(current.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!/^https?:\/\/.+/.test(current.websiteUrl)) {
      nextErrors.websiteUrl = 'Enter a full URL, starting with http:// or https://.';
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus('saving');
    try {
      await onSave?.(values);
      setStatus('saved');
    } catch (error) {
      setStatus('idle');
      setErrors({ form: error.message ?? 'Could not save settings. Try again.' });
    }
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <p className="settings-form__eyebrow">Ranking preferences</p>
        <h2 className="settings-form__title">Track a site your way</h2>
        <p className="settings-form__subtitle">
          Set who gets notified and how often we check your rankings.
        </p>
      </header>

      {errors.form && (
        <p className="settings-form__error settings-form__error--form" role="alert">
          {errors.form}
        </p>
      )}

      <div className="settings-form__field">
        <label htmlFor="displayName">Display name</label>
        <input
          id="displayName"
          type="text"
          value={values.displayName}
          onChange={(e) => updateField('displayName', e.target.value)}
          aria-invalid={Boolean(errors.displayName)}
          aria-describedby={errors.displayName ? 'displayName-error' : undefined}
        />
        {errors.displayName && (
          <p id="displayName-error" className="settings-form__error">{errors.displayName}</p>
        )}
      </div>

      <div className="settings-form__field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => updateField('email', e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <p id="email-error" className="settings-form__error">{errors.email}</p>}
      </div>

      <div className="settings-form__field">
        <label htmlFor="websiteUrl">Website URL</label>
        <input
          id="websiteUrl"
          type="url"
          placeholder="https://example.com"
          value={values.websiteUrl}
          onChange={(e) => updateField('websiteUrl', e.target.value)}
          aria-invalid={Boolean(errors.websiteUrl)}
          aria-describedby={errors.websiteUrl ? 'websiteUrl-error' : undefined}
        />
        {errors.websiteUrl && (
          <p id="websiteUrl-error" className="settings-form__error">{errors.websiteUrl}</p>
        )}
      </div>

      <div className="settings-form__row">
        <div className="settings-form__field">
          <label htmlFor="checkFrequency">Check frequency</label>
          <select
            id="checkFrequency"
            value={values.checkFrequency}
            onChange={(e) => updateField('checkFrequency', e.target.value)}
          >
            {FREQUENCIES.map((freq) => (
              <option key={freq.value} value={freq.value}>{freq.label}</option>
            ))}
          </select>
        </div>

        <div className="settings-form__field">
          <label htmlFor="timezone">Timezone</label>
          <select
            id="timezone"
            value={values.timezone}
            onChange={(e) => updateField('timezone', e.target.value)}
          >
            {timezones.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>
      </div>

      <label className="settings-form__toggle">
        <input
          type="checkbox"
          checked={values.emailAlerts}
          onChange={(e) => updateField('emailAlerts', e.target.checked)}
        />
        <span>Email me when a ranking changes</span>
      </label>

      <div className="settings-form__actions">
        <button type="submit" disabled={status === 'saving'}>
          {status === 'saving' ? 'Saving…' : status === 'saved' ? 'Saved' : 'Save changes'}
        </button>
      </div>
    </form>
  );
}
