import { useMemo, useState } from 'react';
import {
  Badge,
  Banner,
  Button,
  Chip,
  CountBadge,
  Divider,
  EmptyState,
  Field,
  Icon,
  NumberField,
  RadioGroup,
  Rating,
  StatusText,
  TextBox,
  useToast,
} from '@tiag0ss/tsui';
import { AppShell } from '../shared/AppShell';
import { ProductArt } from '../shared/ProductArt';

type Category = 'Audio' | 'Desk' | 'Wearables';
type View = 'catalog' | 'product' | 'cart' | 'checkout' | 'confirmation' | 'orders';

type Product = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  compareAt?: number;
  stock: number;
  rating: number;
  reviews: number;
  blurb: string;
  description: string;
  specs: Array<[string, string]>;
  hue: number;
  kind: 'buds' | 'headphones' | 'mic' | 'lamp' | 'stand' | 'keyboard' | 'mat' | 'watch' | 'band';
  featured?: boolean;
};

type Order = {
  id: string;
  placedAt: string;
  total: number;
  status: 'Paid' | 'Packed' | 'Shipped';
  items: number;
};

const PRODUCTS: Product[] = [
  {
    id: 'buds', sku: 'NW-AU-110', name: 'Studio Buds', brand: 'Northwind', category: 'Audio', price: 79, compareAt: 99, stock: 18, rating: 4.6, reviews: 214, hue: 192, kind: 'buds', featured: true,
    blurb: 'Wireless earbuds with adaptive noise control.',
    description: 'A compact pair for commuting and focused work. Adaptive noise control, transparency mode, and a pocket charging case with 28 hours of playback.',
    specs: [['Battery', '8 hours, 28 with case'], ['Connectivity', 'Bluetooth 5.3'], ['Weight', '4.8 g each'], ['Warranty', '2 years']],
  },
  {
    id: 'cans', sku: 'NW-AU-240', name: 'Field Headphones', brand: 'Northwind', category: 'Audio', price: 189, stock: 7, rating: 4.8, reviews: 96, hue: 248, kind: 'headphones',
    blurb: 'Closed-back headphones tuned for long sessions.',
    description: 'Over-ear monitoring with replaceable pads, a detachable cable, and a travel case. Built for editing, mixing, and deep work.',
    specs: [['Driver', '40 mm dynamic'], ['Impedance', '32 ohm'], ['Cable', '1.4 m detachable'], ['Warranty', '2 years']],
  },
  {
    id: 'mic', sku: 'NW-AU-318', name: 'Desk Mic', brand: 'Northwind', category: 'Audio', price: 129, stock: 11, rating: 4.5, reviews: 73, hue: 210, kind: 'mic',
    blurb: 'USB microphone with a cardioid capsule.',
    description: 'A desktop microphone for calls, narration, and streaming. Includes a desk stand, mute control, and a headphone jack for zero-latency monitoring.',
    specs: [['Pattern', 'Cardioid'], ['Interface', 'USB-C'], ['Sample rate', '48 kHz'], ['Warranty', '2 years']],
  },
  {
    id: 'lamp', sku: 'NW-DK-102', name: 'Task Lamp', brand: 'Northwind', category: 'Desk', price: 64, stock: 22, rating: 4.4, reviews: 158, hue: 36, kind: 'lamp', featured: true,
    blurb: 'Adjustable lamp with a warm reading mode.',
    description: 'A compact task lamp with three colour temperatures, dimming, and a weighted base that stays put on a crowded desk.',
    specs: [['Output', '520 lm'], ['Modes', 'Warm, neutral, cool'], ['Power', 'USB-C'], ['Warranty', '3 years']],
  },
  {
    id: 'stand', sku: 'NW-DK-140', name: 'Laptop Stand', brand: 'Northwind', category: 'Desk', price: 48, stock: 0, rating: 4.2, reviews: 61, hue: 164, kind: 'stand',
    blurb: 'Aluminium stand that lifts a laptop to eye level.',
    description: 'A fixed aluminium riser with cable routing and a silicone rest. Currently sold out while the next batch is in transit.',
    specs: [['Material', 'Anodised aluminium'], ['Load', '8 kg'], ['Angle', '18 degrees'], ['Warranty', '5 years']],
  },
  {
    id: 'keys', sku: 'NW-DK-205', name: 'Quiet Keyboard', brand: 'Northwind', category: 'Desk', price: 119, compareAt: 139, stock: 14, rating: 4.7, reviews: 188, hue: 28, kind: 'keyboard',
    blurb: 'Low-profile keyboard with a soft key feel.',
    description: 'A compact wireless keyboard with quiet switches, multi-device pairing, and a rechargeable battery rated for six weeks of daily use.',
    specs: [['Layout', '75%'], ['Connection', 'Bluetooth and USB'], ['Battery', '6 weeks'], ['Warranty', '2 years']],
  },
  {
    id: 'mat', sku: 'NW-DK-088', name: 'Felt Desk Mat', brand: 'Northwind', category: 'Desk', price: 32, stock: 40, rating: 4.3, reviews: 49, hue: 18, kind: 'mat',
    blurb: 'Wool-felt mat that calms a busy workspace.',
    description: 'A dense felt surface for keyboard and mouse, with a natural rubber base and stitched edges.',
    specs: [['Size', '80 × 30 cm'], ['Material', 'Wool felt'], ['Base', 'Natural rubber'], ['Warranty', '1 year']],
  },
  {
    id: 'watch', sku: 'NW-WR-410', name: 'Day Watch', brand: 'Northwind', category: 'Wearables', price: 229, stock: 9, rating: 4.5, reviews: 121, hue: 8, kind: 'watch', featured: true,
    blurb: 'Everyday watch with activity and notification glance.',
    description: 'A lightweight watch with all-day battery, silent alarms, and glanceable notifications. Water resistant for daily wear.',
    specs: [['Battery', '7 days'], ['Display', 'AMOLED'], ['Rating', '5 ATM'], ['Warranty', '2 years']],
  },
  {
    id: 'band', sku: 'NW-WR-220', name: 'Pulse Band', brand: 'Northwind', category: 'Wearables', price: 89, stock: 16, rating: 4.1, reviews: 84, hue: 330, kind: 'band',
    blurb: 'Slim tracker for sleep and daily movement.',
    description: 'A discreet band with sleep staging, heart-rate trends, and a week of battery life. Pairs with the Northwind companion app.',
    specs: [['Battery', '7 days'], ['Sensors', 'HR and SpO2'], ['Strap', 'Fluoroelastomer'], ['Warranty', '1 year']],
  },
];

