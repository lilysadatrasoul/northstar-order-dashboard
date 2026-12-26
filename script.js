// ==================== Orders Data ====================

const orders = [
  {
    id: 'NS-2048',
    name: 'Olivia Rhye',
    email: 'olivia.rhye@email.com',
    initials: 'OR',
    date: 'Oct 26, 2026',
    iso: '2026-10-26',
    total: 248.00,
    payment: 'Paid',
    status: 'Processing',
    address: '18 Willow Street, Brooklyn, NY 11201',
    method: 'Visa ending in 4242',
    items: [
      ['Linen lounge chair', 'Sand · Qty 1', 189, '🪑'],
      ['Ceramic table lamp', 'Ivory · Qty 1', 59, '💡']
    ],
    shipping: 0,
    tax: 18.20
  },
  {
    id: 'NS-2047',
    name: 'Phoenix Baker',
    email: 'phoenix.baker@email.com',
    initials: 'PB',
    date: 'Oct 26, 2026',
    iso: '2026-10-26',
    total: 96.50,
    payment: 'Paid',
    status: 'Pending',
    address: '42 Mercer Street, New York, NY 10013',
    method: 'Mastercard ending in 8210',
    items: [
      ['Woven cushion set', 'Terracotta · Qty 1', 72.50, '🛋️'],
      ['Linen napkins', 'Set of 4 · Qty 1', 24, '🧺']
    ],
    shipping: 0,
    tax: 7.10
  },
  {
    id: 'NS-2046',
    name: 'Lana Steiner',
    email: 'lana.steiner@email.com',
    initials: 'LS',
    date: 'Oct 25, 2026',
    iso: '2026-10-25',
    total: 312,
    payment: 'Paid',
    status: 'Shipped',
    address: '7 Orchard Road, Jersey City, NJ 07302',
    method: 'Visa ending in 1198',
    items: [
      ['Oak side table', 'Natural · Qty 1', 280, '🪵']
    ],
    shipping: 12,
    tax: 20
  },
  {
    id: 'NS-2045',
    name: 'Demi Wilkinson',
    email: 'demi.w@email.com',
    initials: 'DW',
    date: 'Oct 25, 2026',
    iso: '2026-10-25',
    total: 64,
    payment: 'Paid',
    status: 'Delivered',
    address: '91 Greenpoint Ave, Brooklyn, NY 11222',
    method: 'PayPal',
    items: [
      ['Stoneware mug set', 'Cloud · Qty 2', 52, '☕']
    ],
    shipping: 0,
    tax: 4.20
  },
  {
    id: 'NS-2044',
    name: 'Candice Wu',
    email: 'candice.wu@email.com',
    initials: 'CW',
    date: 'Oct 24, 2026',
    iso: '2026-10-24',
    total: 425,
    payment: 'Paid',
    status: 'Processing',
    address: '120 Park Avenue, New York, NY 10017',
    method: 'Amex ending in 0005',
    items: [
      ['Arc floor lamp', 'Black · Qty 1', 385, '💡']
    ],
    shipping: 0,
    tax: 28
  },
  {
    id: 'NS-2043',
    name: 'Natali Craig',
    email: 'natali.c@email.com',
    initials: 'NC',
    date: 'Oct 23, 2026',
    iso: '2026-10-23',
    total: 138,
    payment: 'Pending',
    status: 'Pending',
    address: '16 Bedford Ave, Brooklyn, NY 11211',
    method: 'Awaiting payment',
    items: [
      ['Wool throw blanket', 'Oatmeal · Qty 1', 125, '🧶']
    ],
    shipping: 0,
    tax: 13
  },
  {
    id: 'NS-2042',
    name: 'Drew Cano',
    email: 'drew.cano@email.com',
    initials: 'DC',
    date: 'Oct 22, 2026',
    iso: '2026-10-22',
    total: 189,
    payment: 'Paid',
    status: 'Cancelled',
    address: '23 Hudson Street, Hoboken, NJ 07030',
    method: 'Visa ending in 6612',
    items: [
      ['Pendant light', 'Brass · Qty 1', 165, '💡']
    ],
    shipping: 0,
    tax: 12
  },
  {
    id: 'NS-2041',
    name: 'Orlando Diggs',
    email: 'orlando.d@email.com',
    initials: 'OD',
    date: 'Oct 21, 2026',
    iso: '2026-10-21',
    total: 74,
    payment: 'Paid',
    status: 'Delivered',
    address: '5 Franklin Street, New York, NY 10013',
    method: 'Apple Pay',
    items: [
      ['Glass vase', 'Smoke · Qty 1', 68, '🏺']
    ],
    shipping: 0,
    tax: 6
  },
  {
    id: 'NS-2040',
    name: 'Andi Lane',
    email: 'andi.lane@email.com',
    initials: 'AL',
    date: 'Oct 20, 2026',
    iso: '2026-10-20',
    total: 215,
    payment: 'Paid',
    status: 'Shipped',
    address: '84 Wythe Ave, Brooklyn, NY 11249',
    method: 'Visa ending in 9012',
    items: [
      ['Modular shelf', 'Walnut · Qty 1', 195, '🪵']
    ],
    shipping: 0,
    tax: 20
  },
  {
    id: 'NS-2039',
    name: 'Kate Morrison',
    email: 'kate.m@email.com',
    initials: 'KM',
    date: 'Oct 18, 2026',
    iso: '2026-10-18',
    total: 52,
    payment: 'Paid',
    status: 'Refunded',
    address: '9 Dean Street, Brooklyn, NY 11201',
    method: 'Mastercard ending in 5510',
    items: [
      ['Linen tea towel', 'Natural · Qty 2', 44, '🧺']
    ],
    shipping: 0,
    tax: 8
  },
  {
    id: 'NS-2038',
    name: 'Sophie Moore',
    email: 'sophie.moore@email.com',
    initials: 'SM',
    date: 'Oct 17, 2026',
    iso: '2026-10-17',
    total: 156,
    payment: 'Paid',
    status: 'Processing',
    address: '33 Lafayette Street, New York, NY 10012',
    method: 'Visa ending in 2201',
    items: [
      ['Ribbed glass set', 'Clear · Qty 2', 138, '🥛']
    ],
    shipping: 0,
    tax: 18
  },
  {
    id: 'NS-2037',
    name: 'Alex Smith',
    email: 'alex.s@email.com',
    initials: 'AS',
    date: 'Oct 15, 2026',
    iso: '2026-10-15',
    total: 89,
    payment: 'Paid',
    status: 'Delivered',
    address: '11 Kent Street, Brooklyn, NY 11222',
    method: 'PayPal',
    items: [
      ['Cotton bath mat', 'Stone · Qty 1', 79, '🧼']
    ],
    shipping: 0,
    tax: 10
  },
  {
    id: 'NS-2036',
    name: 'Morgan Chen',
    email: 'morgan.c@email.com',
    initials: 'MC',
    date: 'Oct 12, 2026',
    iso: '2026-10-12',
    total: 274,
    payment: 'Paid',
    status: 'Shipped',
    address: '2 West Street, New York, NY 10004',
    method: 'Visa ending in 3200',
    items: [
      ['Dining chair', 'Oak · Qty 1', 250, '🪑']
    ],
    shipping: 0,
    tax: 24
  },
  {
    id: 'NS-2035',
    name: 'Jamie Taylor',
    email: 'jamie.t@email.com',
    initials: 'JT',
    date: 'Oct 10, 2026',
    iso: '2026-10-10',
    total: 119,
    payment: 'Paid',
    status: 'Pending',
    address: '77 Berry Street, Brooklyn, NY 11211',
    method: 'Awaiting payment',
    items: [
      ['Wall mirror', 'Round · Qty 1', 109, '🪞']
    ],
    shipping: 0,
    tax: 10
  },
  {
    id: 'NS-2034',
    name: 'Taylor Kim',
    email: 'taylor.k@email.com',
    initials: 'TK',
    date: 'Oct 08, 2026',
    iso: '2026-10-08',
    total: 198,
    payment: 'Paid',
    status: 'Delivered',
    address: '15 Main Street, Queens, NY 11101',
    method: 'Apple Pay',
    items: [
      ['Bedside cabinet', 'White · Qty 1', 180, '🗄️']
    ],
    shipping: 0,
    tax: 18
  },
  {
    id: 'NS-2033',
    name: 'Riley Jones',
    email: 'riley.j@email.com',
    initials: 'RJ',
    date: 'Oct 04, 2026',
    iso: '2026-10-04',
    total: 39,
    payment: 'Paid',
    status: 'Cancelled',
    address: '60 Kent Ave, Brooklyn, NY 11249',
    method: 'Visa ending in 4491',
    items: [
      ['Cotton pillowcase', 'White · Qty 2', 35, '🛏️']
    ],
    shipping: 0,
    tax: 4
  },
  {
    id: 'NS-2032',
    name: 'Cameron Lee',
    email: 'cameron.l@email.com',
    initials: 'CL',
    date: 'Sep 29, 2026',
    iso: '2026-09-29',
    total: 340,
    payment: 'Paid',
    status: 'Shipped',
    address: '19 Jay Street, Brooklyn, NY 11201',
    method: 'Mastercard ending in 0311',
    items: [
      ['Pendant light', 'Brass · Qty 2', 310, '💡']
    ],
    shipping: 0,
    tax: 30
  },
  {
    id: 'NS-2031',
    name: 'Harper Wilson',
    email: 'harper.w@email.com',
    initials: 'HW',
    date: 'Sep 24, 2026',
    iso: '2026-09-24',
    total: 82,
    payment: 'Paid',
    status: 'Delivered',
    address: '40 Crosby Street, New York, NY 10013',
    method: 'Visa ending in 2234',
    items: [
      ['Ceramic bowl', 'Cream · Qty 1', 74, '🥣']
    ],
    shipping: 0,
    tax: 8
  },
  {
    id: 'NS-2030',
    name: 'Elliot Green',
    email: 'elliot.g@email.com',
    initials: 'EG',
    date: 'Sep 18, 2026',
    iso: '2026-09-18',
    total: 520,
    payment: 'Paid',
    status: 'Processing',
    address: '6 North 6th Street, Brooklyn, NY 11249',
    method: 'Amex ending in 1180',
    items: [
      ['Sofa side table', 'Walnut · Qty 2', 480, '🪵']
    ],
    shipping: 0,
    tax: 40
  },
  {
    id: 'NS-2029',
    name: 'Robin Patel',
    email: 'robin.p@email.com',
    initials: 'RP',
    date: 'Sep 11, 2026',
    iso: '2026-09-11',
    total: 145,
    payment: 'Paid',
    status: 'Delivered',
    address: '22 Prince Street, New York, NY 10012',
    method: 'PayPal',
    items: [
      ['Linen duvet cover', 'Sage · Qty 1', 132, '🛏️']
    ],
    shipping: 0,
    tax: 13
  },
  {
    id: 'NS-2028',
    name: 'Avery Brooks',
    email: 'avery.b@email.com',
    initials: 'AB',
    date: 'Sep 05, 2026',
    iso: '2026-09-05',
    total: 68,
    payment: 'Paid',
    status: 'Refunded',
    address: '8 Wyckoff Ave, Brooklyn, NY 11237',
    method: 'Visa ending in 7731',
    items: [
      ['Taper candle set', 'Ivory · Qty 1', 60, '🕯️']
    ],
    shipping: 0,
    tax: 8
  },
  {
    id: 'NS-2027',
    name: 'Jordan Davis',
    email: 'jordan.d@email.com',
    initials: 'JD',
    date: 'Aug 29, 2026',
    iso: '2026-08-29',
    total: 229,
    payment: 'Paid',
    status: 'Shipped',
    address: '31 Bond Street, New York, NY 10012',
    method: 'Visa ending in 8733',
    items: [
      ['Accent chair', 'Moss · Qty 1', 209, '🪑']
    ],
    shipping: 0,
    tax: 20
  },
  {
    id: 'NS-2026',
    name: 'Skyler Adams',
    email: 'skyler.a@email.com',
    initials: 'SA',
    date: 'Aug 20, 2026',
    iso: '2026-08-20',
    total: 110,
    payment: 'Paid',
    status: 'Delivered',
    address: '14 Berry Street, Brooklyn, NY 11249',
    method: 'Apple Pay',
    items: [
      ['Table runner', 'Natural · Qty 1', 100, '🧵']
    ],
    shipping: 0,
    tax: 10
  },
  {
    id: 'NS-2025',
    name: 'Emerson Hall',
    email: 'emerson.h@email.com',
    initials: 'EH',
    date: 'Aug 12, 2026',
    iso: '2026-08-12',
    total: 175,
    payment: 'Paid',
    status: 'Pending',
    address: '5 East 4th Street, New York, NY 10003',
    method: 'Awaiting payment',
    items: [
      ['Floor cushion', 'Rust · Qty 1', 160, '🛋️']
    ],
    shipping: 0,
    tax: 15
  }
];

