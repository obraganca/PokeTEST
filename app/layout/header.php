<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Meu Front</title>

  <!-- CSS -->
  <link rel="stylesheet" href="public/assets/libs/bootstrap-5.3.8-dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="public/assets/libs/datatables/datatables.min.css">
  <link rel="stylesheet" href="public/assets/css/styles.css">

  <?php if (!empty($extra_css)): ?>
    <?php foreach ($extra_css as $css): ?>
      <link rel="stylesheet" href="<?= $css ?>">
    <?php endforeach; ?>
  <?php endif; ?>
</head>
<body>

<div class="container">