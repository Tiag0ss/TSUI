import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { useState } from 'react';
import { FloatLabel, MultiInput, SearchableMultiSelect, SearchableSelect, TextBox } from '../../src';

const options = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Editor' },
];

function SelectDemo() {
  const [role, setRole] = useState('');
  return (
    <FloatLabel label="Role" htmlFor="float-role">
      <SearchableSelect id="float-role" value={role} onChange={setRole} options={options} />
    </FloatLabel>
  );
}

function MultiSelectDemo() {
  const [roles, setRoles] = useState<Array<string | number>>([]);
  return (
    <FloatLabel label="Roles" htmlFor="float-roles">
      <SearchableMultiSelect id="float-roles" values={roles} onChange={setRoles} options={options} />
    </FloatLabel>
  );
}

function MultiInputDemo() {
  const [people, setPeople] = useState<string[]>([]);
  return (
    <FloatLabel label="People" htmlFor="float-people">
      <MultiInput id="float-people" tokens={people} onTokensChange={setPeople} />
    </FloatLabel>
  );
}

describe('FloatLabel', () => {
  it('marks a text field filled after typing', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <FloatLabel label="Username" htmlFor="float-user">
        <TextBox id="float-user" placeholder=" " />
      </FloatLabel>,
    );

    expect(container.querySelector('.tsui-float-label')).not.toHaveClass('is-filled');
    await user.type(screen.getByLabelText('Username'), 'ada');
    expect(container.querySelector('.tsui-float-label')).toHaveClass('is-filled');
  });

  it('floats when a select receives a value', async () => {
    const user = userEvent.setup();
    const { container } = render(<SelectDemo />);
    const wrap = container.querySelector('.tsui-float-label');

    expect(wrap).not.toHaveClass('is-filled');
    expect(screen.getByRole('combobox')).toHaveAttribute('data-empty', 'true');
    await user.click(screen.getByRole('combobox'));
    await user.click(screen.getByRole('option', { name: 'Owner' }));
    expect(wrap).toHaveClass('is-filled');
    expect(screen.getByRole('combobox')).toHaveAttribute('data-filled', 'true');
  });

  it('floats when a multi select or multi input has values', async () => {
    const user = userEvent.setup();
    const multi = render(<MultiSelectDemo />);
    expect(multi.container.querySelector('.tsui-float-label')).not.toHaveClass('is-filled');
    await user.click(multi.getByRole('combobox'));
    await user.click(multi.getByRole('option', { name: 'Editor' }));
    expect(multi.container.querySelector('.tsui-float-label')).toHaveClass('is-filled');
    multi.unmount();

    const tokens = render(<MultiInputDemo />);
    expect(tokens.container.querySelector('.tsui-float-label')).not.toHaveClass('is-filled');
    await user.type(tokens.getByLabelText('People'), 'Ada{Enter}');
    expect(tokens.container.querySelector('.tsui-float-label')).toHaveClass('is-filled');
  });
});