// ==================== Application State ====================

let filtered = [...orders];
let page = 1;
let pageSize = 8;
let selected = null;

// ==================== Helper Functions ====================

const money = n => '$' + n.toFixed(2);

const statusClass = s => s.toLowerCase();

// ==================== Render Orders ====================

function render() {

  const start = (page - 1) * pageSize;

  const visible = filtered.slice(start, start + pageSize);

  document.getElementById('orderRows').innerHTML = visible.map(o => `
    <tr onclick="openOrder('${o.id}')">

      <td onclick="event.stopPropagation()">
        <input type="checkbox"
               class="rowCheck"
               aria-label="Select ${o.id}">
      </td>

      <td class="order-id">${o.id}</td>

      <td>
        <div class="customer">
          <div class="avatar">${o.initials}</div>

          <div>
            <b>${o.name}</b>
            <small>${o.email}</small>
          </div>
        </div>
      </td>

      <td>${o.date}</td>

      <td class="amount">${money(o.total)}</td>

      <td>${o.payment}</td>

      <td>
        <span class="status ${statusClass(o.status)}">
          ${o.status}
        </span>
      </td>

      <td>
        <button class="more" aria-label="View order">
          ···
        </button>
      </td>

    </tr>
  `).join('');

  // Empty state

  document.getElementById('empty').hidden =
    filtered.length !== 0;

  // Pagination information

  document.getElementById('pageInfo').textContent =
    filtered.length
      ? `Showing ${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length} orders`
      : 'No orders found';

  // Generate pagination buttons

  const totalPages = Math.ceil(filtered.length / pageSize);

  document.getElementById('pages').innerHTML =
    Array.from({ length: totalPages }, (_, i) => `
      <button
        class="${page === i + 1 ? 'active' : ''}"
        onclick="goPage(${i + 1})">
        ${i + 1}
      </button>
    `).join('');

  // Update result count

  document.getElementById('resultLabel').textContent =
    `${filtered.length} order${filtered.length === 1 ? '' : 's'} found`;

  // Update pending orders count

  document.getElementById('sideCount').textContent =
    orders.filter(o =>
      ['Pending', 'Processing'].includes(o.status)
    ).length;

  document.getElementById('statPending').textContent =
    document.getElementById('sideCount').textContent;
}

