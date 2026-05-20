// =============================================
// Autenticação e header dinâmico
// =============================================

function atualizarHeader() {
    const autenticado = localStorage.getItem('autenticado') === 'true';
    const loginUsuario = localStorage.getItem('login') || '';
    const areaUsuario = document.getElementById('area-usuario');
    if (!areaUsuario) return;

    if (autenticado && loginUsuario) {
        areaUsuario.innerHTML = `
            <a href="cadastro.html" id="link-usuario">
                <img src="imgs/avatar.svg" alt="Foto do usuário" id="foto-usuario">
                <span id="nome-usuario">${loginUsuario}</span>
            </a>
            <button id="btn-logout" onclick="logout()">Sair</button>
        `;
    } else {
        areaUsuario.innerHTML = `<span id="nao-autenticado">Usuário não autenticado</span>`;
    }
}

function logout() {
    localStorage.removeItem('autenticado');
    localStorage.removeItem('login');
    window.location.href = 'index.html';
}

// =============================================
// Página de Login
// =============================================

function autenticar() {
    const login = document.getElementById('login');
    const senha = document.getElementById('senha');

    if (!login || !senha) return;

    const loginVal = login.value.trim();
    const senhaVal = senha.value.trim();

    if (!loginVal || !senhaVal) {
        alert('Preencha os campos Login e Senha!');
        return;
    }

    localStorage.setItem('login', loginVal);
    localStorage.setItem('autenticado', 'true');
    window.location.href = 'index.html';
}

// =============================================
// Página de Cadastro — tema custom/default
// =============================================

function alterarTema(valor) {
    const labels = document.querySelectorAll('.form-cadastro label');
    const inputs = document.querySelectorAll('.form-cadastro input, .form-cadastro select, .form-cadastro textarea');

    if (valor === 'custom') {
        labels.forEach(l => l.style.fontFamily = '"Courier New", Courier, monospace');
        inputs.forEach(i => {
            i.style.backgroundColor = '#2a0a4a';
            i.style.color = '#e0aaff';
            i.style.borderColor = '#9d4edd';
        });
    } else {
        labels.forEach(l => l.style.fontFamily = '');
        inputs.forEach(i => {
            i.style.backgroundColor = '';
            i.style.color = '';
            i.style.borderColor = '';
        });
    }
}

// =============================================
// Init
// =============================================

document.addEventListener('DOMContentLoaded', function () {
    atualizarHeader();

    // Bind botão autenticar
    const btnAutenticar = document.getElementById('btn-autenticar');
    if (btnAutenticar) {
        btnAutenticar.addEventListener('click', autenticar);
    }

    // Bind radio tema (cadastro)
    const radios = document.querySelectorAll('input[name="tema"]');
    radios.forEach(r => r.addEventListener('change', function () {
        alterarTema(this.value);
    }));
});
