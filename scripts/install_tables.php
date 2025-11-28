<?php
require_once __DIR__ . '/../Config/Database.php';

try {
    $database = new Database();
    $db = $database->getConnection();
    

    $sql = file_get_contents('sql/financiamento_tables.sql');
    

    $statements = explode(';', $sql);
    
    foreach ($statements as $statement) {
        $statement = trim($statement);
        if (!empty($statement)) {
            $db->exec($statement);
        }
    }
    
    echo "Tabelas criadas com sucesso!";
    
} catch (Exception $e) {
    echo "Erro ao criar tabelas: " . $e->getMessage();
}
?>