// ==================== Search and Filters ====================

function applyFilters() {

  const q = document.getElementById('search')
    .value.toLowerCase().trim();

  const st = document.getElementById('statusFilter').value;

  const days = Number(
    document.getElementById('dateFilter').value
  );

  filtered = orders.filter(o =>

    (
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.name.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q)
    )

    &&

    (!st || o.status === st)

    &&

    (
      !days ||
      ((new Date('2026-10-26') - new Date(o.iso)) / 86400000) <= days
    )

  );

  page = 1;

  render();
}

// ==================== Reset Filters ====================

function clearFilters() {

  document.getElementById('search').value = '';

  document.getElementById('statusFilter').value = '';

  document.getElementById('dateFilter').value = '';

  applyFilters();
}

// ==================== Pagination ====================

function goPage(p) {

  page = p;

  render();
}

// ==================== Select Orders ====================

function toggleAll(el) {

  document.querySelectorAll('.rowCheck').forEach(c => {
    c.checked = el.checked;
  });
}

// ==================== Open Order Details ====================

function openOrder(id) {

  selected = orders.find(o => o.id === id);

  if (!selected) return;

  document.getElementById('drawerId').textContent =
    selected.id;

  document.getElementById('drawerBody').innerHTML = `

    <div class="detail-person">
      <div class="avatar">${selected.initials}</div>

      <div>
        <b>${selected.name}</b>
        <small>${selected.email}</small>
      </div>
    </div>

    <h3 class="section-title">Order information</h3>

    <div class="detail-grid">

      <div class="detail-field">
        <small>Order date</small>
        <b>${selected.date}</b>
      </div>

      <div class="detail-field">
        <small>Order status</small>
        <b>
          <span class="status ${statusClass(selected.status)}">
            ${selected.status}
          </span>
        </b>
      </div>

      <div class="detail-field">
        <small>Payment method</small>
        <b>${selected.method}</b>
      </div>

      <div class="detail-field">
        <small>Payment status</small>
        <b>${selected.payment}</b>
      </div>

    </div>

    <h3 class="section-title">Items ordered</h3>

    <table class="items">

      ${selected.items.map(i => `

        <tr>
          <td>
            <div class="item-name">

              <div class="product-thumb">
                ${i[3]}
              </div>

              <div>
                <b>${i[0]}</b>

                <small style="
                  display:block;
                  color:#97a2af;
                  margin-top:4px;
                  font-size:9px">
                  ${i[1]}
                </small>
              </div>

            </div>
          </td>

          <td>${money(i[2])}</td>
        </tr>

      `).join('')}

    </table>

    <div class="totals">

      <div class="total-row">
        <span>Subtotal</span>
        <b>
          ${money(selected.items.reduce((a, i) => a + i[2], 0))}
        </b>
      </div>

      <div class="total-row">
        <span>Shipping</span>
        <b>${selected.shipping ? money(selected.shipping) : 'Free'}</b>
      </div>

      <div class="total-row">
        <span>Tax</span>
        <b>${money(selected.tax)}</b>
      </div>

      <div class="total-row final">
        <span>Total paid</span>
        <b>${money(selected.total)}</b>
      </div>

    </div>

    <h3 class="section-title">Shipping address</h3>

    <div class="detail-field">
      <b>${selected.name}</b>
      <small style="display:block;margin-top:6px">
        ${selected.address}
      </small>
    </div>

    <h3 class="section-title">Order activity</h3>

    <div class="timeline">

      <div class="event">
        <b>Order ${selected.status.toLowerCase()}</b>
        <small>${selected.date} · 10:42 AM</small>
      </div>

      <div class="event">
        <b>Payment ${selected.payment.toLowerCase()}</b>
        <small>${selected.date} · 10:40 AM</small>
      </div>

      <div class="event">
        <b>Order placed</b>
        <small>${selected.date} · 10:38 AM</small>
      </div>

    </div>
  `;

  // Update action button text

  document.getElementById('statusAction').textContent =

    selected.status === 'Pending'
      ? 'Start processing →'

      : selected.status === 'Processing'
      ? 'Mark as shipped →'

      : selected.status === 'Shipped'
      ? 'Mark as delivered →'

      : 'Update status';

  // Display drawer

  document.getElementById('overlay').classList.add('open');

  document.getElementById('drawer').classList.add('open');

  document.body.style.overflow = 'hidden';
}

