// Minimal front-end logic for the KHANxs prototype
const state = {
  patients: [
    {id:'KX-001',name:'A. Rahman',age:56,airwayRisk:'Moderate'},
    {id:'KX-002',name:'B. Sultana',age:43,airwayRisk:'High'},
    {id:'KX-003',name:'C. Khan',age:29,airwayRisk:'Low'},
  ],
  devices: [
    'Direct Laryngoscope (DL) - 5 available',
    'Video Laryngoscope (VL) - 2 available',
    'Fiberoptic Bronchoscope - 1 available',
    'Emergency Tracheostomy Kit - 1 available'
  ],
  plans: []
};

function qs(s) { return document.querySelector(s) }
function qsa(s) { return document.querySelectorAll(s) }

function renderPatients() {
  const tbody = qs('#patients-table tbody');
  tbody.innerHTML = '';
  state.patients.forEach(p=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${p.id}</td><td>${p.name}</td><td>${p.age}</td><td>${p.airwayRisk}</td>
      <td><button data-id="${p.id}" class="open-plan">Plan</button></td>`;
    tbody.appendChild(tr);
  });
  qs('#plan-patient').innerHTML = state.patients.map(p=>`<option value="${p.id}">${p.name} (${p.id})</option>`).join('');
  qs('#device-list').innerHTML = state.devices.map(d=>`<li>${d}</li>`).join('');
  qs('#recent-cases').innerHTML = state.patients.slice(0,5).map(p=>`<li>${p.id} — ${p.name} — ${p.airwayRisk}</li>`).join('');
  qs('#active-count').innerText = state.patients.length;
}

function setupNav() {
  qsa('.sidebar li').forEach(li=>{
    li.addEventListener('click', ()=> {
      qsa('.sidebar li').forEach(x=>x.classList.remove('active'));
      li.classList.add('active');
      qsa('.view').forEach(v=>v.classList.remove('active'));
      qs(`#${li.dataset.view}`).classList.add('active');
    })
  });
}

function setupAssessment() {
  qs('#calc-risk').addEventListener('click', ()=>{
    const mall = Number(qs('[name=mallampati]').value);
    const thy = Number(qs('[name=thyro]').value);
    const neck = Number(qs('[name=neck]').value);
    const prev = Number(qs('[name=prev]').value);
    // simple risk algorithm (demo only)
    let score = mall + (thy < 6 ? 2 : 0) + neck + prev;
    let risk = score >=6 ? 'High' : score >=4 ? 'Moderate' : 'Low';
    qs('#assessment-result').innerText = `Risk score: ${score} — ${risk}`;
  })
}

function setupPlans() {
  qs('#save-plan').addEventListener('click', ()=>{
    const pid = qs('#plan-patient').value;
    const dev = qs('#plan-device').value;
    const notes = qs('#plan-notes').value;
    state.plans.push({patient:pid,device:dev,notes,ts:new Date().toISOString()});
    qs('#open-plans').innerText = state.plans.length;
    alert('Plan saved (prototype).');
  });
  document.addEventListener('click', e=>{
    if(e.target.classList.contains('open-plan')) {
      const id = e.target.dataset.id;
      qs('#plan-patient').value = id;
      // switch to plan view
      qsa('.sidebar li').forEach(x=>x.classList.remove('active'));
      document.querySelector('[data-view="plan"]').classList.add('active');
      document.querySelector('[data-view="plan"]').classList.add('active');
      document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
      qs('#plan').classList.add('active');
    }
  });
  qs('#simulate').addEventListener('click', ()=> {
    openModal();
  });
}

function openModal() {
  qs('#modal').classList.remove('hidden');
  qs('#sim-log').innerText = 'Ready to simulate...';
}
function closeModal() { qs('#modal').classList.add('hidden'); }

function setupModal() {
  qs('#close-modal').addEventListener('click', closeModal);
  qs('#sim-start').addEventListener('click', ()=> {
    qs('#sim-log').innerText = 'Step 1: Preoxygenation — 3 min\nStep 2: Prepare VL, bougie, suction...\nStep 3: Induction and attempt...\nResult: Success (demo).';
  });
  qs('#sim-step').addEventListener('click', ()=> {
    qs('#sim-log').innerText += '\n> Next step executed...';
  });
  qs('#sim-stop').addEventListener('click', ()=> {
    qs('#sim-log').innerText += '\nSimulation stopped.';
  });
}

function wireUp() {
  renderPatients();
  setupNav();
  setupAssessment();
  setupPlans();
  setupModal();
  // basic search
  qs('#search').addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('#patients-table tbody tr').forEach(tr=>{
      tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none';
    })
  });
}

document.addEventListener('DOMContentLoaded', wireUp);