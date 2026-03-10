function salvarUsuario() {
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').value;
    const usuario = {
        nome: nome,
        idade: idade
    };
    // Salva o usuário no localstorage
    const usuarios = buscarUsuarios();
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    document.getElementById('nome').value = '';
    document.getElementById('idade').value = '';

    carregarUsuarios();
}

function buscarUsuarios() {
    const items = localStorage.getItem('usuarios');
    return items ? JSON.parse(items) : [];
}

function carregarUsuarios() {
    const ul = document.getElementById('lista');

    const usuarios = buscarUsuarios();

    usuarios.forEach(usuario => {
        const li = document.createElement('li');
        li.textContent = `Nome: ${usuario. nome}, Idade: ${usuario. idade}`;
        ul.appendChild(li);

    });
}

    window.onload = carregarUsuarios;
