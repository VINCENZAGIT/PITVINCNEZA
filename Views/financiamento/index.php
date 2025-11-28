<?php include __DIR__ . '/../partials/header.php'; ?>

<link rel="stylesheet" href="../../assets/css/financeamento.css">

<main class="container">
    <section class="hero-section">
        <h2>Financiamento Facilitado</h2>
        <p>Realize o sonho do carro próprio com taxas especiais, entrada facilitada e parcelas que cabem no seu orçamento</p>
    </section>

    <section class="filtros">
        <div class="filtro-grupo">
            <label>Faixa de Preço:</label>
            <select id="filtroPreco">
                <option value="">Todos os preços</option>
                <option value="0-50000">Até R$ 50.000</option>
                <option value="50000-100000">R$ 50.000 - R$ 100.000</option>
                <option value="100000-150000">R$ 100.000 - R$ 150.000</option>
                <option value="150000+">Acima de R$ 150.000</option>
            </select>
        </div>
        <div class="filtro-grupo">
            <label>Categoria:</label>
            <select id="filtroCategoria">
                <option value="">Todas as categorias</option>
                <option value="hatch">Hatch</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="pickup">Pickup</option>
                <option value="premium">Premium</option>
            </select>
        </div>
        <button class="btn-filtrar" onclick="aplicarFiltros()">Filtrar</button>
        <button class="btn-limpar" onclick="limparFiltros()">Limpar</button>
    </section>

    <section id="cars-grid" class="cars-grid">
    </section>

    <section id="pagination" class="pagination">
        <p id="car-count-info" style="color: #666; font-style: italic;"></p>
    </section>

    <div id="car-popup" class="modal">
        <div class="modal-content popup-content" style="max-width: 1200px; width: 95%;">
            <span class="close popup-close" onclick="closeCarPopup()">&times;</span>
            <h2 id="popup-title" style="text-align: center; margin-bottom: 30px;">Simular Financiamento</h2>
            
            <div class="popup-layout" style="gap: 40px;">
                <div class="popup-car-360">
                    <div class="image-container" style="margin-bottom: 20px; height: 450px;">
                        <img id="popup-carimg" class="popup-carimg" src="" alt="Veículo" style="height: 450px; width: 100%; object-fit: cover;">
                        <div class="image-controls">
                            <button onclick="previousImage()" class="img-btn">◀</button>
                            <span class="image-counter"><span id="current-img">1</span>/<span id="total-imgs">1</span></span>
                            <button onclick="nextImage()" class="img-btn">▶</button>
                        </div>
                        <div class="drag-hint">Use as setas ou teclado (← →) para navegar</div>
                    </div>
                </div>
                
                <div class="popup-info">
                    <div class="popup-specs" style="margin-bottom: 25px;">
                        <h3 style="margin-bottom: 15px;">Especificações</h3>
                        <div class="spec-grid">
                            <div class="spec-item" style="padding: 12px 0;">
                                <span class="spec-label">Modelo:</span>
                                <span id="popup-model" class="spec-value"></span>
                            </div>
                            <div class="spec-item" style="padding: 12px 0;">
                                <span class="spec-label">Ano:</span>
                                <span id="popup-year" class="spec-value"></span>
                            </div>
                            <div class="spec-item" style="padding: 12px 0;">
                                <span class="spec-label">Combustível:</span>
                                <span id="popup-fuel" class="spec-value">Flex</span>
                            </div>
                            <div class="spec-item" style="padding: 12px 0;">
                                <span class="spec-label">Câmbio:</span>
                                <span id="popup-transmission" class="spec-value">Automático</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="popup-purchase">
                        <h3 style="margin-bottom: 20px;">Opções de Financiamento</h3>
                        <div class="price-highlight" style="margin-bottom: 25px;">
                            <span class="price-label">À vista:</span>
                            <span id="popup-price" class="price-value"></span>
                        </div>
                        
                        <div class="payment-options" style="margin-bottom: 25px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                            <h4 style="margin: 0 0 15px; color: #2c3e50;">Formas de Pagamento</h4>
                            <div class="payment-option" style="margin-bottom: 15px;">
                                <label style="display: flex; align-items: center; cursor: pointer;">
                                    <input type="radio" name="paymentType" value="financing" checked style="margin-right: 10px;">
                                    <span>Financiamento</span>
                                </label>
                            </div>
                            <div class="payment-option" style="margin-bottom: 15px;">
                                <label style="display: flex; align-items: center; cursor: pointer;">
                                    <input type="radio" name="paymentType" value="debit" style="margin-right: 10px;">
                                    <span style="color: #27ae60; font-weight: bold;">Débito à vista (15% desconto)</span>
                                </label>
                                <div id="debit-price" style="margin-left: 25px; color: #27ae60; font-size: 1.2em; display: none;"></div>
                            </div>
                        </div>
                        
                        <div class="vehicle-trade-section" style="margin-bottom: 25px; padding: 15px; background: #fff3cd; border-radius: 8px; border: 1px solid #ffeaa7;">
                            <h4 style="margin: 0 0 15px; color: #856404;">Tem um veículo para dar de entrada?</h4>
                            <label style="display: flex; align-items: center; cursor: pointer; margin-bottom: 15px;">
                                <input type="checkbox" id="hasTradeIn" style="margin-right: 10px;">
                                <span>Sim, quero avaliar meu veículo</span>
                            </label>
                            <div id="trade-in-form" style="display: none;">
                                <div style="margin-bottom: 15px;">
                                    <label style="display: block; margin-bottom: 5px;">Marca/Modelo do seu veículo:</label>
                                    <input type="text" id="tradeVehicleModel" placeholder="Ex: Honda Civic 2018" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                                </div>
                                <div style="margin-bottom: 15px;">
                                    <label style="display: block; margin-bottom: 5px;">Quilometragem:</label>
                                    <input type="number" id="tradeVehicleKm" placeholder="Ex: 50000" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                                </div>
                                <div style="margin-bottom: 15px;">
                                    <label style="display: block; margin-bottom: 5px;">Fotos do veículo (múltiplas):</label>
                                    <input type="file" id="tradeVehiclePhotos" multiple accept="image/*" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                                </div>
                                <button type="button" onclick="avaliarVeiculo()" style="background: #ffc107; color: #212529; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">Solicitar Avaliação</button>
                                <div id="trade-value-result" style="margin-top: 15px; display: none; padding: 10px; background: #d4edda; border-radius: 4px; color: #155724;"></div>
                            </div>
                        </div>
                        
                        <form id="simulation-form" onsubmit="event.preventDefault(); calcularFinanciamento();" style="margin-bottom: 20px;">
                            <div id="financing-options" class="financing-section">
                                <div class="filtro-grupo" style="margin-bottom: 20px;">
                                    <label for="entradaValor" style="margin-bottom: 8px; display: block;">Valor de Entrada:</label>
                                    <input type="number" id="entradaValor" value="0" min="0" required style="padding: 12px 14px; border: 2px solid #e1e8ed; border-radius: 12px; font-size: 14px; width: 100%; box-sizing: border-box;">
                                </div>

                                <div class="filtro-grupo" style="margin-bottom: 20px;">
                                    <label for="tempoMeses" style="margin-bottom: 8px; display: block;">Prazo (Meses):</label>
                                    <select id="tempoMeses" required style="padding: 12px 14px; border: 2px solid #e1e8ed; border-radius: 12px; font-size: 14px; width: 100%; background: white; box-sizing: border-box;">
                                        <option value="12">12x</option>
                                        <option value="24">24x</option>
                                        <option value="36">36x</option>
                                        <option value="48">48x</option>
                                        <option value="60">60x</option>
                                    </select>
                                </div>

                                <div class="filtro-grupo" style="margin-bottom: 25px;">
                                    <label for="taxaJuros" style="margin-bottom: 8px; display: block;">Taxa de Juros (% a.m.):</label>
                                    <input type="number" id="taxaJuros" value="1.5" step="0.01" min="0.5" required style="padding: 12px 14px; border: 2px solid #e1e8ed; border-radius: 12px; font-size: 14px; width: 100%; box-sizing: border-box;">
                                </div>
                            
                            <div class="purchase-actions" style="margin-bottom: 20px;">
                                <button type="submit" id="btn-simulate" class="btn-simulate" style="margin-right: 10px;">Simular Financiamento</button>
                                <button type="button" class="btn-purchase" onclick="purchaseCar()">Solicitar Proposta</button>
                                <button type="button" class="btn-inspection" onclick="solicitarInspecao()" style="background: #17a2b8; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-left: 10px;">Relatório de Inspeção</button>
                            </div>
                        </form>
                        
                        <div id="resultado" style="margin-top: 20px; display: none; background: linear-gradient(135deg, #e8f5e8, #f0f8f0); padding: 15px; border-radius: 8px;">
                            <h3 style="margin: 0 0 10px; color: #2c3e50;">Resultado da Simulação</h3>
                            <p id="parcelaMensal" style="font-size: 1.5em; color: #27ae60; margin: 5px 0;">Parcela: R$ 0,00</p>
                            <p id="totalFinanciado" style="font-size: 1em; color: #666; margin: 5px 0;">Total Financiado: R$ 0,00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<script>
    
    window.financiamentoData = <?php echo json_encode($listaVeiculos); ?>;
    <?php if (isset($_SESSION['usuario_logado'])): ?>
    window.usuarioLogado = {
        nome: '<?php echo $_SESSION['usuario_logado']['nome'] ?? ''; ?>',
        email: '<?php echo $_SESSION['usuario_logado']['email'] ?? ''; ?>',
        telefone: '<?php echo $_SESSION['usuario_logado']['telefone'] ?? ''; ?>'
    };
    <?php else: ?>
    window.usuarioLogado = null;
    <?php endif; ?>
</script>
<script src="../../assets/js/financeamento.js"></script>

<?php include __DIR__ . '/../partials/footer.php'; ?>