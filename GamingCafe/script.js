/* ---------- Data ---------- */
const data = {
  customers: [
    { name:'Alex Kim', email:'alex@mail.com', phone:'555-2031', tier:'Premium', balance:42.50 },
    { name:'Jordan Lee', email:'jordan@mail.com', phone:'555-8842', tier:'Standard', balance:0.00 },
    { name:'Sam Carter', email:'sam@mail.com', phone:'555-1190', tier:'Premium', balance:18.00 },
    { name:'Riya Patel', email:'riya@mail.com', phone:'555-7765', tier:'Standard', balance:5.25 },
  ],
  stations: [
    { name:'Station 01', type:'PC - RTX 4080', status:'busy', user:'Alex Kim' },
    { name:'Station 02', type:'PC - RTX 4070', status:'free', user:'-' },
    { name:'Station 03', type:'Console - PS5', status:'busy', user:'Sam Carter' },
    { name:'Station 04', type:'PC - RTX 4090', status:'maint', user:'-' },
    { name:'Station 05', type:'Console - Xbox', status:'free', user:'-' },
    { name:'Station 06', type:'PC - RTX 4070', status:'busy', user:'Riya Patel' },
  ],
  bookings: [
    { customer:'Jordan Lee', station:'Station 02', date:'2024-06-12', time:'14:00 - 16:00', status:'Confirmed' },
    { customer:'Riya Patel', station:'Station 06', date:'2024-06-12', time:'16:30 - 18:00', status:'Pending' },
    { customer:'Alex Kim', station:'Station 01', date:'2024-06-13', time:'10:00 - 12:00', status:'Confirmed' },
  ],
  sessions: [
    { customer:'Alex Kim', station:'Station 01', start:'13:05', duration:'1h 42m', cost:17.00, status:'Active' },
    { customer:'Sam Carter', station:'Station 03', start:'12:30', duration:'2h 17m', cost:22.83, status:'Active' },
    { customer:'Riya Patel', station:'Station 06', start:'11:00', duration:'1h 05m', cost:10.83, status:'Ended' },
  ],
  payments: [
    { inv:'#INV-1042', customer:'Alex Kim', amount:17.00, method:'Card', status:'Paid' },
    { inv:'#INV-1041', customer:'Sam Carter', amount:22.83, method:'Cash', status:'Pending' },
    { inv:'#INV-1040', customer:'Riya Patel', amount:10.83, method:'Wallet', status:'Paid' },
    { inv:'#INV-1039', customer:'Jordan Lee', amount:31.00, method:'Card', status:'Paid' },
  ]
};

/* ---------- Navigation ---------- */
const titles = { dashboard:'Dashboard', customers:'Customers', stations:'Gaming Stations', bookings:'Bookings', sessions:'Sessions', payments:'Payments' };
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const v = item.dataset.view;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    document.querySelectorAll('.view').forEach(s => s.classList.remove('active'));
    document.getElementById(v).classList.add('active');
    document.getElementById('pageTitle').textContent = titles[v];
    closeSidebar();
  });
});

/* ---------- Sidebar mobile ---------- */
const sidebar = document.getElementById('sidebar');
const overlayBg = document.getElementById('overlayBg');
document.getElementById('hamburger').onclick = () => { sidebar.classList.add('open'); overlayBg.classList.add('show'); };
function closeSidebar(){ sidebar.classList.remove('open'); overlayBg.classList.remove('show'); }
overlayBg.onclick = closeSidebar;

/* ---------- Admin login ---------- */
const adminToggle = document.getElementById('adminToggle');
const loginOverlay = document.getElementById('loginOverlay');
const loginPanel = document.getElementById('loginPanel');
const loginClose = document.getElementById('loginClose');
const passwordToggle = document.getElementById('passwordToggle');
const adminPassword = document.getElementById('adminPassword');

function openLogin(){
  loginOverlay.classList.add('show');
  adminToggle.setAttribute('aria-expanded', 'true');
}

function closeLogin(){
  loginOverlay.classList.remove('show');
  adminToggle.setAttribute('aria-expanded', 'false');
}

adminToggle.addEventListener('click', openLogin);

loginPanel.addEventListener('click', e => e.stopPropagation());
loginClose.addEventListener('click', closeLogin);
loginOverlay.addEventListener('click', closeLogin);

passwordToggle.addEventListener('click', () => {
  const isHidden = adminPassword.type === 'password';
  adminPassword.type = isHidden ? 'text' : 'password';
  passwordToggle.textContent = isHidden ? 'Hide' : 'Show';
});

/* ---------- Renderers ---------- */
function badge(status){
  const s = status.toLowerCase();
  let cls='blue';
  if(['paid','confirmed','active','free','premium'].includes(s)) cls='green';
  else if(['pending','maint'].includes(s)) cls='amber';
  else if(['busy','cancelled','out'].includes(s)) cls='red';
  return `<span class="badge ${cls}">${status}</span>`;
}
function actions(type,i){
  return `<div class="row-actions">
    <button class="icon-btn" onclick="openModal('${type}',${i})">&#9998;</button>
    <button class="icon-btn del" onclick="del('${type}',${i})">&#128465;</button>
  </div>`;
}

