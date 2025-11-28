<?php

class ReservaController {
    private $veiculoRepo;
    private $db;
    
    public function __construct() {
        session_start();
        
        require_once __DIR__ . '/../controllers/EstoqueController.php';
        require_once __DIR__ . '/../repositories/VeiculoRepository.php';
        require_once __DIR__ . '/../config/Database.php';
        
        $database = new Database();
        $this->db = $database->getConnection();
        $this->veiculoRepo = new VeiculoRepository($this->db);
    }
    
    public function index() {
        try {
            $listaVeiculos = $this->veiculoRepo->buscarComFiltros([]);
        } catch (Exception $e) {
            $listaVeiculos = [];
        }
        
        // Incluir a view
        include __DIR__ . '/../Views/reserva/index.php';
    }
}