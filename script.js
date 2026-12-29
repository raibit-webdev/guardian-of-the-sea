// Toggle Menu Mobile
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Tutup menu mobile saat tautan diklik
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Modal Interaktif (Alur 2 Menit SB7: Donasi, Relawan, Laporan, Panduan)
const modal = document.getElementById('actionModal');
const modalContent = document.getElementById('modalContent');

const modalTemplates = {
  donasi: `
    <span class="eyebrow">DONASI TRANSPARAN</span>
    <h3>Dukung Program Konservasi Laut</h3>
    <p style="font-size:0.9rem;color:#526368;margin-top:6px;">
      100% dana teraudit untuk bibit terumbu karang, Sekolah Laut, dan Bank Sampah Pesisir. Laporan penggunaan dana dikirim rutin ke email Anda.
    </p>
    <form class="modal-form" onsubmit="submitModalForm(event, 'donasi')">
      <div>
        <label>Jenis Dukungan</label>
        <select required>
          <option value="sekali">Donasi Satu Kali</option>
          <option value="bulanan">Donasi Rutin Bulanan (Sahabat Laut)</option>
        </select>
      </div>
      <div>
        <label>Pilih Fokus Program</label>
        <select required>
          <option value="karang">Restorasi Terumbu Karang (Rp 50.000 / bibit)</option>
          <option value="sekolah">Beasiswa Alat Belajar Sekolah Laut</option>
          <option value="sampah">Pemberdayaan Bank Sampah Pesisir</option>
          <option value="semua">Semua Program Prioritas</option>
        </select>
      </div>
      <div>
        <label>Nama Lengkap</label>
        <input type="text" placeholder="Contoh: Raka Pratama" required>
      </div>
      <div>
        <label>Email (untuk laporan transparan) & WhatsApp</label>
        <input type="text" placeholder="email@anda.com / 0812xxxx" required>
      </div>
      <button type="submit" class="btn btn-lime" style="width:100%;margin-top:6px;">Lanjutkan Dukungan →</button>
    </form>
  `,
  relawan: `
    <span class="eyebrow">PENDAFTARAN 2 MENIT</span>
    <h3>Pilih Jalur Peran Anda</h3>
    <p style="font-size:0.9rem;color:#526368;margin-top:6px;">
      Gratis, tanpa pengalaman, dan tanpa tekanan. Tim kami akan menghubungi Anda via WhatsApp dalam 1×24 jam.
    </p>
    <form class="modal-form" onsubmit="submitModalForm(event, 'relawan')">
      <div>
        <label>Jalur Partisipasi</label>
        <select required>
          <option value="relawan">Relawan Lapangan / Daring</option>
          <option value="sekolah">Mitra Sekolah (Sekolah Laut)</option>
          <option value="kolaborasi">Mitra Kolaborasi / Komunitas</option>
        </select>
      </div>
      <div>
        <label>Minat Program Utama</label>
        <select required>
          <option value="karang">Restorasi Terumbu Karang</option>
          <option value="edukasi">Edukasi Sekolah Laut</option>
          <option value="sampah">Bank Sampah Pesisir</option>
        </select>
      </div>
      <div>
        <label>Nama Lengkap</label>
        <input type="text" placeholder="Masukkan nama Anda" required>
      </div>
      <div>
        <label>Nomor WhatsApp Aktif</label>
        <input type="tel" placeholder="0812-xxxx-xxxx" required>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;margin-top:6px;">Kirim Pendaftaran (Gratis) →</button>
    </form>
  `,
  laporan: `
    <span class="eyebrow">TRANSPARANSI PUBLIK</span>
    <h3>Unduh Laporan Tahunan 2024</h3>
    <p style="font-size:0.9rem;color:#526368;margin-top:6px;">
      Pelajari detail penanaman 12.000+ bibit karang, audit keuangan, dan rencana strategis Jaga Laut Nusantara.
    </p>
    <form class="modal-form" onsubmit="submitModalForm(event, 'laporan')">
      <div>
        <label>Nama Anda</label>
        <input type="text" placeholder="Nama Anda" required>
      </div>
      <div>
        <label>Alamat Email</label>
        <input type="email" placeholder="nama@email.com" required>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;margin-top:6px;">Unduh PDF Laporan 2024 →</button>
    </form>
  `,
  panduan: `
    <span class="eyebrow">PANDUAN GRATIS</span>
    <h3>5 Cara Mudah Berkontribusi untuk Laut</h3>
    <ul style="margin:14px 0 18px 18px;font-size:0.92rem;color:#132226;display:flex;flex-direction:column;gap:8px;">
      <li><strong>1. Kurangi plastik sekali pakai</strong> di aktivitas harian & saat berwisata bahari.</li>
      <li><strong>2. Pilih tabir surya ramah terumbu</strong> (<em>reef-safe sunscreen</em>) bebas oxybenzone.</li>
      <li><strong>3. Dukung produk daur ulang</strong> buatan ibu-ibu Bank Sampah Pesisir.</li>
      <li><strong>4. Sebarkan edukasi kelautan</strong> ke sekolah dan lingkungan sekitar Anda.</li>
      <li><strong>5. Adopsi bibit karang</strong> secara transparan bersama nelayan lokal.</li>
    </ul>
    <button class="btn btn-lime" style="width:100%;" onclick="openModal('relawan')">Saya Ingin Ikut Berperan →</button>
  `,
  privasi: `
    <span class="eyebrow">KEBIJAKAN PRIVASI</span>
    <h3>Perlindungan Data Anda</h3>
    <p style="font-size:0.9rem;color:#526368;margin-top:10px;">
      Jaga Laut Nusantara hanya menggunakan data kontak (nama, email, dan nomor WhatsApp) untuk keperluan koordinasi relawan, pengiriman laporan transparansi donasi, dan informasi webinar bulanan. Kami tidak pernah menjual atau membagikan data pribadi Anda kepada pihak ketiga.
    </p>
  `
};

