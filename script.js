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

// ================= DATA MISI SUKSES =================
// CARA GANTI GAMBAR MISI:
// Isi properti `image` dengan path file di folder assets/, contoh: image: 'assets/mydoit.png'
// Kalau dikosongkan (''), otomatis pakai emoji `icon`.
const missions = [
  {
    id: 1,
    icon: '💰',
    image: '',
    title: 'MYDOIT',
    tag: 'FINANCE APP',
    status: 'COMPLETED',
    desc: 'Aplikasi buat ngatur keuangan masuk & keluar biar nggak bingung akhir bulan duitnya lari ke mana.',
    objectives: [
      'Catat pemasukan & pengeluaran harian',
      'Rekap saldo otomatis biar makin rapi',
      'Laporan ringkas arus kas'
    ],
    tech: ['Web / Mobile App', 'Database', 'UI/UX']
  },
  {
    id: 2,
    icon: '🛒',
    image: '',
    title: 'HIPOS',
    tag: 'ANDROID POS',
    status: 'COMPLETED',
    desc: 'Aplikasi kasir (Point of Sale) berbasis Android yang sudah dilengkapi fitur scan barcode buat mempercepat transaksi.',
    objectives: [
      'Scan barcode barang langsung dari kamera HP',
      'Perhitungan total & kembalian otomatis',
      'Kelola data barang & riwayat transaksi'
    ],
    tech: ['Android / Flutter', 'Barcode Scanner', 'Database']
  },
  {
    id: 3,
    icon: '📖',
    image: '',
    title: 'BUKU TAMU',
    tag: 'DATA SYSTEM',
    status: 'COMPLETED',
    desc: 'Sistem pencatatan data tamu masuk yang praktis dan terstruktur, tanpa perlu repot pakai buku fisik lagi.',
    objectives: [
      'Input data tamu masuk dengan cepat',
      'Pencarian & riwayat kunjungan tersimpan rapi',
      'Tampilan simpel & gampang dipakai'
    ],
    tech: ['Web App', 'MySQL / DB', 'Responsive UI']
  },
  {
    id: 4,
    icon: '🛠️',
    image: '',
    title: 'DAN LAIN-LAIN',
    tag: 'COMING SOON',
    status: 'IN PROGRESS',
    desc: 'Masih ada beberapa quest rahasia & eksperimen lain yang lagi diracik. Tunggu update selanjutnya di IG ya!',
    objectives: [
      'Eksperimen ide web & aplikasi baru',
      'Upgrade skill coding & bikin konten',
      'Buka slot kolaborasi project bareng'
    ],
    tech: ['Secret Stack', 'Kopi Hitam', 'Niatan']
  }
];

const listContainer = document.getElementById('missionList');
const detailContainer = document.getElementById('missionDetail');
const countLabel = document.getElementById('misiCount');

countLabel.textContent = `◆ ${missions.length} QUEST`;

function buildDetailHTML(mission) {
  const thumbHTML = mission.image
    ? `<div class="detail-thumb-wrap"><img src="${mission.image}" alt="${mission.title}" class="detail-thumb-img"></div>`
    : '';
  const badgeClass = mission.status === 'COMPLETED' ? '' : 'coming';

  return `
    <div>
      ${thumbHTML}
      <div class="detail-head">
        <h3 class="detail-title">${mission.image ? '' : mission.icon + ' '}${mission.title}</h3>
        <span class="detail-badge ${badgeClass}">${mission.status === 'COMPLETED' ? '✓ ' : '⏳ '}${mission.status}</span>
      </div>
      <p class="detail-desc">${mission.desc}</p>
      <div class="detail-sub-grid">
        <div>
          <div class="detail-box-title">FITUR UTAMA</div>
          <ul class="detail-list">
            ${mission.objectives.map(obj => `<li>${obj}</li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="detail-box-title">TOOLS / STACK</div>
          <ul class="detail-list">
            ${mission.tech.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderMissions(activeId = 1) {
  listContainer.innerHTML = missions.map(m => {
    const isActive = m.id === activeId;
    const iconContent = m.image
      ? `<img src="${m.image}" alt="${m.title}" class="misi-item-img">`
      : m.icon;

    return `
      <div class="misi-card-wrap ${isActive ? 'open' : ''}">
        <button class="misi-item ${isActive ? 'active' : ''}" data-id="${m.id}">
          <span class="misi-item-left">
            <span class="misi-item-icon">${iconContent}</span>
            <span class="misi-item-info">
              <strong>${m.title}</strong>
              <small>${m.tag}</small>
            </span>
          </span>
          <span class="misi-chevron">▼</span>
        </button>
        <div class="misi-mobile-body">
          ${buildDetailHTML(m)}
        </div>
      </div>
    `;
  }).join('');

  // Render panel kanan untuk tampilan desktop
  const current = missions.find(m => m.id === activeId) || missions[0];
  detailContainer.innerHTML = buildDetailHTML(current);

  // Event klik untuk pindah misi (Desktop) & buka/tutup kartu (HP)
  listContainer.querySelectorAll('.misi-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      renderMissions(id);
    });
  });
}

renderMissions(missions[0].id);

// ================= MINI GAME: BATU GUNTING KERTAS (HILAL SELALU MENANG) =================
let hilalScore = 0;

const iconMap = {
  batu: '✊',
  gunting: '✌️',
  kertas: '✋'
};

const counterMove = {
  batu: 'kertas',
  gunting: 'batu',
  kertas: 'gunting'
};

const taunts = [
  'Terlalu ez, Hilal menang lagi.',
  'Sudah dibilang, aku nggak pernah kalah.',
  'Nice try! Mau coba lagi atau nyerah nih?',
  'Gerakanmu sudah kebaca dari jauh.',
  'Plot armor aktif, coba lagi deh!'
];

function playRPS(userChoice) {
  const hilalChoice = counterMove[userChoice];
  hilalScore++;

  document.getElementById('userPick').textContent = iconMap[userChoice];
  document.getElementById('hilalPick').textContent = iconMap[hilalChoice];
  document.getElementById('scoreHilal').textContent = hilalScore;

  const randomTaunt = taunts[Math.floor(Math.random() * taunts.length)];
  document.getElementById('gameStatus').textContent =
    `Kamu: ${userChoice.toUpperCase()} vs Hilal: ${hilalChoice.toUpperCase()} — ${randomTaunt}`;
}
