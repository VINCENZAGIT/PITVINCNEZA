<?php include __DIR__ . '/../partials/header.php'; ?>

<link rel="stylesheet" href="../../assets/css/perfil.css">

<div id="perfil-container">
    <div id="perfil-header">
        <h1>Meu Perfil</h1>
    </div>

    <div id="perfil-content">
        <div id="perfil-foto-section">
            <div id="foto-container">
                <img id="foto-perfil" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 150 150'%3E%3Crect width='150' height='150' fill='%23cccccc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%23666666'%3EFoto%3C/text%3E%3C/svg%3E" alt="Foto do Perfil">
                <div id="foto-overlay">
                    <i class="fa-solid fa-camera"></i>
                    <span>Alterar Foto</span>
                </div>
            </div>
            <input type="file" id="upload-foto" accept="image/*" style="display: none;">
        </div>

        <div id="perfil-info-section">
            <div id="info-pessoais">
                <h2>Informações Pessoais</h2>
                <div class="info-group">
                    <div class="info-item">
                        <label>Nome Completo</label>
                        <div class="info-value">
                            <span id="nome-display"><?php echo htmlspecialchars($usuario->nome); ?></span>
                            <i class="fa-solid fa-pen edit-icon" onclick="editarCampo('nome')"></i>
                        </div>
                        <input type="text" id="nome-input" class="edit-input" style="display: none;" value="<?php echo htmlspecialchars($usuario->nome); ?>">
                    </div>

                    <div class="info-item">
                        <label>Email</label>
                        <div class="info-value">
                            <span id="email-display"><?php echo htmlspecialchars($usuario->email); ?></span>
                            <i class="fa-solid fa-pen edit-icon" onclick="editarCampo('email')"></i>
                        </div>
                        <input type="email" id="email-input" class="edit-input" style="display: none;" value="<?php echo htmlspecialchars($usuario->email); ?>">
                    </div>

                    <div class="info-item">
                        <label>Telefone</label>
                        <div class="info-value">
                            <span id="telefone-display"><?php echo htmlspecialchars($usuario->telefone); ?></span>
                            <i class="fa-solid fa-pen edit-icon" onclick="editarCampo('telefone')"></i>
                        </div>
                        <input type="tel" id="telefone-input" class="edit-input" style="display: none;" value="<?php echo htmlspecialchars($usuario->telefone); ?>">
                    </div>

                    <div class="info-item">
                        <label>Data de Nascimento</label>
                        <div class="info-value">
                            <span id="nascimento-display"><?php echo date('d/m/Y', strtotime($usuario->data_nascimento)); ?></span>
                            <i class="fa-solid fa-pen edit-icon" onclick="editarCampo('nascimento')"></i>
                        </div>
                        <input type="date" id="nascimento-input" class="edit-input" style="display: none;" value="<?php echo $usuario->data_nascimento; ?>">
                    </div>

                    <div class="info-item">
                        <label>Alterar Senha</label>
                        <div class="info-value">
                            <button class="btn-alterar-senha-inline" onclick="alterarSenha()">
                                <i class="fa-solid fa-key"></i>
                                Alterar Senha
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div id="info-preferencias">
                <h2>Preferências</h2>
                <div class="info-group">
                    <div class="info-item">
                        <label>Receber E-mails Promocionais</label>
                        <div class="info-value">
                            <label class="switch">
                                <input type="checkbox" id="emails-promocionais" <?php echo ($preferenciasEmail && $preferenciasEmail['emails_promocionais'] == 1) ? 'checked' : ''; ?>>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>

                    <div class="info-item" id="tipos-email-section">
                        <label>Tipos de E-mail</label>
                        <div class="checkbox-group">
                            <?php 
                            $tiposEmailSelecionados = [];
                            if ($preferenciasEmail && !empty($preferenciasEmail['tipos_email'])) {
                                $tiposEmailSelecionados = json_decode($preferenciasEmail['tipos_email'], true) ?: [];
                            }
                            ?>
                            <label class="checkbox-item">
                                <input type="checkbox" name="tipos-email" value="ofertas" <?php echo in_array('ofertas', $tiposEmailSelecionados) ? 'checked' : ''; ?>>
                                <span class="checkmark"></span>
                                Ofertas e Promoções
                            </label>
                            <label class="checkbox-item">
                                <input type="checkbox" name="tipos-email" value="novidades" <?php echo in_array('novidades', $tiposEmailSelecionados) ? 'checked' : ''; ?>>
                                <span class="checkmark"></span>
                                Novidades e Lançamentos
                            </label>
                            <label class="checkbox-item">
                                <input type="checkbox" name="tipos-email" value="financiamento" <?php echo in_array('financiamento', $tiposEmailSelecionados) ? 'checked' : ''; ?>>
                                <span class="checkmark"></span>
                                Condições de Financiamento
                            </label>
                            <label class="checkbox-item">
                                <input type="checkbox" name="tipos-email" value="eventos" <?php echo in_array('eventos', $tiposEmailSelecionados) ? 'checked' : ''; ?>>
                                <span class="checkmark"></span>
                                Eventos e Test Drives
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div id="info-feedback">
                <h2>Reclamações e Sugestões</h2>
                <div class="info-group">
                    <div class="info-item">
                        <label>Sua opinião é importante para nós</label>
                        <div class="feedback-container">
                            <textarea id="feedback-texto" placeholder="Compartilhe suas reclamações, sugestões ou elogios sobre nossos serviços..." rows="4"></textarea>
                            <div class="feedback-actions">
                                <select id="feedback-tipo">
                                    <option value="sugestao">Sugestão</option>
                                    <option value="reclamacao">Reclamação</option>
                                    <option value="elogio">Elogio</option>
                                </select>
                                <button id="btn-enviar-feedback" onclick="enviarFeedback()">
                                    <i class="fa-solid fa-paper-plane"></i>
                                    Enviar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div id="perfil-actions">
        <button id="btn-salvar" onclick="salvarPerfil()">
            <i class="fa-solid fa-save"></i>
            Salvar Alterações
        </button>
    </div>