// ==================== Close Drawer ====================

function closeDrawer() {

  document.getElementById('overlay').classList.remove('open');

  document.getElementById('drawer').classList.remove('open');

  document.body.style.overflow = '';

  selected = null;
}

// ==================== Update Order Status ====================

function advanceStatus() {

  if (!selected) return;

  const next = {
    Pending: 'Processing',
    Processing: 'Shipped',
    Shipped: 'Delivered'
  };

  if (!next[selected.status]) {

    toast('No further fulfilment action for this order.');

    return;
  }

  selected.status = next[selected.status];

  const id = selected.id;

  openOrder(id);

  render();

  toast(`${id} updated to ${selected.status}.`);
}

// ==================== Export CSV ====================

function exportCSV() {

  const header = [
    'Order ID',
    'Customer',
    'Date',
    'Total',
    'Payment',
    'Status'
  ];

  const lines = [

    header,

    ...filtered.map(o => [
      o.id,
      o.name,
      o.date,
      o.total,
      o.payment,
      o.status
    ])

  ].map(r =>

    r.map(v =>
      '"' + String(v).replaceAll('"', '""') + '"'
    ).join(',')

  ).join('\n');

  const blob = new Blob(
    ['\ufeff' + lines],
    { type: 'text/csv;charset=utf-8' }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');

  a.href = url;

  a.download = 'northstar-orders.csv';

  a.click();

  URL.revokeObjectURL(url);

  toast('CSV report exported.');
}

// ==================== Toast Notification ====================

let toastTimer;

function toast(msg) {

  const el = document.getElementById('toast');

  el.textContent = msg;

  el.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove('show');
  }, 2600);
}

// ==================== Keyboard Events ====================

document.addEventListener('keydown', e => {

  if (e.key === 'Escape') {
    closeDrawer();
  }
});

// ==================== Initialize Application ====================

render();