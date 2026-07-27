import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsForm } from '../src/components/form/SettingsForm';

describe('SettingsForm', () => {
  it('renders labeled Full Name and Email inputs', () => {
    render(<SettingsForm onSubmit={vi.fn()} />);

    expect(screen.getByLabelText('Full Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('shows required errors when submitted empty', async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(await screen.findByText('Full name is required')).toBeInTheDocument();
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
  });

  it('shows an error for an invalid email format', async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(
      await screen.findByText('Enter a valid email address'),
    ).toBeInTheDocument();
  });

  it('marks invalid fields with aria-invalid="true"', async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.getByLabelText('Full Name')).toHaveAttribute(
        'aria-invalid',
        'true',
      );
      expect(screen.getByLabelText('Email')).toHaveAttribute(
        'aria-invalid',
        'true',
      );
    });
  });

  it('does not mark valid fields as invalid', async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);

    const nameInput = screen.getByLabelText('Full Name');
    await user.type(nameInput, 'Jane Doe');
    await user.tab();

    expect(nameInput).toHaveAttribute('aria-invalid', 'false');
  });

  it('calls onSubmit with valid values', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    render(<SettingsForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText('Full Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        { fullName: 'Jane Doe', email: 'jane@example.com' },
        expect.anything(),
      );
    });
  });

  it('is fully keyboard navigable via Tab order', async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);

    await user.tab();
    expect(screen.getByLabelText('Full Name')).toHaveFocus();

    await user.tab();
    expect(screen.getByLabelText('Email')).toHaveFocus();

    await user.tab();
    expect(screen.getByRole('button', { name: /save changes/i })).toHaveFocus();
  });
});
