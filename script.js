const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLnw4xkPz5n_pkWVxf7F4LgWdOWPa0sS1tgbqaZalzic5wA_L8WpMrmPkKtnoVu6JJW7uaTAWaMT_i/pub?output=csv";

let dados = [];

/* CARREGAR PLANILHA */
fetch(CSV_URL)
  .then(r => r.text())
  .then(text => {
    dados = text.split("\n")
      .map(l => l.split(","))
      .filter(c =>
        c.length === 4 &&
        c[0] !== "Data" &&
        c[0].includes("/")
      )
      .map(c => ({
        data: c[0].trim(),
        dia: c[1].trim(),
        noite: c[2].trim(),
        folga: c[3].trim()
      }));

    mostrarHoje();
  });

/* HOJE */
function mostrarHoje() {
  const hoje = new Date().toLocaleDateString("pt-BR");
  const d = dados.find(x => x.data === hoje);

  document.getElementById("hojeDia").innerText = d ? d.dia : "---";
  document.getElementById("hojeNoite").innerText = d ? d.noite : "---";
}

/* LOGIN */
function login() {
  const motorista = motoristaEl.value;
  const senha = senhaEl.value;

  if (!motorista || senha !== "1234") {
    alert("Dados inválidos");
    return;
  }

  localStorage.setItem("motorista", motorista);

  loginEl.classList.add("hidden");
  escalaEl.classList.remove("hidden");

  tituloEl.innerText = `Escala de ${motorista}`;

  mesEl.innerText = new Date().toLocaleString("pt-BR", {
    month: "long",
    year: "numeric"
  });

  listaEl.innerHTML = "";

  const hoje = new Date().toLocaleDateString("pt-BR");

  dados.forEach(d => {
    let turno = "💤 Folga";
    let classe = "dia-folga";

    if (d.dia === motorista) {
      turno = "☀️ Dia";
      classe = "dia-dia";
    }
    if (d.noite === motorista) {
      turno = "🌙 Noite";
      classe = "dia-noite";
    }

    const div = document.createElement("div");
    div.className = `dia ${classe} ${d.data === hoje ? "hoje" : ""}`;
    div.innerText = `${d.data} - ${turno}`;
    listaEl.appendChild(div);

    if (d.data === hoje) {
      avisoHoje.innerText = `Hoje você trabalha: ${turno}`;
    }
  });
}

/* LOGOUT */
function logout() {
  localStorage.clear();
  location.reload();
}

/* SENHA */
verSenha.onclick = () => {
  senhaEl.type = senhaEl.type === "password" ? "text" : "password";
};

/* MODO ESCURO */
function toggleModo() {
  document.body.classList.toggle("dark");
  localStorage.setItem("dark", document.body.classList.contains("dark"));
}

/* AUTO */
const loginEl = document.getElementById("login");
const escalaEl = document.getElementById("escala");
const motoristaEl = document.getElementById("motorista");
const senhaEl = document.getElementById("senha");
const listaEl = document.getElementById("lista");
const tituloEl = document.getElementById("titulo");
const mesEl = document.getElementById("mes");
const avisoHoje = document.getElementById("avisoHoje");

if (localStorage.getItem("dark")) {
  document.body.classList.add("dark");
}

const ultimo = localStorage.getItem("motorista");
if (ultimo) motoristaEl.value = ultimo;

function baixarEscala() {
  window.print();
}
