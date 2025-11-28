<?php

class CatalogoController {
    private $veiculoRepo;
    private $db;
    
    public function __construct() {
        session_start();
        
        require_once __DIR__ . '/../Config/Database.php';
        require_once __DIR__ . '/../Models/Veiculo.php';
        require_once __DIR__ . '/../Repositories/VeiculoRepository.php';
        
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
        include __DIR__ . '/../Views/catalogo/index.php';
    }
}