import { useMemo, useState } from 'react';
import {
  AreaChart,
  Avatar,
  BarChart,
  Button,
  Chip,
  Drawer,
  MetricHeader,
  Paper,
  PieChart,
  SearchableSelect,
  StatusText,
  Table,
  type TableColumn,
} from '@tiag0ss/tsui';
import { AppShell } from '../shared/AppShell';

type PageId = 'overview' | 'orders' | 'customers' | 'reports';
type OrderStatus = 'Paid' | 'Packed' | 'Shipped' | 'Refunded';

type Order = {
  id: string;
  customer: string;
  company: string;
  channel: 'Web' | 'Retail' | 'Partner';
  total: number;
  status: OrderStatus;
  placedAt: string;
};

const WEEK_REVENUE = [
  { label: 'Mon', value: 8200 },
  { label: 'Tue', value: 9400 },
  { label: 'Wed', value: 7600 },
  { label: 'Thu', value: 11800 },
  { label: 'Fri', value: 10400 },
  { label: 'Sat', value: 6900 },
  { label: 'Sun', value: 5100 },
];

const MONTH_REVENUE = [
  { label: 'W1', value: 42000 },
  { label: 'W2', value: 46800 },
  { label: 'W3', value: 39100 },
  { label: 'W4', value: 51200 },
];

const ORDERS: Order[] = [
  { id: '10482', customer: 'Ada Lovelace', company: 'Analytical Engines', channel: 'Web', total: 1280, status: 'Paid', placedAt: 'Today, 09:14' },
  { id: '10481', customer: 'Alan Turing', company: 'Bletchley Retail', channel: 'Retail', total: 860, status: 'Packed', placedAt: 'Today, 08:02' },
  { id: '10480', customer: 'Grace Hopper', company: 'Compiler Co', channel: 'Partner', total: 2140, status: 'Shipped', placedAt: 'Yesterday' },
  { id: '10479', customer: 'Katherine Johnson', company: 'Orbital Labs', channel: 'Web', total: 540, status: 'Refunded', placedAt: 'Yesterday' },
  { id: '10478', customer: 'Margaret Hamilton', company: 'Apollo Systems', channel: 'Web', total: 1760, status: 'Shipped', placedAt: '24 Dec' },
  { id: '10477', customer: 'Radia Perlman', company: 'Bridge Networks', channel: 'Retail', total: 920, status: 'Packed', placedAt: '24 Dec' },
  { id: '10476', customer: 'Barbara Liskov', company: 'Substitution Ltd', channel: 'Partner', total: 1430, status: 'Paid', placedAt: '23 Dec' },
  { id: '10475', customer: 'Frances Allen', company: 'Optimizing Compilers', channel: 'Web', total: 670, status: 'Shipped', placedAt: '23 Dec' },
];

const CUSTOMERS = [
  { id: 'c1', name: 'Ada Lovelace', company: 'Analytical Engines', spend: 8420, orders: 12, health: 'Healthy' },
  { id: 'c2', name: 'Alan Turing', company: 'Bletchley Retail', spend: 5190, orders: 8, health: 'Healthy' },
  { id: 'c3', name: 'Grace Hopper', company: 'Compiler Co', spend: 12040, orders: 15, health: 'Watch' },
  { id: 'c4', name: 'Katherine Johnson', company: 'Orbital Labs', spend: 2760, orders: 4, health: 'At risk' },
];

