# JamMatch Frontend

Interface web do **JamMatch**, um protótipo de plataforma desenvolvido como parte do projeto MVP da pós-graduação em Desenvolvimento Full Stack da PUC-Rio.

O JamMatch tem como proposta conectar músicos e bandas, facilitando a descoberta de novos parceiros musicais por meio de perfis, instrumentos e localização.

Este projeto representa a primeira versão funcional da plataforma, com foco na implementação das funcionalidades essenciais de cadastro, consulta e pesquisa.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bootstrap 5
- Fetch API para comunicação com o backend
- API de Localidades do IBGE para consulta de estados e municípios

## Funcionalidades implementadas

### Cadastro
- Cadastro de músicos, com nome, e-mail, senha, biografia, localização e instrumentos.
- Cadastro de bandas, com nome, descrição, localização, instrumentos e identificação do músico responsável.
- Seleção de múltiplos instrumentos musicais.
- Seleção de estados e municípios brasileiros.
- Exibição de mensagens de sucesso e erros retornados pela API.

### Consulta e pesquisa
- Listagem de músicos cadastrados.
- Listagem de bandas cadastradas.
- Busca por nome.
- Filtro por instrumento musical.
- Consulta individual de músicos por ID.
- Consulta individual de bandas por ID.

## Estrutura do projeto

```text
JamMatch-Frontend/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── api.js
│   └── app.js
├── assets/
│   └── images/
└── README.md
```

## Como executar

1. Clone este repositório.
2. Certifique-se de que o backend JamMatch-API esteja instalado e em execução.
3. Abra o arquivo `index.html` diretamente no navegador.

Não é necessário instalar dependências adicionais, utilizar um servidor local ou configurar ferramentas de desenvolvimento para executar o frontend.

**Importante:** o backend deve estar disponível em `http://127.0.0.1:5000`, conforme configurado em `js/api.js`.

## Backend

O frontend consome a API REST JamMatch para realizar operações de cadastro, consulta e pesquisa de músicos e bandas.

- Repositório: https://github.com/LucasOlimpioSilva/JamMatch-API
- Documentação Swagger: `http://127.0.0.1:5000/openapi`

## Projeto acadêmico

Protótipo desenvolvido para a disciplina de Desenvolvimento Full Stack Básico da pós-graduação em Desenvolvimento Full Stack da PUC-Rio.

**Versão:** MVP 1.0 — Protótipo acadêmico.