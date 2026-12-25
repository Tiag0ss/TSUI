import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { PasswordInput } from '../../src';

afterEach(() => {
  cleanup();
});

function ControlledPassword() {
  const [password, setPassword] = useState('secret-one');
  return <PasswordInput aria-label="Password" value={password} onChange={(event) => setPassword(event.target.value)} />;
}

describe('PasswordInput', () => {
  it('keeps the password off the HTML value attribute', async () => {
    const user = userEvent.setup();
    render(<ControlledPassword />);
    const input = screen.getByLabelText('Password');

    expect(input).toHaveValue('secret-one');
    expect(input).not.toHaveAttribute('value');
    expect(input.outerHTML).not.toContain('secret-one');

    await user.clear(input);
    await user.type(input, 'secret-two');

    expect(input).toHaveValue('secret-two');
    expect(input).not.toHaveAttribute('value');
    expect(input.outerHTML).not.toContain('secret-two');
  });

  it('does not restore the value attribute when the password is revealed', async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Password" defaultValue="secret-three" />);
    const input = screen.getByLabelText('Password');

    expect(input).toHaveValue('secret-three');
    expect(input).not.toHaveAttribute('value');

    await user.click(screen.getByRole('button', { name: 'Show password' }));

    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveValue('secret-three');
    expect(input).not.toHaveAttribute('value');
    expect(input.outerHTML).not.toContain('secret-three');
  });
});