function openModal(type) {
  modalContent.innerHTML = modalTemplates[type] || '';
  modal.classList.add('active');
}

function closeModal() {
  modal.classList.remove('active');
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function submitModalForm(e, type) {
  e.preventDefault();
  const messages = {
    donasi: 'Terima kasih! Rincian metode pembayaran (QRIS/Transfer) dan bukti transparansi telah kami kirim ke email & WhatsApp Anda.',
    relawan: 'Pendaftaran berhasil! Tim Jaga Laut Nusantara akan menghubungi Anda melalui WhatsApp dalam waktu maksimal 1×24 jam.',
    laporan: 'Terima kasih! Tautan unduhan Laporan Tahunan 2024 (PDF) telah dikirim ke email Anda.'
  };

  modalContent.innerHTML = `
    <div style="text-align:center;padding:16px 0;">
      <div style="font-size:2.5rem;margin-bottom:10px;">🌊</div>
      <h3 style="color:#0e3b43;margin-bottom:8px;">Langkah Anda Sangat Berarti!</h3>
      <p style="font-size:0.94rem;color:#526368;margin-bottom:20px;">${messages[type]}</p>
      <button class="btn btn-primary" onclick="closeModal()">Selesai</button>
    </div>
  `;
}

function handleQuickRegister(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const email = input.value;
  input.value = '';
  modalContent.innerHTML = `
    <div style="text-align:center;padding:16px 0;">
      <div style="font-size:2.5rem;margin-bottom:10px;">🎧</div>
      <h3 style="color:#0e3b43;margin-bottom:8px;">Terdaftar di Webinar “Laut Kita”!</h3>
      <p style="font-size:0.94rem;color:#526368;margin-bottom:20px;">
        Undangan dan jadwal diskusi santai bersama nelayan Nusa Penida telah dikirim ke <strong>${email}</strong>.
      </p>
      <button class="btn btn-primary" onclick="closeModal()">Tutup</button>
    </div>
  `;
  modal.classList.add('active');
}