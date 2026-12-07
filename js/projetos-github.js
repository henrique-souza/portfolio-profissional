const listaProjetos = document.querySelector("#lista-projetos");
const painelProjetos = document.querySelector("#painel-projetos");
const filtroProjetos = document.querySelector("#filtro-projetos");
const statusProjetos = document.querySelector("#status-projetos");
const tentarProjetos = document.querySelector("#tentar-projetos");

const usuarioGitHub = "henrique-souza";
const reposPorPagina = 100;
let repositorios = [];

function normalizarBusca(texto) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

function criarCartaoProjeto({ name, description, language, html_url }) {
  const cartao = document.createElement("li");
  cartao.className = "cartao cartao-github";

  const titulo = document.createElement("h3");
  titulo.textContent = name;

  const descricao = document.createElement("p");
  descricao.textContent = description || "Descrição não informada no GitHub.";

  const tecnologia = document.createElement("p");
  tecnologia.className = "linguagem-projeto";
  tecnologia.textContent = language || "Linguagem não informada";

  const link = document.createElement("a");
  link.href = html_url;
  link.textContent = "Ver repositório no GitHub";
  link.setAttribute("aria-label", `Ver ${name} no GitHub`);

  cartao.append(titulo, descricao, tecnologia, link);
  return cartao;
}

function exibirProjetos() {
  const termo = normalizarBusca(filtroProjetos.value);
  const encontrados = repositorios.filter(({ name, description, language }) => {
    return normalizarBusca([name, description, language].join(" ")).includes(
      termo,
    );
  });

  listaProjetos.replaceChildren(...encontrados.map(criarCartaoProjeto));

  if (encontrados.length === 0) {
    statusProjetos.textContent = repositorios.length
      ? "Nenhum projeto corresponde à busca."
      : "Este perfil ainda não tem repositórios públicos.";
    return;
  }

  const rotulo =
    encontrados.length === 1 ? "repositório exibido" : "repositórios exibidos";
  statusProjetos.textContent = `${encontrados.length} de ${repositorios.length} ${rotulo}.`;
}

async function carregarProjetos() {
  tentarProjetos.hidden = true;
  filtroProjetos.disabled = true;
  painelProjetos.setAttribute("aria-busy", "true");
  statusProjetos.textContent = "Carregando repositórios do GitHub…";

  const controle = new AbortController();
  const tempoLimite = setTimeout(() => controle.abort(), 12000);

  try {
    const recebidos = [];
    for (let pagina = 1; ; pagina++) {
      const url = new URL(
        `https://api.github.com/users/${usuarioGitHub}/repos`,
      );

      url.search = new URLSearchParams({
        type: "owner",
        sort: "updated",
        direction: "desc",
        per_page: reposPorPagina,
        page: pagina,
      });

      const resposta = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controle.signal,
      });

      if (
        resposta.status === 429 ||
        (resposta.status === 403 &&
          resposta.headers.get("x-ratelimit-remaining") === "0")
      ) {
        statusProjetos.textContent =
          "O GitHub atingiu o limite de consultas. Tente novamente mais tarde ou acesse o perfil.";
        tentarProjetos.hidden = false;
        return;
      }
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

      const lote = await resposta.json();
      recebidos.push(...lote);
      if (lote.length < reposPorPagina) break;
    }

    repositorios = recebidos;
    filtroProjetos.disabled = repositorios.length === 0;
    exibirProjetos();
  } catch {
    statusProjetos.textContent =
      "Não foi possível carregar os repositórios do GitHub. Tente novamente ou acesse o perfil.";
    tentarProjetos.hidden = false;
  } finally {
    clearTimeout(tempoLimite);
    painelProjetos.removeAttribute("aria-busy");
  }
}

filtroProjetos.addEventListener("input", exibirProjetos);
tentarProjetos.addEventListener("click", carregarProjetos);
carregarProjetos();
