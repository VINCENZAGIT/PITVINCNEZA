<?php

class PerfilController {
    private $usuarioRepo;
    private $emailRepo;
    private $db;
    
    public function __construct() {
        session_start();
        
        require_once __DIR__ . '/../repositories/UsuarioRepository.php';
        require_once __DIR__ . '/../repositories/EmailRepository.php';
        require_once __DIR__ . '/../config/Database.php';
        
        $database = new Database();
        $this->db = $database->getConnection();
        $this->usuarioRepo = new UsuarioRepository($this->db);
        $this->emailRepo = new EmailRepository($this->db);
    }
    
    public function index() {
        if (!isset($_SESSION['usuario_id'])) {
            header('Location: index.php');
            exit;
        }

        try {
            $usuario = $this->usuarioRepo->buscarPorEmail($_SESSION['usuario_email']);
            
            if (!$usuario) {
                session_destroy();
                header('Location: index.php');
                exit;
            }
            
            $preferenciasEmail = $this->emailRepo->buscarPreferencias($usuario->id);
            
            // Debug logs
            file_put_contents('debug.log', "Preferências do banco: " . print_r($preferenciasEmail, true) . "\n", FILE_APPEND);
            file_put_contents('debug.log', "emails_promocionais value: " . ($preferenciasEmail ? $preferenciasEmail['emails_promocionais'] : 'null') . "\n", FILE_APPEND);
            file_put_contents('debug.log', "tipos_email raw: " . ($preferenciasEmail ? $preferenciasEmail['tipos_email'] : 'null') . "\n", FILE_APPEND);
            
        } catch (Exception $e) {
            $erro = "Erro ao carregar dados do usuário.";
        }
        
        // Incluir a view
        include __DIR__ . '/../Views/perfil/index.php';
    }
}