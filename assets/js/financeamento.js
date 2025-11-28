// Dados dos veículos carregados do PHP
const CARROS_DATA = window.financiamentoData || [];
let veiculosFiltrados = [...CARROS_DATA];
let currentCarData = null;

// Controle de imagens 360°
let currentImageIndex = 1;
let totalImages = 1;
let imageBasePath = '';

function formatarMoeda(valor) {
    return parseFloat(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function carregarVeiculos() {
    const grid = document.getElementById('cars-grid');
    const countInfo = document.getElementById('car-count-info');
    grid.innerHTML = '';
    
    if (veiculosFiltrados.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; padding:50px;">Nenhum veículo encontrado para simulação.</p>';
        countInfo.textContent = 'Nenhum veículo encontrado';
        return;
    }
    
    countInfo.textContent = `Exibindo ${veiculosFiltrados.length} veículo(s) disponível(is) para financiamento`;

    veiculosFiltrados.forEach(veiculo => {
        const card = document.createElement('div');
        card.className = 'car-card';
        
        card.onclick = () => openCarPopup(veiculo);
        card.style.cursor = 'pointer';
        
        let imagemCapa = veiculo.foto ? `../../Images/${veiculo.foto}` : `../../Images/${veiculo.pasta}/1.webp`;
        let precoAntigo = formatarMoeda(parseFloat(veiculo.preco) * 1.25);
        
        card.innerHTML = `
            <img src="${imagemCapa}" alt="${veiculo.modelo}" class="vehicle-img" onerror="this.src='https://via.placeholder.com/320x200?text=Sem+Foto'">
            <h3>${veiculo.marca} ${veiculo.modelo}</h3>
            <div class="price-container">
                <span class="old-price">${precoAntigo}</span>
                <span class="new-price">${formatarMoeda(veiculo.preco)}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openCarPopup(carData) {
    currentCarData = carData;
    const popup = document.getElementById('car-popup');
    
    document.getElementById('popup-title').textContent = `${carData.marca} ${carData.modelo}`;
    document.getElementById('popup-model').textContent = carData.modelo;
    document.getElementById('popup-year').textContent = carData.ano;
    document.getElementById('popup-price').textContent = formatarMoeda(carData.preco);
    
    const precoDesconto = parseFloat(carData.preco) * 0.85;
    document.getElementById('debit-price').textContent = `Preço à vista: ${formatarMoeda(precoDesconto)}`;
    
    currentImageIndex = 1;
    totalImages = 31;
    imageBasePath = carData.pasta || carData.modelo.toLowerCase().replace(/\s+/g, '-');
    
    document.getElementById('current-img').textContent = currentImageIndex;
    document.getElementById('total-imgs').textContent = totalImages;
    
    const entradaMinima = parseFloat(carData.preco) * 0.10;
    document.getElementById('entradaValor').min = entradaMinima.toFixed(2);
    document.getElementById('entradaValor').value = entradaMinima.toFixed(0);

    updateCarImage();
    document.getElementById('resultado').style.display = 'none';
    
    document.querySelector('input[name="paymentType"][value="financing"]').checked = true;
    document.getElementById('hasTradeIn').checked = false;
    document.getElementById('trade-in-form').style.display = 'none';
    togglePaymentType();

    popup.style.display = 'flex';
}

function updateCarImage() {
    const imgElement = document.getElementById('popup-carimg');
    const imagePath = `../../Images/${imageBasePath}/${currentImageIndex}.webp`;
    
    imgElement.src = imagePath;
    imgElement.onerror = function() {
        this.src = currentCarData.foto ? `../../Images/${currentCarData.foto}` : `../../Images/${imageBasePath}/1.webp`;
    };
    
    document.getElementById('current-img').textContent = currentImageIndex;
}

function calcularFinanciamento() {
    if (!currentCarData) return alert('Selecione um veículo.');
    
    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;
    
    if (paymentType === 'debit') {
        const precoDesconto = parseFloat(currentCarData.preco) * 0.85;
        document.getElementById('parcelaMensal').textContent = `Pagamento à vista: ${formatarMoeda(precoDesconto)}`;
        document.getElementById('totalFinanciado').textContent = `Economia de 15%: ${formatarMoeda(parseFloat(currentCarData.preco) - precoDesconto)}`;
        document.getElementById('resultado').style.display = 'block';
        return;
    }

    const precoBase = parseFloat(currentCarData.preco);
    const entrada = parseFloat(document.getElementById('entradaValor').value);
    const taxaMensal = parseFloat(document.getElementById('taxaJuros').value) / 100;
    const prazo = parseInt(document.getElementById('tempoMeses').value);
    const entradaMinima = precoBase * 0.10;
    
    if (entrada < entradaMinima) {
        alert(`O valor de entrada deve ser de pelo menos ${formatarMoeda(entradaMinima)}.`);
        return;
    }

    const valorFinanciado = precoBase - entrada;
    const parcela = valorFinanciado * taxaMensal / (1 - Math.pow(1 + taxaMensal, -prazo));

    document.getElementById('parcelaMensal').textContent = formatarMoeda(parcela);
    document.getElementById('totalFinanciado').textContent = `Total Financiado: ${formatarMoeda(valorFinanciado)}`;
    document.getElementById('resultado').style.display = 'block';
}

function closeCarPopup() { 
    document.getElementById('car-popup').style.display = 'none'; 
}

function previousImage() {
    if (currentImageIndex > 1) {
        currentImageIndex--;
    } else {
        currentImageIndex = totalImages;
    }
    updateCarImage();
}

function nextImage() {
    if (currentImageIndex < totalImages) {
        currentImageIndex++;
    } else {
        currentImageIndex = 1;
    }
    updateCarImage();
}

async function purchaseCar() {
    if (!currentCarData) return alert('Selecione um veículo.');
    
    let nome, email, telefone;
    
    if (window.usuarioLogado) {
        nome = window.usuarioLogado.nome;
        email = window.usuarioLogado.email;
        telefone = window.usuarioLogado.telefone;
        
        if (!confirm(`Confirmar proposta para:\nNome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}`)) {
            return;
        }
    } else {
        nome = prompt('Nome:');
        email = prompt('E-mail:');
        telefone = prompt('Telefone:');
        
        if (!nome || !email) {
            alert('Nome e e-mail são obrigatórios!');
            return;
        }
    }
    
    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;
    const entrada = parseFloat(document.getElementById('entradaValor').value) || 0;
    const prazo = parseInt(document.getElementById('tempoMeses').value) || null;
    const taxa = parseFloat(document.getElementById('taxaJuros').value) || null;
    
    let valorTotal, valorParcela = null;
    
    if (paymentType === 'debit') {
        valorTotal = parseFloat(currentCarData.preco) * 0.85;
    } else {
        valorTotal = parseFloat(currentCarData.preco);
        if (prazo && taxa) {
            const valorFinanciado = valorTotal - entrada;
            const taxaMensal = taxa / 100;
            valorParcela = valorFinanciado * taxaMensal / (1 - Math.pow(1 + taxaMensal, -prazo));
        }
    }
    
    try {
        const formData = new FormData();
        formData.append('action', 'salvar_proposta');
        formData.append('veiculo_id', currentCarData.id);
        formData.append('cliente_nome', nome);
        formData.append('cliente_email', email);
        formData.append('cliente_telefone', telefone);
        formData.append('tipo_pagamento', paymentType);
        formData.append('valor_entrada', entrada);
        formData.append('prazo_meses', prazo);
        formData.append('taxa_juros', taxa);
        formData.append('valor_parcela', valorParcela);
        formData.append('valor_total', valorTotal);
        
        const response = await fetch('../../../financeamento.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert(`Proposta #${result.id} salva com sucesso! Nossa equipe entrará em contato.`);
        } else {
            alert('Erro: ' + result.error);
        }
    } catch (error) {
        alert('Erro ao enviar proposta: ' + error.message);
    }
}

function togglePaymentType() {
    const paymentType = document.querySelector('input[name="paymentType"]:checked').value;
    const financingSection = document.getElementById('financing-options');
    const debitPrice = document.getElementById('debit-price');
    const btnSimulate = document.getElementById('btn-simulate');
    
    if (paymentType === 'debit') {
        financingSection.style.display = 'none';
        debitPrice.style.display = 'block';
        btnSimulate.style.display = 'none';
    } else {
        financingSection.style.display = 'block';
        debitPrice.style.display = 'none';
        btnSimulate.style.display = 'inline-block';
    }
}

async function avaliarVeiculo() {
    const modelo = document.getElementById('tradeVehicleModel').value;
    const km = document.getElementById('tradeVehicleKm').value;
    const fotos = document.getElementById('tradeVehiclePhotos').files;
    
    if (!modelo || !km || fotos.length === 0) {
        alert('Por favor, preencha todos os campos e adicione pelo menos uma foto.');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('action', 'avaliar_veiculo');
        formData.append('modelo', modelo);
        formData.append('quilometragem', km);
        
        const response = await fetch('../../../financeamento.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            const valorEstimado = result.valor_estimado;
            
            document.getElementById('trade-value-result').innerHTML = `
                <strong>Avaliação Estimada:</strong> ${formatarMoeda(valorEstimado)}<br>
                <small>*Valor sujeito a inspeção presencial. Nossa equipe entrará em contato em até 24h.</small>
            `;
            document.getElementById('trade-value-result').style.display = 'block';
            
            document.getElementById('entradaValor').value = valorEstimado;
        } else {
            alert('Erro na avaliação: ' + result.error);
        }
    } catch (error) {
        alert('Erro ao avaliar veículo: ' + error.message);
    }
}

async function solicitarInspecao() {
    if (!currentCarData) return alert('Selecione um veículo.');
    
    const inspecaoInfo = `
RELATÓRIO DE INSPEÇÃO PRÉ-COMPRA

Veículo: ${currentCarData.marca} ${currentCarData.modelo} ${currentCarData.ano}
Preço: ${formatarMoeda(currentCarData.preco)}

Nossa inspeção inclui:
✓ Verificação completa do motor
✓ Sistema de freios e suspensão
✓ Parte elétrica e eletrônica
✓ Carroceria e pintura
✓ Documentação e histórico
✓ Teste de estrada

Tempo estimado: 2-3 horas
Custo: R$ 150,00 (deduzido do valor final se efetuar a compra)

Deseja agendar a inspeção?`;
    
    if (confirm(inspecaoInfo)) {
        let nome, email, telefone;
        
        if (window.usuarioLogado) {
            nome = window.usuarioLogado.nome;
            email = window.usuarioLogado.email;
            telefone = window.usuarioLogado.telefone;
        } else {
            nome = prompt('Nome:');
            email = prompt('E-mail:');
            telefone = prompt('Telefone:');
            if (!nome || !email) {
                alert('Nome e e-mail são obrigatórios!');
                return;
            }
        }
        
        const data = prompt('Data preferida (YYYY-MM-DD):');
        const hora = prompt('Horário preferido (HH:MM):');
        
        if (!data || !hora) {
            alert('Data e horário são obrigatórios!');
            return;
        }
        
        try {
            const formData = new FormData();
            formData.append('action', 'agendar_inspecao');
            formData.append('veiculo_id', currentCarData.id);
            formData.append('cliente_nome', nome);
            formData.append('cliente_email', email);
            formData.append('cliente_telefone', telefone);
            formData.append('data_agendada', data);
            formData.append('hora_agendada', hora);
            
            const response = await fetch('../../../financeamento.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert(`Inspeção #${result.id} agendada com sucesso! Nossa equipe entrará em contato.`);
            } else {
                alert('Erro: ' + result.error);
            }
        } catch (error) {
            alert('Erro ao agendar inspeção: ' + error.message);
        }
    }
}

function aplicarFiltros() {
    const filtroPreco = document.getElementById('filtroPreco').value;
    const filtroCategoria = document.getElementById('filtroCategoria').value;
    
    veiculosFiltrados = [...CARROS_DATA];
    
    if (filtroPreco) {
        if (filtroPreco === '0-50000') {
            veiculosFiltrados = veiculosFiltrados.filter(v => parseFloat(v.preco) <= 50000);
        } else if (filtroPreco === '50000-100000') {
            veiculosFiltrados = veiculosFiltrados.filter(v => parseFloat(v.preco) > 50000 && parseFloat(v.preco) <= 100000);
        } else if (filtroPreco === '100000-150000') {
            veiculosFiltrados = veiculosFiltrados.filter(v => parseFloat(v.preco) > 100000 && parseFloat(v.preco) <= 150000);
        } else if (filtroPreco === '150000+') {
            veiculosFiltrados = veiculosFiltrados.filter(v => parseFloat(v.preco) > 150000);
        }
    }
    
    if (filtroCategoria) {
        veiculosFiltrados = veiculosFiltrados.filter(v => {
            const tipo = (v.tipo || '').toLowerCase();
            const marca = (v.marca || '').toLowerCase();
            const modelo = (v.modelo || '').toLowerCase();
            const categoria = filtroCategoria.toLowerCase();
            
            switch(categoria) {
                case 'hatch':
                    return tipo.includes('hatch') || modelo.includes('hatch') || 
                           modelo.includes('polo') || modelo.includes('gol') || modelo.includes('onix');
                case 'sedan':
                    return tipo.includes('sedan') || modelo.includes('sedan') || 
                           modelo.includes('civic') || modelo.includes('corolla') || modelo.includes('jetta');
                case 'suv':
                    return tipo.includes('suv') || modelo.includes('suv') || 
                           modelo.includes('hr-v') || modelo.includes('tiguan') || modelo.includes('x4');
                case 'pickup':
                    return tipo.includes('pickup') || modelo.includes('pickup') || 
                           modelo.includes('amarok') || modelo.includes('hilux') || modelo.includes('ranger');
                case 'premium':
                    return marca.includes('bmw') || marca.includes('mercedes') || marca.includes('audi') || 
                           marca.includes('lexus') || marca.includes('volvo');
                default:
                    return tipo.includes(categoria) || marca.includes(categoria) || modelo.includes(categoria);
            }
        });
    }
    
    carregarVeiculos();
}

function limparFiltros() {
    document.getElementById('filtroPreco').value = '';
    document.getElementById('filtroCategoria').value = '';
    veiculosFiltrados = [...CARROS_DATA];
    carregarVeiculos();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    carregarVeiculos();
    
    // Payment type listeners
    const paymentRadios = document.querySelectorAll('input[name="paymentType"]');
    if (paymentRadios.length > 0) {
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', togglePaymentType);
        });
    }
    
    // Trade-in toggle
    const hasTradeIn = document.getElementById('hasTradeIn');
    if (hasTradeIn) {
        hasTradeIn.addEventListener('change', function() {
            const tradeForm = document.getElementById('trade-in-form');
            tradeForm.style.display = this.checked ? 'block' : 'none';
        });
    }
    
    // Keyboard navigation for modal
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('car-popup');
        if (modal && modal.style.display === 'flex') {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                previousImage();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextImage();
            } else if (e.key === 'Escape') {
                closeCarPopup();
            }
        }
    });
});