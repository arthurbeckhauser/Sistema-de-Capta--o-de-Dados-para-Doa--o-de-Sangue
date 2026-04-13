const doadores = [];

const form = document.getElementById('doacaoSangue');
const resultado = document.getElementById('resultado');

function validarNome(nome) {
  const partes = nome.trim().split(/\s+/);
  return partes.length >= 2 && partes.every(p => p.length > 0);
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarTelefone(telefone) {
  return /^\d+$/.test(telefone.replace(/[\s\(\)\-]/g, ''));
}

function mostrarErro(campo, mensagem) {
  const input = document.getElementById(campo);
  let erro = document.getElementById('erro-' + campo);
  if (!erro) {
    erro = document.createElement('span');
    erro.id = 'erro-' + campo;
    erro.style.cssText = 'color:#c0392b;font-size:12px;display:block;margin-top:4px;';
    input.parentNode.insertBefore(erro, input.nextSibling);
  }
  erro.textContent = mensagem;
  input.style.borderColor = '#c0392b';
}

function limparErro(campo) {
  const input = document.getElementById(campo);
  const erro = document.getElementById('erro-' + campo);
  if (erro) erro.textContent = '';
  input.style.borderColor = '';
}

function limparTodosErros() {
  ['nome','email','idade','peso','tipoSanguineo','telefone','cidade','estado']
    .forEach(limparErro);
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  limparTodosErros();

  const nome        = document.getElementById('nome').value.trim();
  const email       = document.getElementById('email').value.trim();
  const idade       = Number(document.getElementById('idade').value);
  const peso        = Number(document.getElementById('peso').value);
  const tipoSanguineo = document.getElementById('tipoSanguineo').value;
  const telefone    = document.getElementById('telefone').value.trim();
  const cidade      = document.getElementById('cidade').value.trim();
  const estado      = document.getElementById('estado').value.trim();

  let valido = true;

  if (!nome) {
    mostrarErro('nome', 'Nome é obrigatório.');
    valido = false;
  } else if (!validarNome(nome)) {
    mostrarErro('nome', 'Informe nome e sobrenome.');
    valido = false;
  }

  if (!email) {
    mostrarErro('email', 'E-mail é obrigatório.');
    valido = false;
  } else if (!validarEmail(email)) {
    mostrarErro('email', 'Formato de e-mail inválido.');
    valido = false;
  }

  if (!document.getElementById('idade').value) {
    mostrarErro('idade', 'Idade é obrigatória.');
    valido = false;
  } else if (idade < 16) {
    mostrarErro('idade', 'Idade mínima para doação é 16 anos.');
    valido = false;
  }

  if (!document.getElementById('peso').value) {
    mostrarErro('peso', 'Peso é obrigatório.');
    valido = false;
  } else if (peso < 50) {
    mostrarErro('peso', 'Peso mínimo para doação é 50 kg.');
    valido = false;
  }

  if (!tipoSanguineo) {
    mostrarErro('tipoSanguineo', 'Selecione o tipo sanguíneo.');
    valido = false;
  }

  if (!telefone) {
    mostrarErro('telefone', 'Telefone é obrigatório.');
    valido = false;
  } else if (!validarTelefone(telefone)) {
    mostrarErro('telefone', 'Telefone deve conter apenas números.');
    valido = false;
  }

  if (!cidade) {
    mostrarErro('cidade', 'Cidade é obrigatória.');
    valido = false;
  }

  if (!estado) {
    mostrarErro('estado', 'Estado é obrigatório.');
    valido = false;
  }

  if (!valido) return;

  const doador = { nome, email, idade, peso, tipoSanguineo, telefone, cidade, estado };
  doadores.push(doador);
  console.log('Doadores cadastrados:', doadores);

  resultado.style.display = 'block';
  resultado.innerHTML = `
    <h3>Cadastro realizado com sucesso!</h3>
    <p><strong>Nome:</strong> ${doador.nome}</p>
    <p><strong>E-mail:</strong> ${doador.email}</p>
    <p><strong>Idade:</strong> ${doador.idade} anos</p>
    <p><strong>Peso:</strong> ${doador.peso} kg</p>
    <p><strong>Tipo sanguíneo:</strong> ${doador.tipoSanguineo}</p>
    <p><strong>Telefone:</strong> ${doador.telefone}</p>
    <p><strong>Cidade:</strong> ${doador.cidade}</p>
    <p><strong>Estado:</strong> ${doador.estado}</p>
    <p style="margin-top:12px;color:#666;font-size:13px;">Total de doadores cadastrados: <strong>${doadores.length}</strong></p>
  `;

  form.reset();
});