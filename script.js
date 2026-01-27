const CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLnw4xkPz5n_pkWVxf7F4LgWdOWPa0sS1tgbqaZalzic5wA_L8WpMrmPkKtnoVu6JJW7uaTAWaMT_i/pub?output=csv";

let dados = [];

/* =========================
   CARREGA A PLANILHA
========================= */
fetch(CSV_URL)
  .then(res => res.text())
  .then(text => {
    const linhas = text.split("\n");

    dados = linhas
      .map(l => l.split(","))
      .filter(c =>
        c.length === 4 &&          // precisa ter 4 colunas
        c[0].trim() !== "Data" &&  // ignora cabeçalho
        c[0].includes("/")         // garante que é data
      )
      .map(c => ({
        data: c[0].trim(),
        diaMotorista: c[1].trim(),
        noiteMotorista: c[2].trim(),
        folga: c[3].trim()
      }));

    mostrarHoje();
  })
  .catch(err => console.error("Erro ao carregar CSV:", err));

/* =========================
   MOSTRA QUEM TRABALHA HOJE
========================= */
function mostrarHoje() {
  const hoje = new Date().toLocaleDateString("pt-BR");
  const d = dados.find(x => x.data === hoje);

  document.getElementById("hojeDia").innerText = d ? d.diaMotorista : "---";
  document.getElementById("hojeNoite").innerText = d ? d.noiteMotorista : "---";
}

/* =========================
   LOGIN
========================= */
function login() {
  const motorista = document.getElementById("motorista").value;
  const senha = document.getElementById("senha").value;

  if (!motorista || senha !== "1234") {
    alert("Motorista ou senha inválidos");
    return;
  }

  document.getElementById("login").classList.add("hidden");
  document.getElementById("escala").classList.remove("hidden");

  document.getElementById("titulo").innerText = `Escala de ${motorista}`;

  const mes = new Date().toLocaleString("pt-BR", {
    month: "long",
    year: "numeric"
  });
  document.getElementById("mes").innerText = mes;

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  dados.forEach(d => {
    let turno = "💤 Folga";

    if (d.diaMotorista === motorista) turno = "☀️ Dia";
    if (d.noiteMotorista === motorista) turno = "🌙 Noite";

    const div = document.createElement("div");
    div.className = "dia";
    div.innerText = `${d.data} - ${turno}`;

    lista.appendChild(div);
  });
}

/* =========================
   LOGOUT
========================= */
function logout() {
  location.reload();
}

/* =========================
   MOSTRAR / OCULTAR SENHA
========================= */
document.getElementById("verSenha").onclick = () => {
  const s = document.getElementById("senha");
  s.type = s.type === "password" ? "text" : "password";
};

/* =========================
   MODO CLARO / ESCURO
========================= */
function toggleModo() {
  document.body.classList.toggle("dark");
}
