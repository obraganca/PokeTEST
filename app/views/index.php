<?php
$extra_css = ['/public/assets/css/index.css'];
$extra_js  = ['/public/assets/js/index.js', '/public/assets/js/pokemon_modal.js'];

$root = dirname(__DIR__, 2); // sobe de views/ até a raiz do projeto

include $root . '/app/layout/header.php';
?>

<div class="content">
    <?php include $root . '/app/components/pokemon_modal.php'; ?>
    <img src="/public/assets/img/Pokédex_logo.png" class="mb-5" alt="Pokedex">
    <div class="pokedex">
        <?php include $root . '/app/components/table.php'; ?>
    </div>
</div>

<?php include $root . '/app/layout/footer.php'; ?>