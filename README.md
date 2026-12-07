# Portfólio profissional interativo

Portfólio de **Henrique Souza**, desenvolvido para a disciplina de Aplicações para Internet da Universidade Veiga de Almeida (UVA). A aplicação apresenta meu perfil como desenvolvedor back-end, meus interesses em tecnologia e meus repositórios públicos no GitHub.

## Funcionalidades

- **Projetos do GitHub** — Carrega os repositórios públicos de `henrique-souza` em ordem de atualização. Cada cartão exibe nome, descrição, linguagem principal e um link para o repositório. A busca filtra os cartões por nome, descrição ou linguagem enquanto você digita.
- **Consulta de CEP** — Valida o formato do CEP e consulta o ViaCEP para exibir logradouro, bairro, cidade e estado quando disponíveis.
- **Formulário de contato** — Valida nome, e-mail e mensagem. O contador acompanha a digitação até o limite de 500 caracteres. Uma janela confirma o preenchimento. A validação é local e os dados não são enviados.
- **Interface responsiva** — Organiza perfil, projetos, interesses, estudos e formulários em seções acessíveis pelo menu. A grade de cartões se adapta a telas de computador e celular.

## Tecnologias e organização

O projeto usa **HTML5** para estruturar as seções, **CSS3** para o layout responsivo e **JavaScript** para as interações e consultas externas.

| Arquivo ou pasta | Função |
| --- | --- |
| [`index.html`](index.html) | Página principal e estrutura dos formulários |
| [`css/`](css/) | Estilos gerais, da seção de projetos e da consulta de CEP |
| [`js/portfolio.js`](js/portfolio.js) | Janela de boas-vindas, contador e validação do contato |
| [`js/projetos-github.js`](js/projetos-github.js) | Consulta ao GitHub, criação dos cartões e filtro de projetos |
| [`js/consulta-cep.js`](js/consulta-cep.js) | Validação do CEP e exibição do endereço |
| [`imagens/`](imagens/) | Ilustração e ícone do site |

## Como executar

1. Baixe ou clone este repositório.
2. Abra a pasta no VS Code e execute o arquivo `index.html` com a extensão Live Server. Você também pode abrir o arquivo diretamente em um navegador moderno.
3. Use uma conexão com a internet para carregar os repositórios e consultar endereços.

A aplicação roda no navegador e dispensa instalação de dependências ou configuração de token.

## Como testar

1. Abra **Projetos**, busque por `ContosoPizza` e use o link do cartão para conferir o repositório no GitHub.
2. Em **Consulta de CEP**, use `01001-000` para localizar a Praça da Sé, em São Paulo. Depois, teste `123` para conferir a mensagem de formato inválido.
3. Em **Contato**, teste um e-mail inválido. Em seguida, corrija os campos, observe o contador durante a digitação e clique em **Validar mensagem**.
4. Reduza a largura da janela para conferir como o menu, os cartões e os formulários se adaptam a uma tela de celular.

## APIs e documentação

- **GitHub REST API** — O JavaScript usa `fetch()` para consultar `GET /users/henrique-souza/repos` e transformar a resposta JSON em cartões. A busca reutiliza os dados já carregados. [Documentação do GitHub](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)
- **ViaCEP** — Após validar e normalizar o CEP, a aplicação consulta `GET /ws/{cep}/json/` e apresenta os campos retornados. [Documentação do ViaCEP](https://viacep.com.br/)
- **Relatório acadêmico** — Explica a finalidade, o funcionamento e o atendimento aos requisitos da entrega. [Ler em PDF](Portfolio-profissional-interativo.pdf) · [Versão editável em Word](Portfolio-profissional-interativo.docx)
