const KEY = 'data-buku';
let buku = [];
let editId = null;
let hapusId = null;

const $ = (id) => document.getElementById(id);
const fields = ['judul', 'penulis', 'penerbit', 'tahun', 'edisi', 'stok'];

// ===== Ambil & simpan data =====
function muat() {
  try {
    const d = localStorage.getItem(KEY);
    buku = d ? JSON.parse(d) : null;
  } catch (e) {
    buku = null;
  }

  if (!Array.isArray(buku)) {
    buku = [
      { id: 1, judul: 'Laskar Pelangi', penulis: 'Andrea Hirata', penerbit: 'Bentang Pustaka', tahun: '2005', edisi: 'Edisi 1', stok: 5 },
      { id: 2, judul: 'Pemrograman Web dengan PHP', penulis: 'Budi Raharjo', penerbit: 'Informatika', tahun: '2019', edisi: 'Edisi 3', stok: 3 }
    ];
  }
}

function simpanData() {
  try {
    localStorage.setItem(KEY, JSON.stringify(buku));
  } catch (e) {}
}

function pesan(teks) {
  $('msg').textContent = teks;
  setTimeout(() => $('msg').textContent = '', 2500);
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  }[c]));
}

// ===== Tahun & stok hanya boleh angka (tanpa minus) =====
['tahun', 'stok'].forEach((f) => {
  $(f).addEventListener('input', () => {
    $(f).value = $(f).value.replace(/[^0-9]/g, '');
  });
});

// ===== READ =====
function tampil() {
  const q = $('cari').value.toLowerCase();
  const data = buku.filter((b) => (b.judul + ' ' + b.penulis).toLowerCase().includes(q));

  if (data.length === 0) {
    $('isi').innerHTML = '<tr><td colspan="8" class="empty">Belum ada data buku.</td></tr>';
    return;
  }

  let html = '';
  data.forEach((b, i) => {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${esc(b.judul)}</td>
        <td>${esc(b.penulis)}</td>
        <td>${esc(b.penerbit)}</td>
        <td>${esc(b.tahun)}</td>
        <td>${esc(b.edisi)}</td>
        <td>${esc(b.stok)}</td>
        <td>
          <div class="btns">
            <button class="ghost btn-edit" data-id="${b.id}">Edit</button>
            <button class="del btn-hapus" data-id="${b.id}">Hapus</button>
          </div>
        </td>
      </tr>`;
  });
  $('isi').innerHTML = html;
}

// Tombol Edit & Hapus di tabel
$('isi').addEventListener('click', (e) => {
  const id = Number(e.target.dataset.id);
  if (e.target.classList.contains('btn-edit')) edit(id);
  if (e.target.classList.contains('btn-hapus')) tanyaHapus(id);
});

function kosongkan() {
  fields.forEach((f) => {
    $(f).value = '';
    $(f).disabled = false;
  });
  editId = null;
  $('formTitle').textContent = 'Tambah Buku Baru';
  $('batal').style.display = 'none';
}

// ===== CREATE & UPDATE =====
$('simpan').addEventListener('click', () => {
  const v = {};
  fields.forEach((f) => v[f] = $(f).value.trim());

  if (!v.judul || !v.penulis || v.stok === '') {
    pesan('Judul, penulis, dan stok wajib diisi.');
    return;
  }

  const tahunSekarang = new Date().getFullYear();
  if (v.tahun !== '' && (v.tahun.length !== 4 || Number(v.tahun) < 1000 || Number(v.tahun) > tahunSekarang)) {
    pesan('Tahun harus 4 digit, antara 1000 sampai ' + tahunSekarang + '.');
    return;
  }

  v.stok = Number(v.stok);

  if (editId === null) {
    // CREATE
    v.id = Date.now();
    buku.push(v);
    pesan('Buku berhasil ditambahkan.');
  } else {
    // UPDATE (stok & edisi saja)
    const b = buku.find((x) => x.id === editId);
    b.stok = v.stok;
    b.edisi = v.edisi;
    pesan('Data buku berhasil diperbarui.');
  }

  simpanData();
  kosongkan();
  tampil();
});

function edit(id) {
  const b = buku.find((x) => x.id === id);
  if (!b) return;

  fields.forEach((f) => $(f).value = b[f]);
  ['judul', 'penulis', 'penerbit', 'tahun'].forEach((f) => $(f).disabled = true);

  editId = id;
  $('formTitle').textContent = 'Update Stok / Edisi: ' + b.judul;
  $('batal').style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('batal').addEventListener('click', kosongkan);

// ===== DELETE =====
function tanyaHapus(id) {
  const b = buku.find((x) => x.id === id);
  if (!b) return;

  hapusId = id;
  $('konfirmTeks').textContent = 'Yakin hapus buku "' + b.judul + '"?';
  $('konfirm').classList.add('show');
}

$('yaHapus').addEventListener('click', () => {
  buku = buku.filter((x) => x.id !== hapusId);
  simpanData();
  tampil();
  $('konfirm').classList.remove('show');
  pesan('Buku berhasil dihapus.');
});

$('tidakHapus').addEventListener('click', () => {
  $('konfirm').classList.remove('show');
});

// ===== Cari =====
$('cari').addEventListener('input', tampil);

// ===== Jalankan =====
muat();
tampil();