</div>

<script>
    // Passar dados do PHP para JavaScript
    window.usuarioId = <?php echo $usuario->id; ?>;
    window.usuarioNome = "<?php echo htmlspecialchars($usuario->nome); ?>";
    window.usuarioEmail = "<?php echo htmlspecialchars($usuario->email); ?>";
    window.usuarioTelefone = "<?php echo htmlspecialchars($usuario->telefone); ?>";
    window.usuarioDataNascimento = "<?php echo $usuario->data_nascimento; ?>";
</script>
<script src="../../assets/js/perfil.js"></script>

<style>
.switch {
    position: relative;
    display: inline-block;
    width: 60px;
    height: 34px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: .4s;
    border-radius: 34px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
}

input:checked + .slider {
    background-color: #85d39d;
}

input:checked + .slider:before {
    transform: translateX(26px);
}

.checkbox-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 10px;
}

.checkbox-item {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 14px;
}

.checkbox-item input {
    margin-right: 10px;
}

.checkmark {
    margin-right: 8px;
}

#tipos-email-section {
    transition: opacity 0.3s ease;
}

.confirm-icon {
    color: #27ae60 !important;
}

.btn-alterar-senha-inline {
    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 8px;
}

.btn-alterar-senha-inline:hover {
    background: linear-gradient(135deg, #ee5a52, #dc4c64);
    transform: translateY(-1px);
}

.feedback-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

#feedback-texto {
    width: 100%;
    padding: 12px;
    border: 2px solid #ddd;
    border-radius: 8px;
    font-family: inherit;
    font-size: 14px;
    resize: vertical;
    min-height: 80px;
    transition: border-color 0.3s;
}

#feedback-texto:focus {
    outline: none;
    border-color: #85d39d;
}

.feedback-actions {
    display: flex;
    gap: 10px;
    align-items: center;
}

#feedback-tipo {
    padding: 8px 12px;
    border: 2px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    background: white;
}

#btn-enviar-feedback {
    background: linear-gradient(135deg, #85d39d, #6bb77b);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    gap: 6px;
}

#btn-enviar-feedback:hover {
    background: linear-gradient(135deg, #6bb77b, #5a9a68);
    transform: translateY(-1px);
}
</style>

<?php include __DIR__ . '/../partials/footer.php'; ?>