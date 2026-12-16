# JamMatch Frontend

Interface web da plataforma **JamMatch**, desenvolvida como parte do projeto MVP da pós-graduação em Desenvolvimento Full Stack da PUC-Rio.

O JamMatch tem como objetivo conectar músicos e bandas, permitindo o cadastro de perfis, consulta de músicos e bandas e busca por instrumentos musicais.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API para comunicação com o backend

## Funcionalidades

- Consulta e listagem de músicos cadastrados.
- Consulta e listagem de bandas cadastradas.
- Busca por nome.
- Filtro por instrumento musical.
- Consulta de detalhes de músicos e bandas.
- Cadastro de novos músicos.
- Cadastro de novas bandas.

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

1. Clone o repositório.
2. Certifique-se de que o backend JamMatch-API esteja instalado e em execução.
3. Abra o arquivo `index.html` diretamente no navegador.

Não é necessário instalar dependências adicionais ou utilizar um servidor local para executar o frontend.

## Backend

O frontend utiliza a API JamMatch para consultar, cadastrar e apresentar os dados da plataforma.

Repositório: https://github.com/LucasOlimpioSilva/JamMatch-API

Documentação Swagger disponível na execução local do backend:

`http://127.0.0.1:5000/openapi`

## Projeto acadêmico

Desenvolvido para a disciplina de Desenvolvimento Full Stack Básico da pós-graduação em Desenvolvimento Full Stack da PUC-Rio.