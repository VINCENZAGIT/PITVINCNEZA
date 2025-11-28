<?php include __DIR__ . '/../partials/header.php'; ?>

<link rel="stylesheet" href="../../assets/css/catalogo.css">

<div id="catalog-hero">
    <p data-pt="Explore nossa coleção exclusiva de veículos premium" data-en="Explore our exclusive collection of premium vehicles">Explore nossa coleção exclusiva de veículos premium</p>
</div>

<div id="filters">
    <select id="filter-marca"><option value="">Todas as Marcas</option></select>
    <select id="filter-combustivel"><option value="">Combustível</option></select>
    <select id="filter-cambio"><option value="">Câmbio</option></select>
    <input type="number" id="filter-ano" placeholder="Ano">
    <button onclick="aplicarFiltros()">Filtrar</button>
    <button onclick="limparFiltros()">Limpar</button>
</div>

<div id="vehicles-grid"></div>

<div id="modal">
    <div id="modal-content">
        <span id="modal-close" onclick="fecharModal()">&times;</span>
        <div id="modal-360">
            <img id="modal-img" src="">
        </div>
        <div id="modal-info">
            <h2 id="modal-title"></h2>
            <div class="specs-grid">
                <div class="spec-box"><div class="spec-label">Marca</div><div class="spec-value" id="spec-marca"></div></div>
                <div class="spec-box"><div class="spec-label">Ano</div><div class="spec-value" id="spec-ano"></div></div>
                <div class="spec-box"><div class="spec-label">Combustível</div><div class="spec-value" id="spec-combustivel"></div></div>
                <div class="spec-box"><div class="spec-label">Câmbio</div><div class="spec-value" id="spec-cambio"></div></div>
                <div class="spec-box"><div class="spec-label">Preço</div><div class="spec-value" id="spec-preco"></div></div>
            </div>
        </div>
    </div>
</div>

<script>
    console.log('Dados do PHP:', <?php echo json_encode($listaVeiculos ?? []); ?>);
    window.veiculosData = <?php echo json_encode($listaVeiculos ?? []); ?>;
</script>
<script src="../../assets/js/catalogo.js"></script>

<?php include __DIR__ . '/../partials/footer.php'; ?>