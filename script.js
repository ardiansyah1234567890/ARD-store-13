let akunData = JSON.parse(localStorage.getItem("akunData")) || {};

function pilihGame(game) {
  const container = document.getElementById("akun-container");
  container.innerHTML = "";

  if (!akunData[game] || akunData[game].length === 0) {
    container.innerHTML = `<p class="empty-stock">Stock akun sedang habis, tunggu saja admin restock akun🙏</p>`;
    return;
  }

  akunData[game].forEach((akun, index) => {
    const card = document.createElement("div");
    card.className = "akun-card";
    card.innerHTML = `
      <img src="${akun.foto[0]}" alt="${akun.nama}">
      <h3>${akun.nama}</h3>
      <p>${akun.harga}</p>
      <button onclick="lihatDetail('${game}', ${index})">Lihat Detail</button>
      <button onclick="beliSekarang('${game}', ${index})">Beli Sekarang</button>
      <button onclick="tanyaAdmin('${game}', ${index})">Tanya Admin</button>
    `;
    container.appendChild(card);
  });
}

function lihatDetail(game, index) {
  const akun = akunData[game][index];
  alert(`Nama: ${akun.nama}\nHarga: ${akun.harga}\nDeskripsi: ${akun.deskripsi}`);
}

function beliSekarang(game, index) {
  const akun = akunData[game][index];
  const url = `https://wa.me/6281578960657?text=Saya ingin membeli akun: ${akun.nama} (${window.location.origin})`;
  window.open(url, "_blank");
}

function tanyaAdmin(game, index) {
  const akun = akunData[game][index];
  const url = `https://wa.me/6281578960657?text=Halo admin, saya ingin bertanya tentang akun: ${akun.nama} (${window.location.origin})`;
  window.open(url, "_blank");
}
