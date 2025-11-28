<?php
require_once __DIR__ . '/../Config/Database.php';
require_once __DIR__ . '/../Repositories/VeiculoRepository.php';

class FinanciamentoController {
    private $db;
    private $veiculoRepo;
    
    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
        $this->veiculoRepo = new VeiculoRepository($this->db);
    }
    
    public function index() {
        session_start();
        
        // Processar ações POST se existirem
        if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action'])) {
            $this->processarAcao();
            return;
        }
        
        try {
            $listaVeiculos = $this->veiculoRepo->buscarComFiltros([]);
        } catch (Exception $e) {
            $listaVeiculos = [];
        }
        
        // Incluir a view
        include __DIR__ . '/../Views/financiamento/index.php';
    }
    
    private function processarAcao() {
        header('Content-Type: application/json');
        
        try {
            switch ($_POST['action']) {
                case 'salvar_proposta':
                    $tipo_pagamento = $_POST['tipo_pagamento'] === 'debit' ? 'debito_vista' : 'financiamento';
                    $id = $this->salvarProposta([
                        'veiculo_id' => $_POST['veiculo_id'],
                        'cliente_nome' => $_POST['cliente_nome'],
                        'cliente_email' => $_POST['cliente_email'],
                        'cliente_telefone' => $_POST['cliente_telefone'],
                        'tipo_pagamento' => $tipo_pagamento,
                        'valor_entrada' => $_POST['valor_entrada'],
                        'prazo_meses' => $_POST['prazo_meses'],
                        'taxa_juros' => $_POST['taxa_juros'],
                        'valor_parcela' => $_POST['valor_parcela'],
                        'valor_total' => $_POST['valor_total']
                    ]);
                    echo json_encode(['success' => true, 'id' => $id]);
                    exit;
                    
                case 'avaliar_veiculo':
                    $modelo = strtolower($_POST['modelo']);
                    $km = intval($_POST['quilometragem']);
                    $valor_base = 50000;
                    if (strpos($modelo, 'civic') !== false) $valor_base = 80000;
                    if (strpos($modelo, 'corolla') !== false) $valor_base = 85000;
                    if (strpos($modelo, 'onix') !== false) $valor_base = 45000;
                    $depreciacao = ($km / 10000) * 0.05;
                    $valor_final = max($valor_base * (1 - $depreciacao), $valor_base * 0.3);
                    echo json_encode(['success' => true, 'valor_estimado' => $valor_final]);
                    exit;
                    
                case 'agendar_inspecao':
                    $id = $this->agendarInspecao([
                        'veiculo_id' => $_POST['veiculo_id'],
                        'cliente_nome' => $_POST['cliente_nome'],
                        'cliente_email' => $_POST['cliente_email'],
                        'cliente_telefone' => $_POST['cliente_telefone'],
                        'data_agendada' => $_POST['data_agendada'],
                        'hora_agendada' => $_POST['hora_agendada']
                    ]);
                    echo json_encode(['success' => true, 'id' => $id]);
                    exit;
            }
        } catch (Exception $e) {
            echo json_encode(['error' => $e->getMessage()]);
            exit;
        }
    }
    
    public function salvarProposta($dados) {
        try {
            $sql = "INSERT INTO propostas_financiamento 
                    (veiculo_id, cliente_nome, cliente_email, cliente_telefone, 
                     tipo_pagamento, valor_entrada, prazo_meses, taxa_juros, 
                     valor_parcela, valor_total) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            
            $stmt = $this->db->prepare($sql);
            $stmt->execute([
                $dados['veiculo_id'],
                $dados['cliente_nome'],
                $dados['cliente_email'],
                $dados['cliente_telefone'],
                $dados['tipo_pagamento'],
                $dados['valor_entrada'],
                $dados['prazo_meses'],
                $dados['taxa_juros'],
                $dados['valor_parcela'],
                $dados['valor_total']
            ]);
            
            return $this->db->lastInsertId();
        } catch (Exception $e) {
            throw new Exception("Erro ao salvar proposta: " . $e->getMessage());
        }
    }
    
    public function salvarAvaliacaoVeiculo($dados) {
        try {
            $sql = "INSERT INTO avaliacoes_veiculos 
                    (proposta_id, modelo, quilometragem, valor_estimado) 
                    VALUES (?, ?, ?, ?)";
            
            $stmt = $this->db->prepare($sql);
            $stmt->execute([
                $dados['proposta_id'],
                $dados['modelo'],
                $dados['quilometragem'],
                $dados['valor_estimado']
            ]);
            
            return $this->db->lastInsertId();
        } catch (Exception $e) {
            throw new Exception("Erro ao salvar avaliação: " . $e->getMessage());
        }
    }
    
    public function salvarFotoAvaliacao($avaliacao_id, $nome_arquivo, $caminho) {
        try {
            $sql = "INSERT INTO fotos_avaliacao (avaliacao_id, nome_arquivo, caminho_arquivo) 
                    VALUES (?, ?, ?)";
            
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$avaliacao_id, $nome_arquivo, $caminho]);
            
            return true;
        } catch (Exception $e) {
            throw new Exception("Erro ao salvar foto: " . $e->getMessage());
        }
    }
    
    public function agendarInspecao($dados) {
        try {
            $sql = "INSERT INTO inspecoes_veiculos 
                    (veiculo_id, cliente_nome, cliente_email, cliente_telefone, 
                     data_agendada, hora_agendada) 
                    VALUES (?, ?, ?, ?, ?, ?)";
            
            $stmt = $this->db->prepare($sql);
            $stmt->execute([
                $dados['veiculo_id'],
                $dados['cliente_nome'],
                $dados['cliente_email'],
                $dados['cliente_telefone'],
                $dados['data_agendada'],
                $dados['hora_agendada']
            ]);
            
            return $this->db->lastInsertId();
        } catch (Exception $e) {
            throw new Exception("Erro ao agendar inspeção: " . $e->getMessage());
        }
    }
}
?>