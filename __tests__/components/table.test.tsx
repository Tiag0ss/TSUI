import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Table } from '../../src';

const rows = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Grace' },
];

describe('Table', () => {
  it('exposes aria-sort on sortable columns', async () => {
    const user = userEvent.setup();
    render(
      <Table
        columns={[{ id: 'name', header: 'Name', accessor: (row) => row.name, sortValue: (row) => row.name }]}
        rows={rows}
      />,
    );
    const header = screen.getByRole('columnheader', { name: 'Name' });
    expect(header).toHaveAttribute('aria-sort', 'none');
    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(header).toHaveAttribute('aria-sort', 'ascending');
  });

  it('writes pending preferences when the table unmounts', () => {
    const persistKey = 'test-persist-flush';
    window.localStorage.removeItem(`tsui.table.${persistKey}`);
    const view = render(
      <Table
        persistKey={persistKey}
        densityControl
        columns={[{ id: 'name', header: 'Name', accessor: (row) => row.name }]}
        rows={rows}
      />,
    );
    screen.getByRole('button', { name: 'Compact' }).click();
    view.unmount();
    expect(window.localStorage.getItem(`tsui.table.${persistKey}`)).toContain('compact');
  });
});
