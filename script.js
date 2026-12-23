// ================= STARS BACKGROUND =================
const starsEl = document.getElementById('stars');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  s.style.cssText = `
    left:${Math.random() * 100}%;
    top:${Math.random() * 100}%;
    --dur:${2 + Math.random() * 4}s;
    --op:${0.2 + Math.random() * 0.6};
    animation-delay:${Math.random() * 4}s;
  `;
  starsEl.appendChild(s);
}

// ================= XP SCROLL BAR =================
const xpBar = document.getElementById('xpBar');
window.addEventListener('scroll', () => {
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  xpBar.style.width = pct + '%';
});

// ================= DATA MISI SUKSES (Edit di sini) =================
const missions = [
  {
    id: 1,
    icon: '🛒',
    title: 'E-COMMERCE NEXUS',
    tag: 'WEB APP · HOT',
    status: 'COMPLETED',
    desc: 'Platform belanja online lengkap dengan integrasi payment gateway, manajemen stok real-time, dan dashboard admin.',
    objectives: [
      'Sistem keranjang & checkout otomatis',
      'Integrasi payment gateway',
      'Dashboard admin & laporan penjualan'
    ],
    tech: ['React', 'Node.js', 'MongoDB'],
    demoUrl: '#',
    codeUrl: '#'
  },
  {
    id: 2,
    icon: '🎮',
    title: 'PIXEL QUEST RPG',
    tag: 'GAME · NEW',
    status: 'COMPLETED',
    desc: 'Game RPG berbasis browser dengan sistem leveling, inventory, dan pertarungan turn-based multiplayer.',
    objectives: [
      'Sistem XP & kenaikan level karakter',
      'Inventory item & equipment',
      'Pertarungan turn-based real-time'
    ],
    tech: ['Unity', 'WebGL', 'Socket.io'],
    demoUrl: '#',
    codeUrl: '#'
  },
  {
    id: 3,
    icon: '💬',
    title: 'CHAT ARENA',
    tag: 'REAL-TIME · TOP',
    status: 'COMPLETED',
    desc: 'Aplikasi chat real-time dengan fitur room, pesan pribadi (DM), kirim file, dan notifikasi push.',
    objectives: [
      'Pesan instan & status online',
      'Room publik & Direct Message',
      'Dukungan PWA di perangkat mobile'
    ],
    tech: ['React', 'Firebase', 'PWA'],
    demoUrl: '#',
    codeUrl: '#'
  },
  {
    id: 4,
    icon: '📊',
    title: 'DASHBOARD NEXUS',
    tag: 'ANALYTICS',
    status: 'COMPLETED',
    desc: 'Admin dashboard analytics dengan visualisasi data interaktif, ekspor laporan otomatis, dan dukungan multi-tenant.',
    objectives: [
      'Grafik statistik interaktif',
      'Export laporan PDF/Excel',
      'Manajemen hak akses user'
    ],
    tech: ['Vue.js', 'Laravel', 'Chart.js'],
    demoUrl: '#',
    codeUrl: '#'
  },
  {
    id: 5,
    icon: '📱',
    title: 'MOBILE QUEST',
    tag: 'MOBILE · NEW',
    status: 'COMPLETED',
    desc: 'Aplikasi mobile cross-platform untuk manajemen tugas harian dengan konsep gamifikasi.',
    objectives: [
      'Daftar tugas harian bergaya quest',
      'Sistem poin & streak produktivitas',
      'Penyimpanan lokal offline-first'
    ],
    tech: ['Flutter', 'Dart', 'SQLite'],
    demoUrl: '#',
    codeUrl: '#'
  },
  {
    id: 6,
    icon: '🤖',
    title: 'AI COMPANION',
    tag: 'AI · HOT',
    status: 'COMPLETED',
    desc: 'Chatbot AI berbasis LLM untuk layanan pelanggan dengan integrasi ke WhatsApp dan Telegram.',
    objectives: [
      'Balasan otomatis cerdas berbasis konteks',
      'Integrasi API WhatsApp & Telegram',
      'Panel riwayat percakapan'
    ],
    tech: ['Python', 'OpenAI', 'FastAPI'],
    demoUrl: '#',
    codeUrl: '#'
  }
];

const listContainer = document.getElementById('missionList');
const detailContainer = document.getElementById('missionDetail');

function renderMissionDetail(mission) {
  detailContainer.innerHTML = `
    <div>
      <div class="detail-head">
        <h3 class="detail-title">${mission.icon} ${mission.title}</h3>
        <span class="detail-badge">✓ ${mission.status}</span>
      </div>
      <p class="detail-desc" style="margin-top:14px">${mission.desc}</p>
    </div>

    <div class="detail-sub-grid">
      <div>
        <div class="detail-box-title">OBJECTIVES</div>
        <ul class="detail-list">
          ${mission.objectives.map(obj => `<li>${obj}</li>`).join('')}
        </ul>
      </div>
      <div>
        <div class="detail-box-title">TECH STACK</div>
        <ul class="detail-list">
          ${mission.tech.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="detail-actions">
      <a href="${mission.demoUrl}" target="_blank" rel="noopener" class="action-btn primary">▶ LIVE DEMO</a>
      <a href="${mission.codeUrl}" target="_blank" rel="noopener" class="action-btn secondary">⌥ SOURCE CODE</a>
    </div>
  `;
}

function renderMissionList(activeId = 1) {
  listContainer.innerHTML = missions.map(m => `
    <button class="misi-item ${m.id === activeId ? 'active' : ''}" data-id="${m.id}">
      <span class="misi-item-icon">${m.icon}</span>
      <span class="misi-item-info">
        <strong>${m.title}</strong>
        <small>${m.tag}</small>
      </span>
    </button>
  `).join('');

  listContainer.querySelectorAll('.misi-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const selected = missions.find(m => m.id === id);
      if (selected) {
        renderMissionList(id);
        renderMissionDetail(selected);
      }
    });
  });
}

// Inisialisasi misi pertama saat halaman dibuka
renderMissionList(missions[0].id);
renderMissionDetail(missions[0]);

// ================= MINI GAME: BATU GUNTING KERTAS (HILAL SELALU MENANG) =================
let hilalScore = 0;

const iconMap = {
  batu: '✊',
  gunting: '✌️',
  kertas: '✋'
};

// Pilihan counter yang selalu mengalahkan pemain
const counterMove = {
  batu: 'kertas',
  gunting: 'batu',
  kertas: 'gunting'
};

const taunts = [
  'Terlalu mudah! Hilal menang lagi.',
  'Sudah kubilang, aku tidak pernah kalah.',
  'Nice try! Mau coba lagi?',
  'Baca gerakanmu seperti baca kode HTML.'
];

function playRPS(userChoice) {
  const hilalChoice = counterMove[userChoice];
  hilalScore++;

  document.getElementById('userPick').textContent = iconMap[userChoice];
  document.getElementById('hilalPick').textContent = iconMap[hilalChoice];
  document.getElementById('scoreHilal').textContent = hilalScore;

  const randomTaunt = taunts[Math.floor(Math.random() * taunts.length)];
  document.getElementById('gameStatus').textContent =
    `Kamu pilih ${userChoice.toUpperCase()}, Hilal pilih ${hilalChoice.toUpperCase()} — ${randomTaunt}`;
}