function renderCustomers(){
  document.getElementById('customerTbody').innerHTML = data.customers.map((c,i)=>`
    <tr><td>${c.name}</td><td>${c.email}</td><td>${c.phone}</td><td>${badge(c.tier)}</td><td>NRS ${c.balance.toFixed(2)}</td><td>${actions('customer',i)}</td></tr>`).join('');
}
function renderStations(){
  const icons={free:'&#128994;',busy:'&#127918;',maint:'&#128736;'};
  const txt={free:'Available',busy:'In Use',maint:'Maintenance'};
  document.getElementById('stationGrid').innerHTML = data.stations.map((s,i)=>`
    <div class="station-card ${s.status}">
      <div class="scr">${icons[s.status]}</div>
      <h4>${s.name}</h4><p>${s.type}</p>
      ${badge(txt[s.status])}
      <div style="margin-top:10px;font-size:12px;color:var(--muted)">${s.user}</div>
      <div class="row-actions" style="justify-content:center;margin-top:10px">
        <button class="icon-btn" onclick="openModal('station',${i})">&#9998;</button>
        <button class="icon-btn del" onclick="del('station',${i})">&#128465;</button>
      </div>
    </div>`).join('');
}
function renderBookings(){
  document.getElementById('bookingTbody').innerHTML = data.bookings.map((b,i)=>`
    <tr><td>${b.customer}</td><td>${b.station}</td><td>${b.date}</td><td>${b.time}</td><td>${badge(b.status)}</td><td>${actions('booking',i)}</td></tr>`).join('');
}
function renderSessions(){
  document.getElementById('sessionTbody').innerHTML = data.sessions.map((s,i)=>`
    <tr><td>${s.customer}</td><td>${s.station}</td><td>${s.start}</td><td>${s.duration}</td><td>NRS ${s.cost.toFixed(2)}</td><td>${badge(s.status)}</td><td>${actions('session',i)}</td></tr>`).join('');
}
function renderPayments(){
  document.getElementById('paymentTbody').innerHTML = data.payments.map((p,i)=>`
    <tr><td>${p.inv}</td><td>${p.customer}</td><td>NRS ${p.amount.toFixed(2)}</td><td>${p.method}</td><td>${badge(p.status)}</td><td>${actions('payment',i)}</td></tr>`).join('');
}
function renderDashboard(){
  document.getElementById('recentPays').innerHTML = data.payments.slice(0,4).map(p=>`
    <div class="list-item">
      <div class="li-dot">&#128179;</div>
      <div class="li-meta"><h5>${p.customer}</h5><p>${p.inv} &middot; ${p.method}</p></div>
      <div class="li-amt">NRS ${p.amount.toFixed(2)}</div>
    </div>`).join('');
  // dash stations
  const icons={free:'&#128994;',busy:'&#127918;',maint:'&#128736;'};
  const txt={free:'Available',busy:'In Use',maint:'Maintenance'};
  document.getElementById('dashStations').innerHTML = data.stations.map(s=>`
    <div class="station-card ${s.status}">
      <div class="scr">${icons[s.status]}</div>
      <h4>${s.name}</h4><p>${s.type}</p>${badge(txt[s.status])}
    </div>`).join('');
}

function renderAll(){ renderCustomers();renderStations();renderBookings();renderSessions();renderPayments();renderDashboard(); }

/* ---------- Delete ---------- */
function del(type,i){
  const map={customer:'customers',station:'stations',booking:'bookings',session:'sessions',payment:'payments'};
  if(confirm('Delete this record?')){ data[map[type]].splice(i,1); renderAll(); }
}

