
// ── AUTH CHECK ─────────────────────────────────────────────
const currentUser = JSON.parse(localStorage.getItem('denta_current_user'));
if (!currentUser || currentUser.role !== 'admin') {
  window.location.href = 'login.html';
}

// Update sidebar
document.getElementById('sidebar-name').textContent = currentUser?.name || 'Admin';
document.getElementById('sidebar-avatar').textContent = (currentUser?.name || 'A').charAt(0).toUpperCase();

function doLogout() {
  localStorage.removeItem('denta_current_user');
  window.location.href = 'login.html';
}

// ── DATA ──────────────────────────────────────────────────
const COLORS = ['#0D7377','#C9A84C','#E05C5C','#5A7FD6','#27A96B','#E0775C','#9B59B6'];

let doctors = JSON.parse(localStorage.getItem('denta_doctors')) || [
  { id:1, name:'Dr. Reyes', specialization:'Orthodontist', image:'', experience:'10 years', bio:'Expert in braces and dental alignment correction.', schedule:'Mon–Fri, 9AM–5PM', availability:'available' },
  { id:2, name:'Dr. Santos', specialization:'General Dentist', image:'', experience:'8 years', bio:'Comprehensive general dental care for all ages.', schedule:'Mon–Sat, 8AM–4PM', availability:'available' },
  { id:3, name:'Dr. Cruz', specialization:'Oral Surgeon', image:'', experience:'12 years', bio:'Specialized in extractions, implants and oral surgery.', schedule:'Tue–Thu, 10AM–6PM', availability:'available' },
  { id:4, name:'Dr. Garcia', specialization:'Pediatric Dentist', image:'', experience:'6 years', bio:'Gentle and caring dentistry for children and teens.', schedule:'Mon–Fri, 8AM–3PM', availability:'available' },
];

let appointments = JSON.parse(localStorage.getItem('denta_appts') || '[]');
let patients     = JSON.parse(localStorage.getItem('denta_patients') || '[]');

if (!appointments.length) {
  const today = new Date(), fmt = d => d.toISOString().split('T')[0], todayStr = fmt(today);
  const yd = new Date(today); yd.setDate(yd.getDate()-1);
  const tm = new Date(today); tm.setDate(tm.getDate()+1);
  const d2 = new Date(today); d2.setDate(d2.getDate()+3);
  appointments = [
    {id:1,name:'Maria Santos',phone:'0912-345-6789',date:todayStr,time:'09:00',service:'Teeth Cleaning',doctor:'Dr. Reyes',status:'Confirmed',age:32,notes:''},
    {id:2,name:'Jose Reyes',phone:'0917-111-2222',date:todayStr,time:'10:30',service:'Tooth Extraction',doctor:'Dr. Santos',status:'Pending',age:45,notes:'Upper molar'},
    {id:3,name:'Ana Cruz',phone:'0920-333-4444',date:todayStr,time:'14:00',service:'Dental Filling',doctor:'Dr. Cruz',status:'Confirmed',age:28,notes:''},
    {id:4,name:'Pedro Garcia',phone:'0922-555-6666',date:fmt(yd),time:'09:30',service:'Root Canal',doctor:'Dr. Reyes',status:'Completed',age:55,notes:'Follow-up needed'},
    {id:5,name:'Liza Flores',phone:'0999-777-8888',date:fmt(tm),time:'11:00',service:'Braces Consultation',doctor:'Dr. Garcia',status:'Pending',age:19,notes:''},
    {id:6,name:'Ramon Bautista',phone:'0921-000-1111',date:fmt(d2),time:'15:00',service:'Teeth Whitening',doctor:'Dr. Santos',status:'Confirmed',age:38,notes:''},
    {id:7,name:'Nena Domingo',phone:'0918-222-3333',date:fmt(yd),time:'16:00',service:'Check-up',doctor:'Dr. Cruz',status:'Cancelled',age:60,notes:'Rescheduled'},
    {id:8,name:'Marco Villanueva',phone:'0933-444-5555',date:todayStr,time:'16:30',service:'X-Ray',doctor:'Dr. Reyes',status:'Pending',age:41,notes:''},
  ];
  patients = [
    {id:1,name:'Maria Santos',age:32,phone:'0912-345-6789',email:'maria@email.com',address:'Makati City',lastVisit:todayStr,visits:5},
    {id:2,name:'Jose Reyes',age:45,phone:'0917-111-2222',email:'jose@email.com',address:'Quezon City',lastVisit:todayStr,visits:3},
    {id:3,name:'Ana Cruz',age:28,phone:'0920-333-4444',email:'ana@email.com',address:'Taguig City',lastVisit:todayStr,visits:8},
    {id:4,name:'Pedro Garcia',age:55,phone:'0922-555-6666',email:'pedro@email.com',address:'Pasig City',lastVisit:fmt(yd),visits:12},
    {id:5,name:'Liza Flores',age:19,phone:'0999-777-8888',email:'liza@email.com',address:'Mandaluyong',lastVisit:fmt(tm),visits:2},
    {id:6,name:'Ramon Bautista',age:38,phone:'0921-000-1111',email:'ramon@email.com',address:'Las Piñas',lastVisit:fmt(d2),visits:7},
    {id:7,name:'Nena Domingo',age:60,phone:'0918-222-3333',email:'nena@email.com',address:'Parañaque',lastVisit:fmt(yd),visits:15},
    {id:8,name:'Marco Villanueva',age:41,phone:'0933-444-5555',email:'marco@email.com',address:'Caloocan City',lastVisit:todayStr,visits:4},
  ];
  save();
}

