
  <!-- JS -->
  <script src="public/assets/libs/jquery/jquery-4.0.0.min.js"></script>
  <script src="public/assets/libs/datatables/datatables.min.js"></script>
  <script src="public/assets/libs/bootstrap-5.3.8-dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  
  <?php if (!empty($extra_js)): ?>
    <?php foreach ($extra_js as $js): ?>
      <script src="<?= $js ?>"></script>
    <?php endforeach; ?>
  <?php endif; ?>
</div>
</body>
</html>