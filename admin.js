const USERNAME = "admin";
const PASSWORD = "12345";

let akunData = JSON.parse(localStorage.getItem("akunData")) || { ff: [], ml: [] };

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === USERNAME && pass === PASSWORD) {
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("admin-panel").classList.remove("hidden");
    renderAdminAkun();
  } else {
    document.getElementById("login-error").textContent = "Username atau password salah!";
  }
}

function tambahAkun() {
  const game = document.getElementById("game-select").value;
  const nama = document.getElementById("akun-nama").value;
  const harga = document.getElementById("akun-harga").value;
  const deskripsi = document.getElementById("akun-deskripsi").value;
  const fotoInput = document.getElementById("akun-foto");

  let fotoArr = [];
  for (let file of fotoInput.files) {
    fotoArr.push(URL.createObjectURL(file));
  }

  if (!akunData[game]) akunData[game] = [];
  akunData[game].push({ nama, harga, deskripsi, foto: fotoArr });

  localStorage.setItem("akunData", JSON.stringify(akunData));
  renderAdminAkun();
}

function hapusAkun(game, index) {
  akunData[game].splice(index, 1);
  localStorage.setItem("akunData", JSON.stringify(akunData));
  renderAdminAkun();
}

function renderAdminAkun() {
  const game = document.getElementById("game-select").value;
  const container = document.getElementById("admin-akun-container");
  container.innerHTML = "";

  if (!akunData[game] || akunData[game].length === 0) {
    container.innerHTML = `<p class="empty-stock">Belum ada akun ditambahkan.</p>`;
    return;
  }

  akunData[game].forEach((akun, index) => {
    const card = document.createElement("div");
    card.className = "akun-card";
    card.innerHTML = `
      <img src="${akun.foto[0]}" alt="${akun.nama}">
      <h3>${akun.nama}</h3>
      <p>${akun.harga}</p>
      <button onclick="hapusAkun('${game}', ${index})">Hapus Akun</button>
    `;
    container.appendChild(card);
  });
}