function save() {
  localStorage.setItem('denta_appts', JSON.stringify(appointments));
  localStorage.setItem('denta_patients', JSON.stringify(patients));
  localStorage.setItem('denta_doctors', JSON.stringify(doctors));
}

// ── HELPERS ───────────────────────────────────────────────
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function initials(name) { return name.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()||'').join(''); }
function colorFor(name) { let h=0; for(let c of name) h=(h*31+c.charCodeAt(0))%COLORS.length; return COLORS[h]; }
function fmtDate(d) { return d ? new Date(d+'T00:00').toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}) : '—'; }
function fmtTime(t) { if(!t) return '—'; const [h,m]=t.split(':'); return `${+h%12||12}:${m} ${+h>=12?'PM':'AM'}`; }
function statusBadge(s) { const map={Confirmed:'badge-confirmed',Pending:'badge-pending',Cancelled:'badge-cancelled',Completed:'badge-completed'}; return `<span class="badge ${map[s]||''}">${s}</span>`; }
function nextId(arr) { return arr.length ? Math.max(...arr.map(a=>a.id))+1 : 1; }

// ── NAVIGATION ────────────────────────────────────────────
const pageTitles = { dashboard:'Dashboard', doctors:'Doctor Profiles', appointments:'Appointments', calendar:'Calendar', patients:'Patient Records', reports:'Reports & Analytics' };
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const page = btn.dataset.page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-'+page).classList.add('active');
    document.getElementById('page-title').textContent = pageTitles[page];
    renderPage(page);
  });
});

function renderPage(page) {
  if(page==='dashboard')    renderDashboard();
  if(page==='doctors')      renderDoctors();
  if(page==='appointments') renderAppointments();
  if(page==='calendar')     renderCalendar();
  if(page==='patients')     renderPatients();
  if(page==='reports')      renderReports();
}

