<?php

class PokemonService
{
    private string $baseUrl = 'https://pokeapi.co/api/v2/pokemon/';

    public function getFromApi(int|string $id): ?array
    {
        $url      = $this->baseUrl . strtolower((string) $id);
        $response = file_get_contents($url);

        if ($response === false) {
            return null;
        }

        $data = json_decode($response, true);

        // Retorna só o que interessa
        return [
            'id'      => $data['id'],
            'name'    => $data['name'],
            'type'    => implode('/', array_column(
                            array_column($data['types'], 'type'), 'name'
                         )),
            'picture' => $data['sprites']['front_default'],
        ];
    }
}