/* ---------- Modal / CRUD forms ---------- */
let modalState = { type:null, index:null };
const forms = {
  customer: d => `
    <div class="field"><label>Name</label><input id="f_name" value="${d?.name||''}"></div>
    <div class="field"><label>Email</label><input id="f_email" value="${d?.email||''}"></div>
    <div class="field-row">
      <div class="field"><label>Phone</label><input id="f_phone" value="${d?.phone||''}"></div>
      <div class="field"><label>Membership</label><select id="f_tier"><option ${d?.tier==='Standard'?'selected':''}>Standard</option><option ${d?.tier==='Premium'?'selected':''}>Premium</option></select></div>
    </div>
    <div class="field"><label>Balance (NRS)</label><input id="f_balance" type="number" step="0.01" value="${d?.balance??0}"></div>`,
  station: d => `
    <div class="field"><label>Station Name</label><input id="f_name" value="${d?.name||''}"></div>
    <div class="field"><label>Type</label><input id="f_type" value="${d?.type||'PC - RTX 4070'}"></div>
    <div class="field"><label>Status</label><select id="f_status">
      <option value="free" ${d?.status==='free'?'selected':''}>Available</option>
      <option value="busy" ${d?.status==='busy'?'selected':''}>In Use</option>
      <option value="maint" ${d?.status==='maint'?'selected':''}>Maintenance</option></select></div>
    <div class="field"><label>Current User</label><input id="f_user" value="${d?.user||'-'}"></div>`,
  booking: d => `
    <div class="field"><label>Customer</label><input id="f_customer" value="${d?.customer||''}"></div>
    <div class="field"><label>Station</label><input id="f_station" value="${d?.station||''}"></div>
    <div class="field-row">
      <div class="field"><label>Date</label><input id="f_date" type="date" value="${d?.date||''}"></div>
      <div class="field"><label>Time</label><input id="f_time" value="${d?.time||''}" placeholder="14:00 - 16:00"></div>
    </div>
    <div class="field"><label>Status</label><select id="f_status"><option ${d?.status==='Confirmed'?'selected':''}>Confirmed</option><option ${d?.status==='Pending'?'selected':''}>Pending</option><option ${d?.status==='Cancelled'?'selected':''}>Cancelled</option></select></div>`,
  session: d => `
    <div class="field"><label>Customer</label><input id="f_customer" value="${d?.customer||''}"></div>
    <div class="field"><label>Station</label><input id="f_station" value="${d?.station||''}"></div>
    <div class="field-row">
      <div class="field"><label>Start Time</label><input id="f_start" value="${d?.start||''}" placeholder="13:00"></div>
      <div class="field"><label>Duration</label><input id="f_duration" value="${d?.duration||'0h 00m'}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Cost (NRS)</label><input id="f_cost" type="number" step="0.01" value="${d?.cost??0}"></div>
      <div class="field"><label>Status</label><select id="f_status"><option ${d?.status==='Active'?'selected':''}>Active</option><option ${d?.status==='Ended'?'selected':''}>Ended</option></select></div>
    </div>`,
  payment: d => `
    <div class="field"><label>Invoice #</label><input id="f_inv" value="${d?.inv||'#INV-'+(1043)}"></div>
    <div class="field"><label>Customer</label><input id="f_customer" value="${d?.customer||''}"></div>
    <div class="field-row">
      <div class="field"><label>Amount (NRS)</label><input id="f_amount" type="number" step="0.01" value="${d?.amount??0}"></div>
      <div class="field"><label>Method</label><select id="f_method"><option ${d?.method==='Card'?'selected':''}>Card</option><option ${d?.method==='Cash'?'selected':''}>Cash</option><option ${d?.method==='Wallet'?'selected':''}>Wallet</option></select></div>
    </div>
    <div class="field"><label>Status</label><select id="f_status"><option ${d?.status==='Paid'?'selected':''}>Paid</option><option ${d?.status==='Pending'?'selected':''}>Pending</option></select></div>`
};
const modalTitles = { customer:'Customer', station:'Station', booking:'Booking', session:'Session', payment:'Payment' };

function openModal(type, index=null){
  modalState = { type, index };
  const map={customer:'customers',station:'stations',booking:'bookings',session:'sessions',payment:'payments'};
  const record = index!==null ? data[map[type]][index] : null;
  document.getElementById('modalTitle').textContent = (index!==null?'Edit ':'Add ')+modalTitles[type];
  document.getElementById('modalBody').innerHTML = forms[type](record);
  document.getElementById('modalOverlay').classList.add('show');
}
function closeModal(){ document.getElementById('modalOverlay').classList.remove('show'); }
function v(id){ return document.getElementById(id).value; }

function saveModal(){
  const { type, index } = modalState;
  const map={customer:'customers',station:'stations',booking:'bookings',session:'sessions',payment:'payments'};
  let obj;
  switch(type){
    case 'customer': obj={name:v('f_name'),email:v('f_email'),phone:v('f_phone'),tier:v('f_tier'),balance:parseFloat(v('f_balance'))||0}; break;
    case 'station': obj={name:v('f_name'),type:v('f_type'),status:v('f_status'),user:v('f_user')}; break;
    case 'booking': obj={customer:v('f_customer'),station:v('f_station'),date:v('f_date'),time:v('f_time'),status:v('f_status')}; break;
    case 'session': obj={customer:v('f_customer'),station:v('f_station'),start:v('f_start'),duration:v('f_duration'),cost:parseFloat(v('f_cost'))||0,status:v('f_status')}; break;
    case 'payment': obj={inv:v('f_inv'),customer:v('f_customer'),amount:parseFloat(v('f_amount'))||0,method:v('f_method'),status:v('f_status')}; break;
  }
  if(index!==null) data[map[type]][index]=obj; else data[map[type]].push(obj);
  renderAll();
  closeModal();
}
document.getElementById('modalOverlay').addEventListener('click', e=>{ if(e.target.id==='modalOverlay') closeModal(); });

renderAll();
