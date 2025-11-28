// Dados dos veículos carregados do PHP
const veiculos = window.veiculosData || [];

// Processar dados dos veículos
veiculos.forEach(v => {
    v.totalImagens = v.total_imagens ? parseInt(v.total_imagens) : 1;

    if(!isNaN(v.preco)) {
        v.preco = parseFloat(v.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    
    if(!v.pasta) {
        v.pasta = v.marca.toLowerCase() + '-' + v.modelo.toLowerCase().replace(/ /g, '-');
    }
});

let veiculosFiltrados = [...veiculos];
let veiculoAtual = null;
let imagemAtual = 1;
let isDragging = false;
let startX = 0;

const EXTENSAO_FOTOS = '.webp';

function carregarVeiculos() {
    const grid = document.getElementById('vehicles-grid');
    grid.innerHTML = '';

    if(veiculosFiltrados.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; padding:50px;">Nenhum veículo encontrado com esses filtros.</p>';
        return;
    }

    veiculosFiltrados.forEach(veiculo => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';
        card.onclick = () => abrirModal(veiculo);
        
        let imagemCapa = veiculo.foto ? (veiculo.foto.startsWith('../../Images/') ? veiculo.foto : '../../Images/' + veiculo.foto) : ('../../Images/' + (veiculo.pasta || 'placeholder') + '/1.webp');
        
        card.innerHTML = `
            <img class="vehicle-img" src="${imagemCapa}" alt="${veiculo.modelo}" onerror="this.src='https://via.placeholder.com/300x200?text=Sem+Foto'">
            <div class="vehicle-info">
                <div class="vehicle-brand">${veiculo.marca}</div>
                <div class="vehicle-model">${veiculo.modelo}</div>
                <div class="vehicle-specs">
                    <span>${veiculo.ano}</span>
                    <span>${veiculo.combustivel}</span>
                    <span>${veiculo.cambio}</span>
                </div>
                <div class="vehicle-price">${veiculo.preco}</div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function carregarFiltros() {
    const marcas = [...new Set(veiculos.map(v => v.marca))];
    const combustiveis = [...new Set(veiculos.map(v => v.combustivel))];
    const cambios = [...new Set(veiculos.map(v => v.cambio))];

    const filterMarca = document.getElementById('filter-marca');
    const filterCombustivel = document.getElementById('filter-combustivel');
    const filterCambio = document.getElementById('filter-cambio');

    filterMarca.innerHTML = '<option value="">Todas as Marcas</option>';
    filterCombustivel.innerHTML = '<option value="">Combustível</option>';
    filterCambio.innerHTML = '<option value="">Câmbio</option>';

    marcas.forEach(marca => {
        const option = document.createElement('option');
        option.value = marca;
        option.textContent = marca;
        filterMarca.appendChild(option);
    });

    combustiveis.forEach(combustivel => {
        const option = document.createElement('option');
        option.value = combustivel;
        option.textContent = combustivel;
        filterCombustivel.appendChild(option);
    });

    cambios.forEach(cambio => {
        const option = document.createElement('option');
        option.value = cambio;
        option.textContent = cambio;
        filterCambio.appendChild(option);
    });
}

function aplicarFiltros() {
    const marca = document.getElementById('filter-marca').value;
    const combustivel = document.getElementById('filter-combustivel').value;
    const cambio = document.getElementById('filter-cambio').value;
    const ano = document.getElementById('filter-ano').value;

    veiculosFiltrados = veiculos.filter(veiculo => {
        return (!marca || veiculo.marca === marca) &&
               (!combustivel || veiculo.combustivel === combustivel) &&
               (!cambio || veiculo.cambio === cambio) &&
               (!ano || veiculo.ano.toString() === ano);
    });

    carregarVeiculos();
}

function limparFiltros() {
    document.getElementById('filter-marca').value = '';
    document.getElementById('filter-combustivel').value = '';
    document.getElementById('filter-cambio').value = '';
    document.getElementById('filter-ano').value = '';
    veiculosFiltrados = [...veiculos];
    carregarVeiculos();
}

function abrirModal(veiculo) {
    veiculoAtual = veiculo;
    imagemAtual = 1;
    
    document.getElementById('modal-title').textContent = `${veiculo.marca} ${veiculo.modelo}`;
    document.getElementById('spec-marca').textContent = veiculo.marca;
    document.getElementById('spec-ano').textContent = veiculo.ano;
    document.getElementById('spec-combustivel').textContent = veiculo.combustivel;
    document.getElementById('spec-cambio').textContent = veiculo.cambio;
    document.getElementById('spec-preco').textContent = veiculo.preco;
    
    atualizarImagem360();
    document.getElementById('modal').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

function atualizarImagem360() {
    if (veiculoAtual) {
        let caminhoImagem;
        if(veiculoAtual.totalImagens > 1) {
            caminhoImagem = `../../Images/${veiculoAtual.pasta || 'placeholder'}/${imagemAtual}.webp`;
        } else {
            caminhoImagem = veiculoAtual.foto ? (veiculoAtual.foto.startsWith('../../Images/') ? veiculoAtual.foto : '../../Images/' + veiculoAtual.foto) : 'https://via.placeholder.com/800x400?text=Sem+360';
        }
        
        document.getElementById('modal-img').src = caminhoImagem;
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    carregarFiltros();
    carregarVeiculos();
    
    // Modal 360 drag functionality
    const modal360 = document.getElementById('modal-360');
    if (modal360) {
        modal360.addEventListener('mousedown', (e) => {
            if(veiculoAtual && veiculoAtual.totalImagens > 1) {
                isDragging = true;
                startX = e.clientX;
            }
        });
    }

    document.addEventListener('mousemove', (e) => {
        if (isDragging && veiculoAtual) {
            const deltaX = e.clientX - startX;
            if (Math.abs(deltaX) > 10) {
                if (deltaX > 0) {
                    imagemAtual = imagemAtual < veiculoAtual.totalImagens ? imagemAtual + 1 : 1;
                } else {
                    imagemAtual = imagemAtual > 1 ? imagemAtual - 1 : veiculoAtual.totalImagens;
                }
                atualizarImagem360();
                startX = e.clientX;
            }
        }
    });

    document.addEventListener('mouseup', () => { 
        isDragging = false; 
    });

    // Close modal when clicking outside
    const modal = document.getElementById('modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.id === 'modal') { 
                fecharModal(); 
            }
        });
    }
});