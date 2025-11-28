// Dados dos veículos do PHP
const VEICULOS_DATA = window.veiculosReserva || [];
let veiculoSelecionado = null;
let diasReserva = 0;

// Função para formatar moeda
function formatarMoeda(valor) {
    return parseFloat(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Função para calcular valor diário baseado no preço do veículo
function calcularValorDiario(preco) {
    const precoBase = parseFloat(preco);
    // Valor diário = 0.5% do preço do veículo (mínimo R$ 40)
    return Math.max(40, precoBase * 0.005);
}

// Carrega os veículos na grade
function carregarVeiculos() {
    const grid = document.getElementById('reserva-grid');
    grid.innerHTML = '';

    if (VEICULOS_DATA.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; padding:50px;">Nenhum veículo disponível para reserva.</p>';
        return;
    }

    VEICULOS_DATA.forEach(veiculo => {
        const valorDiario = calcularValorDiario(veiculo.preco);
        const imagemCapa = veiculo.foto ? `../../Images/${veiculo.foto}` : `../../Images/${veiculo.pasta || 'placeholder'}/1.webp`;
        
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <div class="img">
                <img src="${imagemCapa}" alt="${veiculo.marca} ${veiculo.modelo}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block'">
                <div class="placeholder">${veiculo.modelo.toUpperCase()}</div>
            </div>
            <h2>${veiculo.marca} ${veiculo.modelo}</h2>
            <p class="specs">• Ar condicionado • Direção elétrica • ${veiculo.ano} • ${veiculo.combustivel || 'Flex'}</p>
            <p class="preco">R$ <span class="valor-diario">${valorDiario.toFixed(0)}</span>/dia</p>
            <p class="total">Total: R$ <span class="valor-total">0</span></p>
            <button class="cta" onclick="abrirReserva('${veiculo.marca} ${veiculo.modelo}', ${valorDiario}, ${veiculo.id})">Reserve Agora</button>
        `;
        grid.appendChild(card);
    });
}

// Atualiza os totais quando as datas mudam
function atualizarTotais() {
    const dataRetirada = document.getElementById('dataRetirada').value;
    const dataDevolucao = document.getElementById('dataDevolucao').value;
    
    if (dataRetirada && dataDevolucao) {
        const inicio = new Date(dataRetirada);
        const fim = new Date(dataDevolucao);
        const diffTime = Math.abs(fim - inicio);
        diasReserva = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diasReserva > 0) {
            document.getElementById('diasSelecionados').textContent = `${diasReserva} dia(s) selecionado(s)`;
            
            // Atualiza todos os totais dos cards
            document.querySelectorAll('.card').forEach(card => {
                const valorDiario = parseFloat(card.querySelector('.valor-diario').textContent);
                const valorTotal = valorDiario * diasReserva;
                card.querySelector('.valor-total').textContent = valorTotal.toFixed(0);
            });
        } else {
            document.getElementById('diasSelecionados').textContent = 'Datas inválidas';
        }
    } else {
        document.getElementById('diasSelecionados').textContent = 'Selecione as datas';
        diasReserva = 0;
        document.querySelectorAll('.valor-total').forEach(el => el.textContent = '0');
    }
}

// Abre modal de reserva
function abrirReserva(nomeVeiculo, valorDiario, veiculoId) {
    if (diasReserva <= 0) {
        alert('Por favor, selecione as datas de retirada e devolução primeiro.');
        return;
    }

    veiculoSelecionado = { nome: nomeVeiculo, valorDiario, veiculoId };
    const valorTotal = valorDiario * diasReserva;
    
    document.getElementById('veiculoSelecionado').textContent = nomeVeiculo;
    document.getElementById('periodoReserva').textContent = `${diasReserva} dia(s) - ${document.getElementById('dataRetirada').value} a ${document.getElementById('dataDevolucao').value}`;
    document.getElementById('valorTotal').textContent = `Total: ${formatarMoeda(valorTotal)}`;
    
    document.getElementById('modalReserva').style.display = 'block';
}

// Fecha modal
function fecharModal() {
    document.getElementById('modalReserva').style.display = 'none';
}

// Fecha modal de sucesso
function fecharModalSucesso() {
    document.getElementById('modalSucesso').style.display = 'none';
    location.reload(); // Recarrega a página
}

// Envia reserva
function enviarReserva(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    formData.append('veiculo_id', veiculoSelecionado.veiculoId);
    formData.append('data_retirada', document.getElementById('dataRetirada').value);
    formData.append('data_devolucao', document.getElementById('dataDevolucao').value);
    formData.append('dias', diasReserva);
    formData.append('valor_total', veiculoSelecionado.valorDiario * diasReserva);
    
    fetch('processa_reserva.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.sucesso) {
            document.getElementById('codigoReserva').textContent = data.codigo || 'RES' + Date.now().toString().slice(-6);
            document.getElementById('modalReserva').style.display = 'none';
            document.getElementById('modalSucesso').style.display = 'block';
        } else {
            alert(data.mensagem || 'Erro ao processar reserva');
        }
    })
    .catch(() => alert('Erro ao enviar reserva'));
}

// Limpa as datas
function limparDatas() {
    document.getElementById('dataRetirada').value = '';
    document.getElementById('dataDevolucao').value = '';
    atualizarTotais();
}

// Máscara para CPF
function mascaraCPF(input) {
    let valor = input.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    input.value = valor;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    carregarVeiculos();
    
    // Define data mínima como hoje
    const hoje = new Date().toISOString().split('T')[0];
    const dataRetirada = document.getElementById('dataRetirada');
    const dataDevolucao = document.getElementById('dataDevolucao');
    
    if (dataRetirada && dataDevolucao) {
        dataRetirada.min = hoje;
        dataDevolucao.min = hoje;
        
        // Listeners para mudança de data
        dataRetirada.addEventListener('change', atualizarTotais);
        dataDevolucao.addEventListener('change', atualizarTotais);
    }
    
    // Máscara CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            mascaraCPF(this);
        });
    }
    
    // Fecha modal ao clicar fora
    window.addEventListener('click', (event) => {
        const modalReserva = document.getElementById('modalReserva');
        const modalSucesso = document.getElementById('modalSucesso');
        if (event.target === modalReserva) {
            fecharModal();
        }
        if (event.target === modalSucesso) {
            fecharModalSucesso();
        }
    });
});