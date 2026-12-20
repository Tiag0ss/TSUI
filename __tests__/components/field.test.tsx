import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field, TextBox } from '../../src';

describe('Field', () => {
  it('wires the label, hint, and control id', () => {
    render(
      <Field label="Full name" hint="Shown on comments.">
        <TextBox defaultValue="Ada" />
      </Field>,
    );
    const input = screen.getByLabelText('Full name');
    expect(input).toHaveValue('Ada');
    expect(input).toHaveAccessibleDescription('Shown on comments.');
  });

  it('marks the control invalid and announces the error', () => {
    render(
      <Field label="Email" error="Enter a valid email address.">
        <TextBox defaultValue="ada" />
      </Field>,
    );
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.');
    expect(input).toHaveAccessibleDescription('Enter a valid email address.');
  });
});
