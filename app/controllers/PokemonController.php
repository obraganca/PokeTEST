<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
require_once __DIR__ . '/../services/PokemonService.php';

class PokemonController
{
    private PokemonService $service;

    public function __construct()
    {
        $this->service = new PokemonService();
    }

    public function page(): void
    {
        $this->render('index');
    }

    public function getPokemons(array $ids): void
    {
        try {
            $pokelist = [];

            foreach ($ids as $id) {

                $pokemon = $this->service->getFromApi($id);

                if ($pokemon) {

                    array_push($pokelist, $pokemon);
                }
            }

            $this->json([
                'success' => true,
                'data' => $pokelist
            ]);
        } catch (\Throwable $th) {
 
                http_response_code(500);

                echo json_encode([
                    'success' => false,
                    'error' => $th->getMessage(),
                    'file' => $th->getFile(),
                    'line' => $th->getLine()
                ]);
        }

        
    }

    private function render(string $view, array $data = []): void
    {
        extract($data);
        require_once __DIR__ . "/../views/{$view}.php";
    }

    private function json(array $data, int $status = 200): void
    {
        http_response_code($status);
        header('Content-Type: application/json');
        echo json_encode($data);
    }
}

// dispatcher
$action     = $_GET['action'] ?? null;
$ids = array_filter((array)($_POST['pokemons'] ?? []), fn($id) => $id !== '');
$controller = new PokemonController();

match($action) {
    

    'page' => $controller->page(),


    'show' => $controller->getPokemons((array) $ids),

    default => (function () {

        http_response_code(404);

        echo json_encode([
            'error' => 'Rota não encontrada'
        ]);
    })()
};