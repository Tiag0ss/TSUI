import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Drawer, Modal, Tabs, TextBox } from '../../src';

describe('Drawer', () => {
  it('exposes a labelled dialog and closes on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Drawer open title="Filters" onClose={onClose}>
        <Button>Apply</Button>
      </Drawer>,
    );
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });
});

describe('Modal', () => {
  it('keeps focus in a controlled field while typing', async () => {
    const user = userEvent.setup();
    function Dialog() {
      const [open, setOpen] = useState(true);
      const [name, setName] = useState('');
      return (
        <Modal open={open} title="Rename" onClose={() => setOpen(false)}>
          <TextBox aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
        </Modal>
      );
    }
    render(<Dialog />);
    const field = screen.getByRole('textbox', { name: 'Name' });
    field.focus();
    await user.keyboard('D');
    expect(document.activeElement).toBe(field);
    await user.keyboard('ocs');
    expect(document.activeElement).toBe(field);
    expect(field).toHaveValue('Docs');
  });
});

describe('Tabs', () => {
  it('moves between tabs with arrow keys', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Tabs
        value="one"
        onChange={onChange}
        tabs={[
          { id: 'one', label: 'One' },
          { id: 'two', label: 'Two' },
        ]}
      />,
    );
    screen.getByRole('tab', { name: 'One' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenCalledWith('two');
  });
});
