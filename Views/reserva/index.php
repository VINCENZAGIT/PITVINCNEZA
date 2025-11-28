<?php include __DIR__ . '/../partials/header.php'; ?>

<link rel="stylesheet" href="../../assets/css/reserva.css">

<main class="container">
    <section class="filtros">
        <div class="filtro-grupo">
            <label for="dataRetirada">Data de Retirada:</label>
            <input type="date" id="dataRetirada" class="date-input">
            <small class="date-help">Selecione quando deseja retirar o veículo</small>
        </div>
        <div class="filtro-grupo">
            <label for="dataDevolucao">Data de Devolução:</label>
            <input type="date" id="dataDevolucao" class="date-input">
            <small class="date-help">Selecione quando deseja devolver o veículo</small>
        </div>
        <div class="filtro-grupo">
            <label>Período:</label>
            <div class="periodo-info">
                <span id="diasSelecionados">Selecione as datas</span>
            </div>
        </div>
        <button class="btn-limpar" onclick="limparDatas()">Limpar</button>
    </section>

    <section id="reserva-grid" class="reserva">
     
    </section>
</main>


<div id="modalReserva" class="modal">
    <div class="modal-content">
        <span class="close" onclick="fecharModal()">&times;</span>
        <h2>Finalizar Reserva</h2>
        
        <form id="formReserva" onsubmit="enviarReserva(event)">
            <div class="resumo-veiculo">
                <h3 id="veiculoSelecionado"></h3>
                <p id="periodoReserva"></p>
                <p id="valorTotal" class="valor-destaque"></p>
            </div>

            <div class="form-grupo">
                <label for="nome">Nome Completo *</label>
                <input type="text" id="nome" name="nome" required>
            </div>

            <div class="form-grupo">
                <label for="email">E-mail *</label>
                <input type="email" id="email" name="email" required>
            </div>

            <div class="form-grupo">
                <label for="telefone">Telefone *</label>
                <input type="tel" id="telefone" name="telefone" required>
            </div>

            <div class="form-grupo">
                <label for="cpf">CPF *</label>
                <input type="text" id="cpf" name="cpf" required maxlength="14" placeholder="000.000.000-00">
            </div>

            <div class="form-grupo">
                <label for="cnh">CNH *</label>
                <input type="text" id="cnh" name="cnh" required>
            </div>

            <div class="form-grupo checkbox">
                <input type="checkbox" id="termos" name="termos" required>
                <label for="termos">Aceito os termos e condições *</label>
            </div>

            <div class="form-acoes">
                <button type="button" class="btn-cancelar" onclick="fecharModal()">Cancelar</button>
                <button type="submit" class="btn-confirmar">Confirmar Reserva</button>
            </div>
        </form>
    </div>
</div>


<div id="modalSucesso" class="modal">
    <div class="modal-content sucesso">
        <div class="icone-sucesso">✓</div>
        <h2>Reserva Confirmada!</h2>
        <p>Sua reserva foi realizada com sucesso.</p>
        <p><strong>Código da reserva:</strong> <span id="codigoReserva"></span></p>
        <button class="btn-ok" onclick="fecharModalSucesso()">OK</button>
    </div>
</div>

<script>
  
    window.veiculosReserva = <?php echo json_encode($listaVeiculos); ?>;
</script>
<script src="../../assets/js/reserva.js"></script>

<?php include __DIR__ . '/../partials/footer.php'; ?>