// ── DASHBOARD ─────────────────────────────────────────────
function renderDashboard() {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter(a=>a.date===todayStr);
  document.getElementById('stat-total-appt').textContent = appointments.length;
  document.getElementById('stat-pending').textContent = todayAppts.filter(a=>a.status==='Pending').length;
  document.getElementById('stat-cancelled').textContent = appointments.filter(a=>a.status==='Cancelled').length;
  document.getElementById('stat-patients').textContent = patients.length;
  const tbody = document.getElementById('dashboard-tbody');
  if (!todayAppts.length) { tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="icon">📭</div><p>No appointments today.</p></div></td></tr>`; return; }
  tbody.innerHTML = todayAppts.sort((a,b)=>a.time.localeCompare(b.time)).map(a => `
    <tr>
      <td><div class="avatar-cell"><div class="avatar" style="background:${colorFor(a.name)}">${initials(a.name)}</div>
        <div><div class="cell-name">${a.name}</div><div class="cell-sub">${a.phone||'—'}</div></div></div></td>
      <td><strong>${fmtTime(a.time)}</strong></td><td>${a.service}</td><td>${a.doctor}</td>
      <td>${statusBadge(a.status)}</td>
      <td><div class="action-btns">
        <button class="btn btn-outline btn-sm" onclick="editAppointment(${a.id})">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAppointment(${a.id})">🗑️</button>
      </div></td>
    </tr>`).join('');
}

// ── DOCTORS ───────────────────────────────────────────────
function renderDoctors() {
  const grid = document.getElementById('doctors-grid');
  if (!doctors.length) { grid.innerHTML = `<div class="empty-state"><div class="icon">👨‍⚕️</div><p>No doctors added yet.</p></div>`; return; }
  grid.innerHTML = doctors.map(d => {
    const img = d.image
      ? `<img src="${d.image}" class="doctor-avatar-img" style="display:block">`
      : `<div class="doctor-avatar-img" style="display:flex">${initials(d.name)}</div>`;
    return `
    <div class="doctor-card">
      <div class="doctor-card-header"></div>
      <div class="doctor-avatar-wrap">${img}</div>
      <div class="doctor-card-body">
        <span class="doc-status-badge ${d.availability||'available'}">${d.availability||'Available'}</span>
        <div class="doctor-name" style="margin-top:8px">${d.name}</div>
        <div class="doctor-spec">${d.specialization||''}</div>
        <div class="doctor-meta">
          <div class="doctor-meta-item"><strong>${d.experience||'—'}</strong>Experience</div>
          <div class="doctor-meta-item"><strong>${d.schedule||'—'}</strong>Schedule</div>
        </div>
        <div class="doctor-bio">${d.bio||'No bio available.'}</div>
        <div class="doctor-actions">
          <button class="btn btn-outline btn-sm" onclick="editDoctor(${d.id})" style="flex:1">✏️ Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteDoctor(${d.id})">🗑️</button>
        </div>
      </div>
    </div>`}).join('');
}

// ── APPOINTMENTS ──────────────────────────────────────────
let apptFilter = 'all';
document.getElementById('appt-filters')?.addEventListener('click', e => {
  if (!e.target.classList.contains('filter-tab')) return;
  document.querySelectorAll('#appt-filters .filter-tab').forEach(t=>t.classList.remove('active'));
  e.target.classList.add('active');
  apptFilter = e.target.dataset.filter;
  renderAppointments();
});

function renderAppointments(data) {
  let list = data || [...appointments];
  if (apptFilter !== 'all') list = list.filter(a=>a.status===apptFilter);
  list.sort((a,b)=> a.date===b.date ? a.time.localeCompare(b.time) : b.date.localeCompare(a.date));
  const tbody = document.getElementById('appt-tbody');
  if (!list.length) { tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="icon">📋</div><p>No appointments found.</p></div></td></tr>`; return; }
  tbody.innerHTML = list.map(a => `
    <tr>
      <td><div class="avatar-cell"><div class="avatar" style="background:${colorFor(a.name)}">${initials(a.name)}</div>
        <div><div class="cell-name">${a.name}</div><div class="cell-sub">${a.phone||'—'}</div></div></div></td>
      <td>${fmtDate(a.date)}</td><td>${fmtTime(a.time)}</td><td>${a.service}</td><td>${a.doctor}</td>
      <td>${statusBadge(a.status)}</td>
      <td><div class="action-btns">
        <button class="btn btn-outline btn-sm" onclick="editAppointment(${a.id})">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAppointment(${a.id})">🗑️</button>
      </div></td>
    </tr>`).join('');
}

