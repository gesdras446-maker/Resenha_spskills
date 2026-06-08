function switchTab(nome) {
      document.querySelectorAll('.tab').forEach((btn, i) => {
      btn.classList.toggle('active', ['cep', 'posts'][i] === nome);
    });
    document.querySelectorAll('.panel').forEach(painel => {
      painel.classList.toggle('active', painel.id === 'panel-' + nome);
    });
  }

  function mostrar(id) { document.getElementById(id).classList.add('visible'); }
  function ocultar(id) { document.getElementById(id).classList.remove('visible'); }
 

  async function buscarCEP() {
    const cep = document.getElementById('cep').value.trim();
 

    ocultar('cep-result');
    ocultar('cep-error');

    if (cep.length !== 8) {
      document.getElementById('cep-error').textContent = '⚠ Digite exatamente 8 números, sem traços.';
      mostrar('cep-error');
      return;
    }
 

    mostrar('cep-loading');
 
    try {

      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
 
      const dados = await resposta.json();
 
      ocultar('cep-loading');
 

      if (dados.erro) {
        document.getElementById('cep-error').textContent = '✕ CEP não encontrado. Verifique os números digitados.';
        mostrar('cep-error');
        return;
      }
 

      document.getElementById('logradouro').innerText = dados.logradouro || '—';
      document.getElementById('bairro').innerText     = dados.bairro     || '—';
      document.getElementById('cidade').innerText     = dados.localidade || '—';
      document.getElementById('estado').innerText     = dados.uf         || '—';
 
      mostrar('cep-result');
 
    } catch (erro) {

      ocultar('cep-loading');
      document.getElementById('cep-error').textContent = '✕ Erro na requisição. Verifique sua conexão com a internet.';
      mostrar('cep-error');
      console.error('Erro na requisição:', erro);
    }
  }

  let totalPostsCarregados = 0;
 
  async function carregarPost() {
    const idAleatorio = Math.floor(Math.random() * 100) + 1;
 
    ocultar('post-result');
    ocultar('post-error');
 
    mostrar('post-loading');
 
    try {
      const resposta = await fetch(`https://jsonplaceholder.typicode.com/posts/${idAleatorio}`);
 
  
      const dados = await resposta.json();
 
      ocultar('post-loading');

      document.getElementById('post-numero').innerText = `POST #${dados.id}`;
      document.getElementById('post-title').innerText  = dados.title;
      document.getElementById('post-body').innerText   = dados.body;
 
  
      totalPostsCarregados++;
      document.getElementById('post-counter').innerText =
        `Posts carregados nesta sessão: ${totalPostsCarregados}`;
 
      mostrar('post-result');
 
    } catch (erro) {
      ocultar('post-loading');
      document.getElementById('post-error').textContent = '✕ Erro ao carregar o post. Verifique sua conexão.';
      mostrar('post-error');
      console.error('Erro na requisição:', erro);
    }
  }