function money(value: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function orderTone(status: OrderStatus) {
  if (status === 'Paid' || status === 'Shipped') return 'success' as const;
  if (status === 'Packed') return 'info' as const;
  return 'warning' as const;
}

export function DashboardApp() {
  const [page, setPage] = useState<PageId>('overview');
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [selected, setSelected] = useState<Order | null>(null);

  const revenue = period === 'week' ? WEEK_REVENUE : MONTH_REVENUE;
  const sales = revenue.reduce((sum, item) => sum + item.value, 0);
  const visibleOrders = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return ORDERS.filter((order) => {
      const matchesQuery = !needle || `${order.id} ${order.customer} ${order.company}`.toLowerCase().includes(needle);
      const matchesStatus = status === 'all' || order.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  const channels = (['Web', 'Retail', 'Partner'] as const).map((channel) => ({
    label: channel,
    value: ORDERS.filter((order) => order.channel === channel).length,
  }));

  const columns: Array<TableColumn<Order>> = [
    { id: 'id', header: 'Order', accessor: (row) => `#${row.id}`, sortValue: (row) => row.id },
    {
      id: 'customer',
      header: 'Customer',
      accessor: (row) => (
        <span className="tpl-person">
          <Avatar name={row.customer} size="sm" />
          <span>
            <strong>{row.customer}</strong>
            <div className="tpl-muted">{row.company}</div>
          </span>
        </span>
      ),
      sortValue: (row) => row.customer,
    },
    { id: 'channel', header: 'Channel', accessor: (row) => row.channel, sortValue: (row) => row.channel },
    { id: 'placedAt', header: 'Placed', accessor: (row) => row.placedAt },
    { id: 'total', header: 'Total', accessor: (row) => money(row.total), sortValue: (row) => row.total, align: 'right' },
    { id: 'status', header: 'Status', accessor: (row) => <StatusText state={orderTone(row.status)}>{row.status}</StatusText>, sortValue: (row) => row.status },
  ];

  const titles: Record<PageId, { title: string; subtitle: string }> = {
    overview: { title: 'Overview', subtitle: 'Revenue, fulfilment, and channel mix.' },
    orders: { title: 'Orders', subtitle: 'Search, filter, and inspect fulfilment.' },
    customers: { title: 'Customers', subtitle: 'Account health and lifetime spend.' },
    reports: { title: 'Reports', subtitle: 'Period comparisons for finance and ops.' },
  };

  return (
    <AppShell
      product="Northwind"
      kicker="Operations"
      nav={[
        { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'orders', label: 'Orders', icon: 'package', badge: ORDERS.filter((order) => order.status === 'Paid' || order.status === 'Packed').length },
        { id: 'customers', label: 'Customers', icon: 'users' },
        { id: 'reports', label: 'Reports', icon: 'chart-column' },
      ]}
      active={page}
      onNavigate={(id) => setPage(id as PageId)}
      title={titles[page].title}
      subtitle={titles[page].subtitle}
      query={query}
      onQuery={setQuery}
      searchPlaceholder="Search orders or customers"
      notifications={[
        { id: 'd1', title: 'Refund requested on #10479', text: 'Katherine Johnson asked for a review.', time: '18m', read: false },
        { id: 'd2', title: 'Partner payout is ready', text: 'Compiler Co settlement closes tonight.', time: '3h', read: false },
        { id: 'd3', title: 'Warehouse SLA recovered', text: 'Packed orders are back under 4 hours.', time: 'Yesterday', read: true },
      ]}
      actions={
        <>
          <Chip label="This week" selected={period === 'week'} onClick={() => setPeriod('week')} />
          <Chip label="This month" selected={period === 'month'} onClick={() => setPeriod('month')} />
          <Button variant="secondary">Export</Button>
        </>
      }
      userName="Mira Chen"
      userRole="Ops lead"
    >
      {page === 'overview' ? (
        <>
          <div className="tpl-kpis">
            <article className="tpl-kpi">
              <div className="tpl-kpi-head"><span className="tpl-muted">Revenue</span><StatusText state="success">+12.4%</StatusText></div>
              <strong>{money(sales)}</strong>
              <small>vs previous {period}</small>
            </article>
            <article className="tpl-kpi">
              <div className="tpl-kpi-head"><span className="tpl-muted">Open orders</span><StatusText state="info">Live</StatusText></div>
              <strong>{ORDERS.filter((order) => order.status === 'Paid' || order.status === 'Packed').length}</strong>
              <small>Paid or packed</small>
            </article>
            <article className="tpl-kpi">
              <div className="tpl-kpi-head"><span className="tpl-muted">Refunds</span><StatusText state="warning">Review</StatusText></div>
              <strong>{ORDERS.filter((order) => order.status === 'Refunded').length}</strong>
              <small>Needs a decision</small>
            </article>
            <article className="tpl-kpi">
              <div className="tpl-kpi-head"><span className="tpl-muted">Fulfilment</span><StatusText state="success">On track</StatusText></div>
              <strong>96%</strong>
              <small>Shipped within SLA</small>
            </article>
          </div>
          <div className="tpl-grid-2">
            <Paper className="tpl-panel">
              <strong>Revenue</strong>
              <AreaChart data={revenue} zoom={false} />
            </Paper>
            <Paper className="tpl-panel">
              <strong>Orders by day</strong>
              <BarChart data={revenue} zoom={false} />
            </Paper>
          </div>
          <div className="tpl-grid-2">
            <Paper className="tpl-panel">
              <strong>Channel mix</strong>
              <PieChart data={channels} />
            </Paper>
            <div className="tpl-panel">
              <strong>Needs attention</strong>
              <div className="tpl-activity">
                <div className="tpl-activity-item">
                  <strong>#10479 refund</strong>
                  <p>Katherine Johnson reported a damaged retail shipment. Review before 17:00.</p>
                </div>
                <div className="tpl-activity-item">
                  <strong>Compiler Co watch</strong>
                  <p>Partner volume is up 18%, but two invoices are waiting on purchase orders.</p>
                </div>
                <div className="tpl-activity-item">
                  <strong>Low stock: Laptop Stand</strong>
                  <p>The catalog is sold out. Replenishment arrives on 30 Dec.</p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {page === 'orders' ? (
        <div className="tpl-stack">
          <div className="tpl-toolbar">
            <SearchableSelect
              value={status}
              onChange={(value) => setStatus(value || 'all')}
              options={[
                { value: 'all', label: 'All statuses' },
                { value: 'Paid', label: 'Paid' },
                { value: 'Packed', label: 'Packed' },
                { value: 'Shipped', label: 'Shipped' },
                { value: 'Refunded', label: 'Refunded' },
              ]}
            />
            <span className="tpl-muted">{visibleOrders.length} orders</span>
          </div>
          <Table columns={columns} rows={visibleOrders} onRowClick={setSelected} emptyMessage="No orders match this view." />
        </div>
      ) : null}

      {page === 'customers' ? (
        <div className="tpl-grid-2">
          {CUSTOMERS.filter((customer) => !query || `${customer.name} ${customer.company}`.toLowerCase().includes(query.toLowerCase())).map((customer) => (
            <article key={customer.id} className="tpl-card">
              <div className="tpl-person">
                <Avatar name={customer.name} />
                <div>
                  <strong>{customer.name}</strong>
                  <div className="tpl-muted">{customer.company}</div>
                </div>
              </div>
              <div className="tpl-metrics" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginTop: '0.9rem' }}>
                <MetricHeader title="Spend" value={money(customer.spend)} />
                <MetricHeader title="Orders" value={String(customer.orders)} />
                <MetricHeader title="Health" value={customer.health} state={customer.health === 'Healthy' ? 'success' : customer.health === 'Watch' ? 'warning' : 'error'} />
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {page === 'reports' ? (
        <div className="tpl-stack">
          <div className="tpl-kpis">
            <article className="tpl-kpi"><span className="tpl-muted">Gross margin</span><strong>41%</strong><small>After fulfilment</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">Average order</span><strong>{money(1188)}</strong><small>Across all channels</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">Repeat rate</span><strong>37%</strong><small>Returning customers</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">NPS</span><strong>62</strong><small>Last 90 days</small></article>
          </div>
          <Paper className="tpl-panel">
            <strong>Revenue trend</strong>
            <AreaChart data={MONTH_REVENUE} zoom={false} />
          </Paper>
        </div>
      ) : null}

      <Drawer open={Boolean(selected)} title={selected ? `Order #${selected.id}` : 'Order'} onClose={() => setSelected(null)}>
        {selected ? (
          <div className="tpl-stack">
            <div className="tpl-person">
              <Avatar name={selected.customer} />
              <div>
                <strong>{selected.customer}</strong>
                <div className="tpl-muted">{selected.company}</div>
              </div>
            </div>
            <StatusText state={orderTone(selected.status)}>{selected.status}</StatusText>
            <div className="tpl-total"><span>Channel</span><span>{selected.channel}</span></div>
            <div className="tpl-total"><span>Placed</span><span>{selected.placedAt}</span></div>
            <div className="tpl-total"><span>Total</span><strong>{money(selected.total)}</strong></div>
            <Button variant="secondary" onClick={() => setSelected(null)}>Close</Button>
          </div>
        ) : null}
      </Drawer>
    </AppShell>
  );
}