// ── CALENDAR ──────────────────────────────────────────────
let calDate = new Date(), calSelected = null;
function renderCalendar() {
  const y = calDate.getFullYear(), m = calDate.getMonth();
  document.getElementById('cal-month-label').textContent = `${MONTHS[m]} ${y}`;
  const first = new Date(y,m,1).getDay(), days = new Date(y,m+1,0).getDate();
  const today = new Date().toISOString().split('T')[0];
  const apptDates = new Set(appointments.map(a=>a.date));
  let html = '';
  for (let i=0; i<first; i++) { const d=new Date(y,m,-(first-i-1)).getDate(); html+=`<div class="cal-day other-month">${d}</div>`; }
  for (let d=1; d<=days; d++) {
    const ds = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const cls = [ds===today?'today':'', ds===calSelected?'selected':'', apptDates.has(ds)?'has-appt':''].filter(Boolean).join(' ');
    html += `<div class="cal-day ${cls}" onclick="selectDay('${ds}')">${d}</div>`;
  }
  const remaining = 42 - first - days;
  for (let i=1; i<=remaining; i++) html+=`<div class="cal-day other-month">${i}</div>`;
  document.getElementById('cal-days').innerHTML = html;
  if (calSelected) renderSlots(calSelected);
}
function changeMonth(d) { calDate.setMonth(calDate.getMonth()+d); renderCalendar(); }
function selectDay(ds) {
  calSelected = ds;
  renderCalendar();
  renderSlots(ds);
}
function renderSlots(ds) {
  const label = new Date(ds+'T00:00').toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric'});
  document.getElementById('slot-date-label').textContent = label;
  const times = ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
  const booked = appointments.filter(a=>a.date===ds).map(a=>a.time);
  document.getElementById('slots-list').innerHTML = times.map(t => {
    const a = appointments.find(x=>x.date===ds&&x.time===t);
    const cls = booked.includes(t)?'booked':'';
    return `<div class="slot-item ${cls}" ${cls?'':` onclick="openModalAt('${ds}','${t}')"`}>
      <span class="slot-time">${fmtTime(t)}</span>
      <span class="slot-status">${a?`<span class="badge badge-${a.status.toLowerCase()}">${a.name.split(' ')[0]} — ${a.status}</span>`:'<span style="color:var(--teal);font-weight:600">Available</span>'}</span>
    </div>`;
  }).join('');
}

