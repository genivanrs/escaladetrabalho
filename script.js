/* ============================
   LINK BASE DA PLANILHA (SEU)
============================ */

const CSV_BASE =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLnw4xkPz5n_pkWVxf7F4LgWdOWPa0sS1tgbqaZalzic5wA_L8WpMrmPkKtnoVu6JJW7uaTAWaMT_i/pub?output=csv&gid=";

/* ============================
   GIDS DAS ABAS (MESES)
============================ */

const GIDS = {
  janeiro: 332114771,
  fevereiro: 852768546,
  marco: 361509763,
  abril: 109074767,
  maio: 243469289,
  junho: 429681370,
  julho: 1266364130,
  agosto: 1190109477,
  setembro: 1200948451,
  outubro: 1402023896,
  novembro: 880281626,
  dezembro: 1217539109
};

const MESES = [
  "janeiro","fevereiro","marco","abril","maio","junho",
  "julho","agosto","setembro","outubro","novembro","dezembro"
];

/* ============================
   VARIÁVEIS GLOBAIS
============================ */

let dados = [];
let mesIndex = new Date().getMonth(); // mês atual
let motoristaAtual = "";

/* ============================
   UTIL
============================ */

function getCSVUrl(mes) {
  return CSV_BASE + GIDS[mes];
}

/* ============================
   CARREGAR MÊS
============================ */

function carregarMes() {
  const mes = MESES[mesIndex];
  const url = getCSVUrl(mes);

  fetch(url)
    .then(res => res.text())
    .then(text => {
      const linhas = text.split("\n").slice(1);

      dados = linhas
        .map(l => {
          const c = l.split(",");
          return {
            data: c[0]?.trim(),
            dia: c[1]?.trim(),
            noite: c[2]?.trim(),
            folga: c[3]?.trim()
          };
        })
        .filter(d => d.data); // remove lixo

      atualizarTituloMes();
      mostrarHoje();

      if (motoristaAtual) {
        gerarEscala(motoristaAtual);
      }
    })
    .catch(() => {
      alert("Erro ao carregar a planilha do mês");
    });
}

/* ============================
   CONTROLE DE MÊS
============================ */

function mesAnterior() {
  mesIndex = (mesIndex + 11) % 12;
  carregarMes();
}

function mesProximo() {
  mesIndex = (mesIndex + 1) % 12;
  carregarMes();
}

function atualizarTituloMes() {
  const data = new Date(new Date().getFullYear(), mesIndex);
  const nomeMes = data.toLocaleString("pt-BR", {
    month: "long",
    year: "numeric"
  });

  document.getElementById("mes").innerText = nomeMes;
}

/* ============================
   MOSTRAR QUEM TRABALHA HOJE
============================ */

function mostrarHoje() {
  const hoje = new Date().toLocaleDateString("pt-BR");
  const d = dados.find(x => x.data === hoje);

  document.getElementById("hojeDia").innerText = d ? d.dia : "---";
  document.getElementById("hojeNoite").innerText = d ? d.noite : "---";
}

/* ============================
   LOGIN
============================ */

function login() {
  const motorista = document.getElementById("motorista").value;
  const senha = document.getElementById("senha").value;

  if (!motorista || senha !== "1234") {
    alert("Motorista ou senha inválidos");
    return;
  }

  motoristaAtual = motorista;

  document.getElementById("login").classList.add("hidden");
  document.getElementById("escala").classList.remove("hidden");

  document.getElementById("titulo").innerText = "Escala de " + motorista;

  gerarEscala(motorista);
}

/* ============================
   GERAR ESCALA DO MOTORISTA
============================ */

function gerarEscala(motorista) {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  dados.forEach(d => {
    let turno = "💤 Folga";

    if (d.dia === motorista) turno = "☀️ Dia";
    else if (d.noite === motorista) turno = "🌙 Noite";

    const div = document.createElement("div");
    div.className = "dia";
    div.textContent = `${d.data} - ${turno}`;
    lista.appendChild(div);
  });
}

/* ============================
   OUTROS
============================ */

function logout() {
  location.reload();
}

function baixarPDF() {
  window.print();
}

document.getElementById("verSenha").onclick = () => {
  const s = document.getElementById("senha");
  s.type = s.type === "password" ? "text" : "password";
};

function toggleModo() {
  document.body.classList.toggle("dark");
}

/* ============================
   PWA
============================ */

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

/* ============================
   INICIAR
============================ */

carregarMes();
