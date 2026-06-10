/* app.js — AutoExplorer application controller */

(function () {
  let currentVehicle = null;
  let currentSystem  = 'overview';
  let resizeTimer    = null;

  // DOM refs
  const vehicleSelect  = document.getElementById('vehicle-select');
  const splash         = document.getElementById('splash');
  const explorer       = document.getElementById('explorer');
  const canvas         = document.getElementById('vehicle-canvas');
  const hotspotLayer   = document.getElementById('hotspot-layer');
  const systemTabs     = document.getElementById('system-tabs');
  const componentList  = document.getElementById('component-list');
  const componentDetail= document.getElementById('component-detail');
  const hudMake        = document.getElementById('hud-make');
  const hudSystem      = document.getElementById('hud-system');
  const statusText     = document.getElementById('status-text');
  const modal          = document.getElementById('part-modal');
  const modalClose     = document.getElementById('modal-close');

  // ---- Vehicle selection ----
  vehicleSelect.addEventListener('change', function() {
    const key = this.value;
    if (!key) return;
    currentVehicle = key;
    currentSystem  = 'overview';

    splash.classList.add('hidden');
    explorer.classList.remove('hidden');

    const v = VEHICLES[key];
    hudMake.textContent = v.name;
    hudSystem.textContent = 'OVERVIEW';
    statusText.textContent = v.name.toUpperCase();

    document.body.removeAttribute('data-system');

    setActiveTab('overview');
    renderCanvas();
    renderHotspots();
    renderComponentList();
  });

  // ---- Tab selection ----
  systemTabs.addEventListener('click', function(e) {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    const sys = btn.dataset.system;
    currentSystem = sys;

    document.body.setAttribute('data-system', sys === 'overview' ? '' : sys);
    hudSystem.textContent = sys.toUpperCase().replace('-',' & ');

    setActiveTab(sys);
    renderCanvas();
    renderHotspots();
    renderComponentList();
    clearDetail();
  });

  function setActiveTab(sys) {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.system === sys);
    });
  }

  // ---- Canvas ----
  function renderCanvas() {
    if (!currentVehicle) return;
    Renderer.render(canvas, currentVehicle, currentSystem);
  }

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderCanvas, 150);
  });

  // ---- Hotspots ----
  function renderHotspots() {
    hotspotLayer.innerHTML = '';
    if (!currentVehicle || currentSystem === 'overview') return;

    const v = VEHICLES[currentVehicle];
    const hotspots = (v.systemHotspots[currentSystem] || []);

    hotspots.forEach((hs, i) => {
      const dot = document.createElement('div');
      dot.className = 'hotspot';
      dot.style.left = hs.x + '%';
      dot.style.top  = hs.y + '%';

      dot.innerHTML = `
        <div class="hotspot-dot"></div>
        <div class="hotspot-line"></div>
        <div class="hotspot-label">${hs.label}</div>
      `;

      // Clicking a hotspot scrolls to / highlights that component
      dot.addEventListener('click', () => {
        const systemData = SYSTEMS[currentSystem];
        if (!systemData) return;
        // Find part matching label
        let match = null;
        systemData.groups.forEach(g => {
          g.parts.forEach(p => {
            if (hs.label.toLowerCase().includes(p.name.toLowerCase().split(' ')[0].toLowerCase()) ||
                p.name.toLowerCase().includes(hs.label.toLowerCase().split(' ')[0].toLowerCase())) {
              match = p;
            }
          });
        });
        if (match) {
          // Highlight in list
          document.querySelectorAll('.component-item').forEach(el => {
            el.classList.toggle('active', el.dataset.partId === match.id);
          });
          showDetail(match);
        }
      });

      hotspotLayer.appendChild(dot);
    });
  }

  // ---- Component list ----
  function renderComponentList() {
    componentList.innerHTML = '';
    const key = currentSystem === 'overview' ? 'overview' : currentSystem;
    const systemData = SYSTEMS[key];
    if (!systemData) return;

    systemData.groups.forEach(group => {
      const header = document.createElement('div');
      header.className = 'component-group-header';
      header.textContent = group.name;
      componentList.appendChild(header);

      group.parts.forEach(part => {
        const item = document.createElement('div');
        item.className = 'component-item';
        item.dataset.partId = part.id;
        item.innerHTML = `
          <div class="ci-dot"></div>
          <span class="ci-name">${part.name}</span>
          <span class="ci-sub">${part.sub}</span>
        `;

        item.addEventListener('mouseenter', () => showDetail(part));
        item.addEventListener('click', () => openModal(part));

        item.addEventListener('mouseenter', () => {
          document.querySelectorAll('.component-item').forEach(el => el.classList.remove('active'));
          item.classList.add('active');
        });

        componentList.appendChild(item);
      });
    });
  }

  // ---- Detail panel ----
  function showDetail(part) {
    componentDetail.innerHTML = `
      <div class="detail-card">
        <div class="detail-eyebrow">${currentSystem.toUpperCase()} SYSTEM</div>
        <div class="detail-name">${part.name}</div>
        <div class="detail-sub">COMPONENT ${part.id.toUpperCase()} · ${part.sub}</div>
        <p class="detail-desc">${part.desc}</p>
        <div class="detail-tags">
          <span class="detail-tag">INTERVAL: ${part.interval.split(';')[0]}</span>
          <span class="detail-tag">CLICK TO INSPECT</span>
        </div>
        <button class="detail-cta" data-part-id="${part.id}">▶ OPEN FULL SPEC</button>
      </div>
    `;

    componentDetail.querySelector('.detail-cta').addEventListener('click', () => {
      openModal(part);
    });
  }

  function clearDetail() {
    componentDetail.innerHTML = `
      <div class="detail-placeholder">
        <span>↑ HOVER A COMPONENT TO INSPECT</span>
      </div>
    `;
  }

  // ---- Modal ----
  function openModal(part) {
    const systemData = SYSTEMS[currentSystem] || SYSTEMS['overview'];
    document.getElementById('modal-system').textContent = systemData.label || currentSystem.toUpperCase();
    document.getElementById('modal-title').textContent  = part.name;
    document.getElementById('modal-partno').textContent = `PART-ID: ${part.id.toUpperCase()}  ·  CLASS: ${part.sub}`;
    document.getElementById('modal-function').textContent = part.function;
    document.getElementById('modal-how').textContent      = part.how;
    document.getElementById('modal-interval').textContent = part.interval;

    const issuesList = document.getElementById('modal-issues');
    issuesList.innerHTML = '';
    (part.issues || []).forEach(issue => {
      const li = document.createElement('li');
      li.textContent = issue;
      issuesList.appendChild(li);
    });

    document.getElementById('modal-diagram').innerHTML = `<span style="font-size:5rem;filter:drop-shadow(0 0 20px currentColor)">${part.icon || '⚙️'}</span>`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });

})();
