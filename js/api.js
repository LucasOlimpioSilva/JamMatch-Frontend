
const API_URL = "http://127.0.0.1:5000";

// ==============================
// USUÁRIOS
// ==============================

async function buscarUsuarios(nome = "", instrumentoId = "") {
    const params = new URLSearchParams();

    if (nome) params.append("nome", nome);
    if (instrumentoId) params.append("instrumento_id", instrumentoId);

    const response = await fetch(`${API_URL}/usuarios?${params}`);

    if (!response.ok) {
        throw new Error("Erro ao buscar usuários.");
    }

    return await response.json();
}

async function buscarUsuarioPorId(id) {
    const response = await fetch(`${API_URL}/usuarios/${id}`);

    if (!response.ok) {
        throw new Error("Usuário não encontrado.");
    }

    return await response.json();
}

// ==============================
// INSTRUMENTOS
// ==============================

async function buscarInstrumentos(nome = "") {
    const params = new URLSearchParams();

    if (nome) params.append("nome", nome);

    const response = await fetch(`${API_URL}/instrumentos?${params}`);

    if (!response.ok) {
        throw new Error("Erro ao buscar instrumentos.");
    }

    return await response.json();
}

async function buscarInstrumentoPorId(id) {
    const response = await fetch(`${API_URL}/instrumentos/${id}`);

    if (!response.ok) {
        throw new Error("Instrumento não encontrado.");
    }

    return await response.json();
}

// ==============================
// BANDAS
// ==============================

async function buscarBandas(nome = "", instrumentoId = "") {
    const params = new URLSearchParams();

    if (nome) params.append("nome", nome);
    if (instrumentoId) params.append("instrumento_id", instrumentoId);

    const response = await fetch(`${API_URL}/bandas?${params}`);

    if (!response.ok) {
        throw new Error("Erro ao buscar bandas.");
    }

    return await response.json();
}

async function buscarBandaPorId(id) {
    const response = await fetch(`${API_URL}/bandas/${id}`);

    if (!response.ok) {
        throw new Error("Banda não encontrada.");
    }

    return await response.json();
}
