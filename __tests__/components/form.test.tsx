import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { Button, Form, FormItem, TextBox } from '../../src';

function DemoForm() {
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState('');

  return (
    <Form
      errors={errors}
      onSubmit={() => {
        if (!name.trim()) {
          setErrors({ name: 'Enter a name.' });
          setSaved('');
          return;
        }
        setErrors({});
        setSaved(name);
      }}
    >
      <FormItem label="Name" name="name" required>
        <TextBox value={name} onChange={(event) => setName(event.target.value)} />
      </FormItem>
      <Button type="submit">Save</Button>
      {saved ? <p>{saved}</p> : null}
    </Form>
  );
}

describe('Form', () => {
  it('shows field errors on submit and keeps the page in place', async () => {
    const user = userEvent.setup();
    render(<DemoForm />);
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a name.');
    await user.type(screen.getByLabelText('Name'), 'Ada');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Ada')).toBeInTheDocument();
  });
});