const PAST_ORDERS: Order[] = [
  { id: 'NW-10482', placedAt: '12 Dec 2026', total: 208, status: 'Shipped', items: 2 },
  { id: 'NW-10411', placedAt: '28 Nov 2026', total: 64, status: 'Shipped', items: 1 },
];

function money(value: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'USD' }).format(value);
}

export function ShopApp() {
  const { showToast } = useToast();
  const [view, setView] = useState<View>('catalog');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | Category>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedId, setSelectedId] = useState(PRODUCTS[0]!.id);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState(PAST_ORDERS);
  const [name, setName] = useState('Ada Lovelace');
  const [email, setEmail] = useState('ada@example.com');
  const [address, setAddress] = useState('12 Analytical Engine Way');
  const [city, setCity] = useState('London');
  const [delivery, setDelivery] = useState('standard');
  const [placedId, setPlacedId] = useState('');

  const selected = PRODUCTS.find((product) => product.id === selectedId) ?? PRODUCTS[0]!;
  const products = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const next = PRODUCTS.filter((product) => {
      const matchesQuery = !needle || `${product.name} ${product.brand} ${product.blurb} ${product.sku}`.toLowerCase().includes(needle);
      const matchesCategory = category === 'all' || product.category === category;
      const matchesStock = !inStockOnly || product.stock > 0;
      return matchesQuery && matchesCategory && matchesStock;
    });
    return next.sort((left, right) => {
      if (sort === 'price-asc') return left.price - right.price;
      if (sort === 'price-desc') return right.price - left.price;
      if (sort === 'rating') return right.rating - left.rating;
      return Number(Boolean(right.featured)) - Number(Boolean(left.featured));
    });
  }, [query, category, inStockOnly, sort]);

  const lines = PRODUCTS.filter((product) => (cart[product.id] ?? 0) > 0).map((product) => ({ ...product, qty: cart[product.id] ?? 0 }));
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const shipping = delivery === 'express' ? 14 : subtotal >= 120 ? 0 : 8;
  const tax = Math.round(subtotal * 0.2 * 100) / 100;
  const total = subtotal + tax + (lines.length ? shipping : 0);

  const setQty = (id: string, qty: number) => {
    setCart((current) => {
      const next = { ...current };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  const addToCart = (product: Product, qty = 1) => {
    if (product.stock <= 0) return;
    setCart((current) => ({ ...current, [product.id]: Math.min(product.stock, (current[product.id] ?? 0) + qty) }));
    showToast({ message: `${product.name} added to the bag`, tone: 'success' });
  };

  const navId: 'catalog' | 'cart' | 'orders' = view === 'cart' ? 'cart' : view === 'orders' || view === 'confirmation' ? 'orders' : 'catalog';
  const titles: Record<'catalog' | 'cart' | 'checkout' | 'orders', { title: string; subtitle: string }> = {
    catalog: { title: 'Catalog', subtitle: 'Studio equipment for focused work.' },
    cart: { title: 'Bag', subtitle: `${itemCount} items ready for checkout.` },
    checkout: { title: 'Checkout', subtitle: 'Confirm delivery and payment details.' },
    orders: { title: 'Orders', subtitle: 'Recent purchases and fulfilment status.' },
  };
  const heading = view === 'checkout' ? titles.checkout : titles[navId];

  return (
    <AppShell
      product="Northwind"
      kicker="Supply store"
      nav={[
        { id: 'catalog', label: 'Catalog', icon: 'store' },
        { id: 'cart', label: 'Bag', icon: 'shopping-bag', badge: itemCount || undefined },
        { id: 'orders', label: 'Orders', icon: 'receipt', badge: orders.length },
      ]}
      active={navId}
      onNavigate={(id) => setView(id as View)}
      title={view === 'product' ? selected.name : heading.title}
      subtitle={view === 'product' ? selected.sku : heading.subtitle}
      query={query}
      onQuery={(value) => {
        setQuery(value);
        setView('catalog');
      }}
      searchPlaceholder="Search products, SKUs, or collections"
      notifications={[
        { id: 'n1', title: 'Studio Buds are back in the featured edit', text: 'The holiday price ends on Friday.', time: '2h', read: false },
        { id: 'n2', title: 'Order NW-10482 left the warehouse', text: 'Tracking is available in Orders.', time: 'Yesterday', read: true },
      ]}
      actions={
        <CountBadge count={itemCount}>
          <Button variant="secondary" onClick={() => setView('cart')}>
            <Icon name="shopping-bag" size={16} /> Bag
          </Button>
        </CountBadge>
      }
      userName="Ada Lovelace"
      userRole="Customer"
    >
      {view === 'catalog' ? (
        <>
          <section className="tpl-hero">
            <div>
              <span className="tpl-kicker">Winter edit</span>
              <h1>Quiet tools for deep work.</h1>
              <p>Audio, lighting, and desk pieces selected for long sessions. Free standard delivery on orders over $120.</p>
              <div className="tpl-hero-actions">
                <Button onClick={() => { setSelectedId('buds'); setView('product'); }}>Shop Studio Buds</Button>
                <Button variant="secondary" onClick={() => setCategory('Desk')}>Browse desk</Button>
              </div>
            </div>
            <ProductArt hue={192} kind="buds" label="Studio Buds" />
          </section>
          <div className="tpl-shop-layout">
            <aside className="tpl-panel">
              <div className="tpl-filter-block">
                <strong>Collection</strong>
                {(['all', 'Audio', 'Desk', 'Wearables'] as const).map((item) => (
                  <Chip key={item} label={item === 'all' ? 'All products' : item} selected={category === item} onClick={() => setCategory(item)} />
                ))}
              </div>
              <Divider />
              <div className="tpl-filter-block">
                <strong>Availability</strong>
                <Chip label="In stock only" selected={inStockOnly} onClick={() => setInStockOnly((value) => !value)} />
              </div>
              <Divider />
              <div className="tpl-filter-block">
                <strong>Sort</strong>
                <Chip label="Featured" selected={sort === 'featured'} onClick={() => setSort('featured')} />
                <Chip label="Price: low to high" selected={sort === 'price-asc'} onClick={() => setSort('price-asc')} />
                <Chip label="Price: high to low" selected={sort === 'price-desc'} onClick={() => setSort('price-desc')} />
                <Chip label="Top rated" selected={sort === 'rating'} onClick={() => setSort('rating')} />
              </div>
            </aside>
            <div className="tpl-stack">
              <div className="tpl-spread">
                <span className="tpl-muted">{products.length} products</span>
              </div>
              {products.length === 0 ? (
                <EmptyState title="No products" message="Nothing matches these filters." primaryAction={{ label: 'Clear filters', onClick: () => { setQuery(''); setCategory('all'); setInStockOnly(false); } }} />
              ) : (
                <div className="tpl-product-grid">
                  {products.map((product) => (
                    <article key={product.id} className="tpl-product-card" onClick={() => { setSelectedId(product.id); setView('product'); }}>
                      <ProductArt hue={product.hue} kind={product.kind} label={product.category} />
                      <div className="tpl-product-meta">
                        <span className="tpl-muted">{product.brand}</span>
                        {product.featured ? <Badge>Featured</Badge> : null}
                      </div>
                      <strong>{product.name}</strong>
                      <span className="tpl-muted">{product.blurb}</span>
                      <Rating value={Math.round(product.rating)} readOnly label={`${product.name} rating`} />
                      <div className="tpl-price-row">
                        <span className="tpl-price">
                          {money(product.price)}
                          {product.compareAt ? <s>{money(product.compareAt)}</s> : null}
                        </span>
                        <StatusText state={product.stock > 0 ? 'success' : 'warning'}>{product.stock > 0 ? 'In stock' : 'Sold out'}</StatusText>
                      </div>
                      <Button
                        disabled={product.stock <= 0}
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        Add to bag
                      </Button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      ) : null}

      {view === 'product' ? (
        <div className="tpl-detail">
          <ProductArt hue={selected.hue} kind={selected.kind} label={selected.category} />
          <div className="tpl-stack">
            <Button variant="ghost" onClick={() => setView('catalog')}>Back to catalog</Button>
            <span className="tpl-kicker">{selected.brand} · {selected.sku}</span>
            <h1>{selected.name}</h1>
            <div className="tpl-row">
              <Rating value={Math.round(selected.rating)} readOnly />
              <span className="tpl-muted">{selected.rating.toFixed(1)} · {selected.reviews} reviews</span>
            </div>
            <p>{selected.description}</p>
            <div className="tpl-price-row">
              <span className="tpl-price">
                {money(selected.price)}
                {selected.compareAt ? <s>{money(selected.compareAt)}</s> : null}
              </span>
              <StatusText state={selected.stock > 0 ? 'success' : 'warning'}>
                {selected.stock > 0 ? `${selected.stock} available` : 'Sold out'}
              </StatusText>
            </div>
            <div className="tpl-row">
              <Button disabled={selected.stock <= 0} onClick={() => addToCart(selected)}>Add to bag</Button>
              <Button variant="secondary" disabled={selected.stock <= 0} onClick={() => { addToCart(selected); setView('checkout'); }}>Buy now</Button>
            </div>
            <dl className="tpl-spec">
              {selected.specs.map(([label, value]) => (
                <div key={label} style={{ display: 'contents' }}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : null}

      {view === 'cart' ? (
        lines.length === 0 ? (
          <EmptyState title="Your bag is empty" message="Add a product from the catalog to start an order." primaryAction={{ label: 'Continue shopping', onClick: () => setView('catalog') }} />
        ) : (
          <div className="tpl-checkout">
            <div className="tpl-panel">
              {lines.map((line) => (
                <div key={line.id} className="tpl-cart-line">
                  <div>
                    <strong>{line.name}</strong>
                    <div className="tpl-muted">{line.sku} · {money(line.price)}</div>
                  </div>
                  <NumberField value={line.qty} min={0} max={line.stock} onChange={(qty) => setQty(line.id, qty)} />
                  <strong>{money(line.price * line.qty)}</strong>
                </div>
              ))}
            </div>
            <aside className="tpl-panel">
              <strong>Order summary</strong>
              <div className="tpl-total"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="tpl-total"><span>VAT 20%</span><span>{money(tax)}</span></div>
              <div className="tpl-total"><span>Delivery</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
              <div className="tpl-total"><strong>Total</strong><strong>{money(total)}</strong></div>
              <Button onClick={() => setView('checkout')}>Checkout</Button>
            </aside>
          </div>
        )
      ) : null}

      {view === 'checkout' ? (
        <div className="tpl-checkout">
          <div className="tpl-panel">
            <strong>Delivery details</strong>
            <Field label="Full name" htmlFor="shop-name"><TextBox id="shop-name" value={name} onChange={(event) => setName(event.target.value)} /></Field>
            <Field label="Email" htmlFor="shop-email"><TextBox id="shop-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></Field>
            <Field label="Address" htmlFor="shop-address"><TextBox id="shop-address" value={address} onChange={(event) => setAddress(event.target.value)} /></Field>
            <Field label="City" htmlFor="shop-city"><TextBox id="shop-city" value={city} onChange={(event) => setCity(event.target.value)} /></Field>
            <RadioGroup
              name="shop-delivery"
              value={delivery}
              onChange={setDelivery}
              options={[
                { value: 'standard', label: 'Standard · 3 to 5 days, free over $120' },
                { value: 'express', label: 'Express · next working day, $14' },
              ]}
            />
            <Banner>Payment is captured when the order is placed. This template uses sample checkout data.</Banner>
          </div>
          <aside className="tpl-panel">
            <strong>Review</strong>
            {lines.map((line) => (
              <div key={line.id} className="tpl-total"><span>{line.qty} × {line.name}</span><span>{money(line.price * line.qty)}</span></div>
            ))}
            <div className="tpl-total"><span>VAT</span><span>{money(tax)}</span></div>
            <div className="tpl-total"><span>Delivery</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
            <div className="tpl-total"><strong>Total</strong><strong>{money(total)}</strong></div>
            <Button
              disabled={!name.trim() || !email.includes('@') || !address.trim() || lines.length === 0}
              onClick={() => {
                const id = `NW-${10490 + orders.length}`;
                setOrders((current) => [{ id, placedAt: 'Today', total, status: 'Paid', items: itemCount }, ...current]);
                setPlacedId(id);
                setCart({});
                setView('confirmation');
                showToast({ message: 'Order placed', tone: 'success' });
              }}
            >
              Place order
            </Button>
          </aside>
        </div>
      ) : null}

      {view === 'confirmation' ? (
        <div className="tpl-panel">
          <Banner tone="success">Order {placedId} is confirmed. A receipt was sent to {email}.</Banner>
          <p>We will pack the order today and send tracking as soon as it leaves the warehouse.</p>
          <div className="tpl-row">
            <Button onClick={() => setView('orders')}>View orders</Button>
            <Button variant="secondary" onClick={() => setView('catalog')}>Continue shopping</Button>
          </div>
        </div>
      ) : null}

      {view === 'orders' ? (
        <div className="tpl-panel">
          {orders.map((order) => (
            <div key={order.id} className="tpl-cart-line">
              <div>
                <strong>{order.id}</strong>
                <div className="tpl-muted">{order.placedAt} · {order.items} items</div>
              </div>
              <StatusText state={order.status === 'Shipped' ? 'success' : 'info'}>{order.status}</StatusText>
              <strong>{money(order.total)}</strong>
            </div>
          ))}
        </div>
      ) : null}
    </AppShell>
  );
}
