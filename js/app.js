
// ==============================
// ELEMENTOS DO DOM
// ==============================

const listaUsuarios = document.getElementById("lista-usuarios");
const listaBandas = document.getElementById("lista-bandas");
const formCadastrarUsuario = document.getElementById("form-cadastrar-usuario");
const formCadastrarBanda = document.getElementById("form-cadastrar-banda");
const feedbackCadastroUsuario = document.getElementById("feedback-cadastro-usuario");
const feedbackCadastroBanda = document.getElementById("feedback-cadastro-banda");
const selectNovoUsuarioEstado = document.getElementById("novo-usuario-estado");
const selectNovoUsuarioCidade = document.getElementById("novo-usuario-cidade");
const selectNovaBandaEstado = document.getElementById("nova-banda-estado");
const selectNovaBandaCidade = document.getElementById("nova-banda-cidade");

const selectUsuarioInstrumento = document.getElementById("usuario-instrumento");
const selectBandaInstrumento = document.getElementById("banda-instrumento");
const selectNovoUsuarioInstrumentos = document.getElementById("novo-usuario-instrumentos");
const selectNovaBandaInstrumentos = document.getElementById("nova-banda-instrumentos");


// ==============================
// FUNÇÕES AUXILIARES
// ==============================

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    if (texto !== undefined && texto !== null) {
        elemento.textContent = texto;
    }

    return elemento;
}

function exibirMensagem(container, mensagem, tipo = "info") {
    container.innerHTML = "";

    const alerta = criarElemento(
        "div",
        `alert alert-${tipo}`,
        mensagem
    );

    container.appendChild(alerta);
}

function criarCard(titulo, informacoes) {
    const coluna = criarElemento("div", "col-md-6 col-lg-4");
    const card = criarElemento("div", "card h-100 shadow-sm");
    const corpo = criarElemento("div", "card-body");

    corpo.appendChild(criarElemento("h5", "card-title", titulo));

    informacoes.forEach(informacao => {
        if (informacao.valor !== undefined &&
            informacao.valor !== null &&
            informacao.valor !== "") {

            const paragrafo = criarElemento(
                "p",
                "card-text mb-2",
                `${informacao.rotulo}: ${informacao.valor}`
            );

            corpo.appendChild(paragrafo);
        }
    });

    card.appendChild(corpo);
    coluna.appendChild(card);

    return coluna;
}

function formatarInstrumentos(instrumentos) {
    if (!instrumentos || instrumentos.length === 0) {
        return "Não informado";
    }

    return instrumentos
        .map(instrumento => instrumento.nome)
        .join(", ");
}

function obterInstrumentosSelecionados(container) {
    const checkboxes = container.querySelectorAll(
        'input[type="checkbox"]:checked'
    );

    return Array.from(checkboxes).map(
        checkbox => Number(checkbox.value)
    );
}

// ==============================
// LOCALIZAÇÃO - API DO IBGE
// ==============================

const IBGE_URL = "https://servicodados.ibge.gov.br/api/v1/localidades";

async function carregarEstados() {
    try {
        const response = await fetch(`${IBGE_URL}/estados`);

        if (!response.ok) {
            throw new Error("Erro ao buscar estados.");
        }

        const estados = await response.json();

        estados.sort((a, b) => a.nome.localeCompare(b.nome));

        preencherSelectEstados(selectNovoUsuarioEstado, estados);
        preencherSelectEstados(selectNovaBandaEstado, estados);

    } catch (erro) {
        console.error("Erro ao carregar estados:", erro);
    }
}

function preencherSelectEstados(select, estados) {
    estados.forEach(estado => {
        const opcao = document.createElement("option");

        opcao.value = estado.sigla;
        opcao.textContent = estado.nome;

        select.appendChild(opcao);
    });
}

async function carregarMunicipios(uf, selectCidade) {
    selectCidade.innerHTML = '<option value="">Carregando municípios...</option>';
    selectCidade.disabled = true;

    try {
        const response = await fetch(`${IBGE_URL}/estados/${uf}/municipios`);

        if (!response.ok) {
            throw new Error("Erro ao buscar municípios.");
        }

        const municipios = await response.json();

        selectCidade.innerHTML = '<option value="">Selecione uma cidade</option>';

        municipios.forEach(municipio => {
            const opcao = document.createElement("option");

            opcao.value = municipio.nome;
            opcao.textContent = municipio.nome;

            selectCidade.appendChild(opcao);
        });

        selectCidade.disabled = false;

    } catch (erro) {
        console.error("Erro ao carregar municípios:", erro);
        selectCidade.innerHTML = '<option value="">Erro ao carregar municípios</option>';
    }
}

