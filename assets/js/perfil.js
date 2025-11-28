
const USUARIO_DATA = {
    id: window.usuarioId || 0,
    nome: window.usuarioNome || "",
    email: window.usuarioEmail || "",
    telefone: window.usuarioTelefone || "",
    data_nascimento: window.usuarioDataNascimento || ""
};

let campoEditando = null;

function editarCampo(campo) {
    if (campoEditando && campoEditando !== campo) {
        cancelarEdicao(campoEditando);
    }

    const display = document.getElementById(campo + '-display');
    const input = document.getElementById(campo + '-input');
    const editIcon = display.parentElement.querySelector('.edit-icon');

    display.style.display = 'none';
    input.style.display = 'block';
    input.focus();
    editIcon.className = 'fa-solid fa-check edit-icon confirm-icon';
    editIcon.onclick = () => confirmarEdicao(campo);

    campoEditando = campo;
}

function confirmarEdicao(campo) {
    const display = document.getElementById(campo + '-display');
    const input = document.getElementById(campo + '-input');
    const editIcon = display.parentElement.querySelector('.edit-icon');

    let novoValor = input.value;
    
    if (campo === 'nascimento') {
        const data = new Date(novoValor);
        display.textContent = data.toLocaleDateString('pt-BR');
    } else {
        display.textContent = novoValor;
    }

    display.style.display = 'inline';
    input.style.display = 'none';
    editIcon.className = 'fa-solid fa-pen edit-icon';
    editIcon.onclick = () => editarCampo(campo);

    campoEditando = null;
}

function cancelarEdicao(campo) {
    const display = document.getElementById(campo + '-display');
    const input = document.getElementById(campo + '-input');
    const editIcon = display.parentElement.querySelector('.edit-icon');

    display.style.display = 'inline';
    input.style.display = 'none';
    editIcon.className = 'fa-solid fa-pen edit-icon';
    editIcon.onclick = () => editarCampo(campo);

    input.value = USUARIO_DATA[campo] || input.defaultValue;
}

function salvarPerfil() {
    const dadosAtualizados = {
        nome: document.getElementById('nome-input').value || USUARIO_DATA.nome,
        email: document.getElementById('email-input').value || USUARIO_DATA.email,
        telefone: document.getElementById('telefone-input').value || USUARIO_DATA.telefone,
        data_nascimento: document.getElementById('nascimento-input').value || USUARIO_DATA.data_nascimento,
        emails_promocionais: document.getElementById('emails-promocionais').checked,
        tipos_email: Array.from(document.querySelectorAll('input[name="tipos-email"]:checked')).map(cb => cb.value)
    };

    console.log('Dados a enviar:', dadosAtualizados);
    
    fetch('../../../conta.php?acao=salvar_perfil', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(dadosAtualizados)
    })
    .then(response => {
        console.log('Response status:', response.status);
        return response.text();
    })
    .then(text => {
        console.log('Response text:', text);
        try {
            const data = JSON.parse(text);
            alert(data.mensagem);
            if (data.sucesso) {
                location.reload();
            }
        } catch (e) {
            console.error('Erro ao parsear JSON:', e);
            alert('Erro na resposta do servidor');
        }
    })
    .catch(error => {
        console.error('Erro na requisição:', error);
        alert('Erro ao salvar perfil');
    });
}

function alterarSenha() {
    const senhaAtual = prompt('Digite sua senha atual:');
    if (!senhaAtual) return;
    
    const novaSenha = prompt('Digite a nova senha (mínimo 6 caracteres):');
    if (!novaSenha) return;
    
    const confirmarSenha = prompt('Confirme a nova senha:');
    if (!confirmarSenha) return;
    
    fetch('../../../conta.php?acao=alterar_senha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `senha_atual=${encodeURIComponent(senhaAtual)}&nova_senha=${encodeURIComponent(novaSenha)}&confirmar_senha=${encodeURIComponent(confirmarSenha)}`
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensagem);
        if (data.sucesso) {
            
        }
    })
    .catch(() => alert('Erro ao alterar senha'));
}

function enviarFeedback() {
    const texto = document.getElementById('feedback-texto').value.trim();
    const tipo = document.getElementById('feedback-tipo').value;
    
    if (!texto) {
        alert('Por favor, escreva sua mensagem antes de enviar.');
        return;
    }
    
    fetch('../../../conta.php?acao=enviar_feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `feedback_texto=${encodeURIComponent(texto)}&feedback_tipo=${encodeURIComponent(tipo)}`
    })
    .then(response => response.text())
    .then(text => {
        console.log('Response:', text);
        try {
            const data = JSON.parse(text);
            alert(data.mensagem);
            if (data.sucesso) {
                document.getElementById('feedback-texto').value = '';
            }
        } catch (e) {
            alert('Erro na resposta do servidor');
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao enviar feedback');
    });
}


document.addEventListener('DOMContentLoaded', function() {
    
    const emailsPromocional = document.getElementById('emails-promocionais');
    if (emailsPromocional) {
        emailsPromocional.addEventListener('change', function() {
            const tiposSection = document.getElementById('tipos-email-section');
            const checkboxes = document.querySelectorAll('input[name="tipos-email"]');
            
            if (this.checked) {
                tiposSection.style.opacity = '1';
                tiposSection.style.pointerEvents = 'auto';
            } else {
                tiposSection.style.opacity = '0.5';
                tiposSection.style.pointerEvents = 'none';
                checkboxes.forEach(cb => cb.checked = false);
            }
        });
    }

  
    const fotoContainer = document.getElementById('foto-container');
    const uploadFoto = document.getElementById('upload-foto');
    const fotoPerfil = document.getElementById('foto-perfil');
    
    if (fotoContainer && uploadFoto && fotoPerfil) {
        fotoContainer.addEventListener('click', function() {
            uploadFoto.click();
        });

        uploadFoto.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    fotoPerfil.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});