// ── PATIENTS ──────────────────────────────────────────────
function renderPatients(data) {
  const list = data || patients;
  const tbody = document.getElementById('patients-tbody');
  if (!list.length) { tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div class="icon">👥</div><p>No patients found.</p></div></td></tr>`; return; }
  tbody.innerHTML = list.map(p => `
    <tr>
      <td><div class="avatar-cell"><div class="avatar" style="background:${colorFor(p.name)}">${initials(p.name)}</div>
        <div><div class="cell-name">${p.name}</div><div class="cell-sub">${p.email||'—'}</div></div></div></td>
      <td>${p.age||'—'}</td><td>${p.phone||'—'}</td><td>${fmtDate(p.lastVisit)}</td>
      <td><strong>${p.visits||0}</strong></td>
      <td><div class="action-btns">
        <button class="btn btn-primary btn-sm" onclick="bookForPatient('${p.name}','${p.phone||''}')">📅 Book</button>
        <button class="btn btn-danger btn-sm" onclick="deletePatient(${p.id})">🗑️</button>
      </div></td>
    </tr>`).join('');
}

// ── REPORTS ───────────────────────────────────────────────
function renderReports() {
  const byStatus = s => appointments.filter(a=>a.status===s).length;
  document.getElementById('r-completed').textContent = byStatus('Completed');
  document.getElementById('r-confirmed').textContent = byStatus('Confirmed');
  document.getElementById('r-cancelled').textContent = byStatus('Cancelled');
  const services = {};
  appointments.forEach(a=>{ services[a.service]=(services[a.service]||0)+1; });
  const max = Math.max(...Object.values(services),1);
  document.getElementById('service-breakdown').innerHTML = Object.entries(services)
    .sort((a,b)=>b[1]-a[1])
    .map(([s,c]) => `
      <div class="report-bar-row">
        <div class="report-bar-label">${s}</div>
        <div class="report-bar-track"><div class="report-bar-fill" style="width:${(c/max*100).toFixed(1)}%"></div></div>
        <div class="report-bar-count">${c}</div>
      </div>`).join('') || '<p style="color:var(--gray);text-align:center;padding:20px">No data yet.</p>';
}

// ── DOCTOR MODAL ──────────────────────────────────────────
let docImgData = '';
function openDoctorModal() {
  document.getElementById('doc-edit-id').value = '';
  document.getElementById('doc-modal-title').textContent = 'Add Doctor';
  ['doc-name-input','doc-exp','doc-sched','doc-bio'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('doc-spec').value = '';
  document.getElementById('doc-avail').value = 'available';
  docImgData = '';
  document.getElementById('doc-img-preview').style.display = 'none';
  document.getElementById('doctor-overlay').classList.add('open');
}
function closeDoctorModal() { document.getElementById('doctor-overlay').classList.remove('open'); }
function closeDoctorModalOutside(e) { if(e.target===document.getElementById('doctor-overlay')) closeDoctorModal(); }
function previewDocImg(input) {
  const file = input.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    docImgData = e.target.result;
    const prev = document.getElementById('doc-img-preview');
    prev.src = docImgData; prev.style.display = 'block';
  };
  reader.readAsDataURL(file);
}
function editDoctor(id) {
  const d = doctors.find(x=>x.id===id); if (!d) return;
  document.getElementById('doc-edit-id').value = id;
  document.getElementById('doc-modal-title').textContent = 'Edit Doctor';
  document.getElementById('doc-name-input').value = d.name;
  document.getElementById('doc-spec').value = d.specialization||'';
  document.getElementById('doc-exp').value = d.experience||'';
  document.getElementById('doc-sched').value = d.schedule||'';
  document.getElementById('doc-bio').value = d.bio||'';
  document.getElementById('doc-avail').value = d.availability||'available';
  docImgData = d.image||'';
  const prev = document.getElementById('doc-img-preview');
  if (docImgData) { prev.src = docImgData; prev.style.display = 'block'; } else { prev.style.display = 'none'; }
  document.getElementById('doctor-overlay').classList.add('open');
}
function saveDoctor() {
  const name = document.getElementById('doc-name-input').value.trim();
  const spec = document.getElementById('doc-spec').value;
  if (!name) { showToast('Doctor name is required.','error'); return; }
  const obj = { name, specialization:spec, image:docImgData, experience:document.getElementById('doc-exp').value.trim(), schedule:document.getElementById('doc-sched').value.trim(), bio:document.getElementById('doc-bio').value.trim(), availability:document.getElementById('doc-avail').value };
  const eid = document.getElementById('doc-edit-id').value;
  if (eid) {
    const i = doctors.findIndex(d=>d.id===+eid);
    doctors[i] = {...doctors[i], ...obj};
    showToast('Doctor profile updated!','success');
  } else {
    obj.id = nextId(doctors);
    doctors.push(obj);
    showToast('Doctor added!','success');
  }
  save();
  closeDoctorModal();
  renderDoctors();
  populateDoctorSelect();
}
function deleteDoctor(id) {
  if (!confirm('Remove this doctor profile?')) return;
  doctors = doctors.filter(d=>d.id!==id);
  save();
  showToast('Doctor removed.','info');
  renderDoctors();
  populateDoctorSelect();
}
function populateDoctorSelect() {
  const sel = document.getElementById('f-doctor');
  sel.innerHTML = doctors.map(d=>`<option value="${d.name}">${d.name} — ${d.specialization||''}</option>`).join('');
}

// ── APPOINTMENT MODAL ─────────────────────────────────────
function openModal() {
  document.getElementById('edit-id').value = '';
  document.getElementById('modal-title').textContent = 'New Appointment';
  clearForm();
  document.getElementById('f-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('appt-overlay').classList.add('open');
  populateDoctorSelect();
}
function openModalAt(d,t) { openModal(); document.getElementById('f-date').value=d; document.getElementById('f-time').value=t; }
function closeModal() { document.getElementById('appt-overlay').classList.remove('open'); }
function closeModalOutside(e) { if(e.target===document.getElementById('appt-overlay')) closeModal(); }
function clearForm() {
  ['f-name','f-phone','f-date','f-time','f-age','f-notes'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('f-service').value='';
  document.getElementById('f-status').value='Pending';
}
function editAppointment(id) {
  const a = appointments.find(x=>x.id===id); if (!a) return;
  populateDoctorSelect();
  document.getElementById('edit-id').value=id;
  document.getElementById('modal-title').textContent='Edit Appointment';
  document.getElementById('f-name').value=a.name;
  document.getElementById('f-phone').value=a.phone||'';
  document.getElementById('f-date').value=a.date;
  document.getElementById('f-time').value=a.time;
  document.getElementById('f-service').value=a.service;
  document.getElementById('f-doctor').value=a.doctor;
  document.getElementById('f-status').value=a.status;
  document.getElementById('f-age').value=a.age||'';
  document.getElementById('f-notes').value=a.notes||'';
  document.getElementById('appt-overlay').classList.add('open');
}
function saveAppointment() {
  const name=document.getElementById('f-name').value.trim();
  const date=document.getElementById('f-date').value;
  const time=document.getElementById('f-time').value;
  const service=document.getElementById('f-service').value;
  if (!name||!date||!time||!service) { showToast('Please fill in required fields.','error'); return; }
  const obj = { name, phone:document.getElementById('f-phone').value.trim(), date, time, service, doctor:document.getElementById('f-doctor').value, status:document.getElementById('f-status').value, age:document.getElementById('f-age').value||null, notes:document.getElementById('f-notes').value.trim() };
  const eid = document.getElementById('edit-id').value;
  if (eid) {
    const i = appointments.findIndex(a=>a.id===+eid);
    appointments[i]={...appointments[i],...obj};
    showToast('Appointment updated!','success');
  } else {
    obj.id = nextId(appointments);
    appointments.push(obj);
    if (!patients.find(p=>p.name.toLowerCase()===name.toLowerCase())) {
      patients.push({id:nextId(patients),name,age:obj.age||null,phone:obj.phone||'',email:'',address:'',lastVisit:date,visits:1});
    } else {
      const p=patients.find(p=>p.name.toLowerCase()===name.toLowerCase());
      p.lastVisit=date; p.visits=(p.visits||0)+1;
    }
    showToast('Appointment booked!','success');
  }
  save(); closeModal();
  renderPage(document.querySelector('.nav-item.active').dataset.page);
}
function deleteAppointment(id) {
  if (!confirm('Delete this appointment?')) return;
  appointments=appointments.filter(a=>a.id!==id);
  save(); showToast('Appointment deleted.','info');
  renderPage(document.querySelector('.nav-item.active').dataset.page);
}

// ── PATIENT MODAL ─────────────────────────────────────────
function openPatientModal() { document.getElementById('patient-overlay').classList.add('open'); }
function closePatientModal() { document.getElementById('patient-overlay').classList.remove('open'); }
function closePatientModalOutside(e) { if(e.target===document.getElementById('patient-overlay')) closePatientModal(); }
function bookForPatient(name,phone) { openModal(); document.getElementById('f-name').value=name; document.getElementById('f-phone').value=phone; }
function savePatient() {
  const name=document.getElementById('p-name').value.trim();
  if (!name) { showToast('Patient name is required.','error'); return; }
  patients.push({id:nextId(patients),name,age:document.getElementById('p-age').value||null,phone:document.getElementById('p-phone').value.trim(),email:document.getElementById('p-email').value.trim(),address:document.getElementById('p-address').value.trim(),lastVisit:null,visits:0});
  save(); closePatientModal(); showToast('Patient added!','success'); renderPatients();
  ['p-name','p-age','p-phone','p-email','p-address'].forEach(id=>document.getElementById(id).value='');
}
function deletePatient(id) {
  if (!confirm('Remove this patient record?')) return;
  patients=patients.filter(p=>p.id!==id);
  save(); showToast('Patient removed.','info'); renderPatients();
}

// ── SEARCH ────────────────────────────────────────────────
function globalSearchFn(q) {
  if (!q) { renderPage(document.querySelector('.nav-item.active').dataset.page); return; }
  const lq = q.toLowerCase();
  const page = document.querySelector('.nav-item.active').dataset.page;
  if (page==='appointments'||page==='dashboard') renderAppointments(appointments.filter(a=>a.name.toLowerCase().includes(lq)||a.service.toLowerCase().includes(lq)||a.doctor.toLowerCase().includes(lq)));
  if (page==='patients') renderPatients(patients.filter(p=>p.name.toLowerCase().includes(lq)||p.phone.includes(lq)));
}

// ── TOAST ─────────────────────────────────────────────────
function showToast(msg, type='info') {
  const icons={success:'✅',error:'❌',info:'ℹ️'};
  const el=document.createElement('div');
  el.className=`toast ${type}`;
  el.innerHTML=`<span>${icons[type]}</span><span>${msg}</span>`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateX(40px)'; el.style.transition='all .3s'; setTimeout(()=>el.remove(),300); },3000);
}

// ── INIT ──────────────────────────────────────────────────
populateDoctorSelect();
renderDashboard();
renderCalendar();