// ==============================
// RENDERIZAÇÃO DOS USUÁRIOS
// ==============================

function renderizarUsuarios(usuarios) {
    listaUsuarios.innerHTML = "";

    if (usuarios.length === 0) {
        exibirMensagem(listaUsuarios, "Nenhum usuário encontrado.");
        return;
    }

    usuarios.forEach(usuario => {
        const card = criarCard(usuario.nome, [
            { rotulo: "ID", valor: usuario.id },
            { rotulo: "E-mail", valor: usuario.email },
            { rotulo: "Biografia", valor: usuario.biografia },
            { rotulo: "Cidade", valor: usuario.cidade },
            { rotulo: "Estado", valor: usuario.estado },
            {
                rotulo: "Instrumentos",
                valor: formatarInstrumentos(usuario.instrumentos)
            }
        ]);

        listaUsuarios.appendChild(card);
    });
}


// ==============================
// RENDERIZAÇÃO DAS BANDAS
// ==============================

function renderizarBandas(bandas) {
    listaBandas.innerHTML = "";

    if (bandas.length === 0) {
        exibirMensagem(listaBandas, "Nenhuma banda encontrada.");
        return;
    }

    bandas.forEach(banda => {
        const card = criarCard(banda.nome, [
            { rotulo: "ID", valor: banda.id },
            { rotulo: "Descrição", valor: banda.descricao },
            { rotulo: "Cidade", valor: banda.cidade },
            { rotulo: "Estado", valor: banda.estado },
            { rotulo: "Data de criação", valor: banda.data_criacao },
            { rotulo: "ID do criador", valor: banda.usuario_id },
            {
                rotulo: "Instrumentos",
                valor: formatarInstrumentos(banda.instrumentos)
            }
        ]);

        listaBandas.appendChild(card);
    });
}


// ==============================
// CARREGAMENTO DOS INSTRUMENTOS
// ==============================

function preencherSelectInstrumentos(select, instrumentos) {
    instrumentos.forEach(instrumento => {
        const opcao = document.createElement("option");

        opcao.value = instrumento.id;
        opcao.textContent = instrumento.nome;

        select.appendChild(opcao);
    });
}

function preencherCheckboxInstrumentos(container, instrumentos) {
    container.innerHTML = "";

    instrumentos.forEach(instrumento => {
        const item = document.createElement("div");
        item.className = "form-check";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "form-check-input";
        checkbox.value = instrumento.id;
        checkbox.id = `${container.id}-${instrumento.id}`;

        const label = document.createElement("label");
        label.className = "form-check-label";
        label.htmlFor = checkbox.id;
        label.textContent = instrumento.nome;

        item.appendChild(checkbox);
        item.appendChild(label);

        container.appendChild(item);
    });
}

async function carregarInstrumentos() {
    try {
        const instrumentos = await buscarInstrumentos();

        preencherSelectInstrumentos(
            selectUsuarioInstrumento,
            instrumentos
        );

        preencherSelectInstrumentos(
            selectBandaInstrumento,
            instrumentos
        );

        preencherCheckboxInstrumentos(
            selectNovoUsuarioInstrumentos,
            instrumentos
        );

        preencherCheckboxInstrumentos(
            selectNovaBandaInstrumentos,
            instrumentos
        );

    } catch (erro) {
        console.error(erro);

        exibirMensagem(
            listaUsuarios,
            "Não foi possível carregar os instrumentos.",
            "danger"
        );
    }
}


// ==============================
// CONSULTA DE INSTRUMENTO POR ID
// ==============================

async function consultarInstrumentoSelecionado(select) {
    const instrumentoId = select.value;

    if (!instrumentoId) {
        return;
    }

    try {
        const instrumento = await buscarInstrumentoPorId(instrumentoId);

        console.log("Instrumento selecionado:", instrumento);

    } catch (erro) {
        console.error(erro);
    }
}

selectUsuarioInstrumento.addEventListener("change", () => {
    consultarInstrumentoSelecionado(selectUsuarioInstrumento);
});

selectBandaInstrumento.addEventListener("change", () => {
    consultarInstrumentoSelecionado(selectBandaInstrumento);
});


// ==============================
// CARREGAMENTO INICIAL
// ==============================

async function carregarDadosIniciais() {
    try {
        const usuarios = await buscarUsuarios();
        renderizarUsuarios(usuarios);
    } catch (erro) {
        exibirMensagem(
            listaUsuarios,
            erro.message,
            "danger"
        );
    }

    try {
        const bandas = await buscarBandas();
        renderizarBandas(bandas);
    } catch (erro) {
        exibirMensagem(
            listaBandas,
            erro.message,
            "danger"
        );
    }

    await carregarInstrumentos();
}


// ==============================
// EVENTOS DOS FORMULÁRIOS
// ==============================

formCadastrarUsuario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const instrumentosSelecionados = obterInstrumentosSelecionados(
    selectNovoUsuarioInstrumentos
    );

    const dados = {
        nome: document.getElementById("novo-usuario-nome").value,
        email: document.getElementById("novo-usuario-email").value,
        senha: document.getElementById("novo-usuario-senha").value,
        biografia: document.getElementById("novo-usuario-biografia").value || null,
        cidade: document.getElementById("novo-usuario-cidade").value || null,
        estado: document.getElementById("novo-usuario-estado").value || null,
        instrumentos: instrumentosSelecionados
    };

    try {
        const usuario = await criarUsuario(dados);

        exibirMensagem(
            feedbackCadastroUsuario,
            `Músico(a) ${usuario.nome} cadastrado(a) com sucesso!`,
            "success"
        );

        formCadastrarUsuario.reset();

        const usuarios = await buscarUsuarios();
        renderizarUsuarios(usuarios);

    } catch (erro) {
        console.error(erro);

        exibirMensagem(
            feedbackCadastroUsuario,
            erro.message,
            "danger"
        );
    }
});

// Usuário
selectNovoUsuarioEstado.addEventListener("change", () => {
    const uf = selectNovoUsuarioEstado.value;

    if (uf) {
        carregarMunicipios(uf, selectNovoUsuarioCidade);
    }
});

// Buscar usuários

document.getElementById("form-buscar-usuarios")
    .addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("usuario-nome").value;
        const instrumentoId = selectUsuarioInstrumento.value;

        try {
            const usuarios = await buscarUsuarios(nome, instrumentoId);
            renderizarUsuarios(usuarios);
        } catch (erro) {
            exibirMensagem(listaUsuarios, erro.message, "danger");
        }
    });


// Consultar usuário por ID

document.getElementById("form-usuario-id")
    .addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const id = document.getElementById("usuario-id").value;

        try {
            const usuario = await buscarUsuarioPorId(id);
            renderizarUsuarios([usuario]);
        } catch (erro) {
            exibirMensagem(listaUsuarios, erro.message, "danger");
        }
    });


// Buscar bandas

formCadastrarBanda.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const instrumentosSelecionados = obterInstrumentosSelecionados(
        selectNovaBandaInstrumentos
    );

    const dados = {
        nome: document.getElementById("nova-banda-nome").value,
        descricao: document.getElementById("nova-banda-descricao").value || null,
        cidade: selectNovaBandaCidade.value || null,
        estado: selectNovaBandaEstado.value || null,
        usuario_id: Number(document.getElementById("nova-banda-usuario").value),
        instrumentos: instrumentosSelecionados
    };

    try {
        const banda = await criarBanda(dados);

        exibirMensagem(
            feedbackCadastroBanda,
            `Banda ${banda.nome} cadastrada com sucesso!`,
            "success"
        );

        formCadastrarBanda.reset();

        const bandas = await buscarBandas();
        renderizarBandas(bandas);

    } catch (erro) {
        console.error(erro);
        exibirMensagem(feedbackCadastroBanda, erro.message, "danger");
    }
});

document.getElementById("form-buscar-bandas")
    .addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const nome = document.getElementById("banda-nome").value;
        const instrumentoId = selectBandaInstrumento.value;

        try {
            const bandas = await buscarBandas(nome, instrumentoId);
            renderizarBandas(bandas);
        } catch (erro) {
            exibirMensagem(listaBandas, erro.message, "danger");
        }
    });

// Banda
selectNovaBandaEstado.addEventListener("change", () => {
    const uf = selectNovaBandaEstado.value;

    if (uf) {
        carregarMunicipios(uf, selectNovaBandaCidade);
    }
});

// Consultar banda por ID

document.getElementById("form-banda-id")
    .addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const id = document.getElementById("banda-id").value;

        try {
            const banda = await buscarBandaPorId(id);
            renderizarBandas([banda]);
        } catch (erro) {
            exibirMensagem(listaBandas, erro.message, "danger");
        }
    });


// ==============================
// INICIALIZAÇÃO
// ==============================

carregarDadosIniciais();
carregarEstados();
