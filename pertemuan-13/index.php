<?php foreach ($dataKontak as $data): ?> 
  <section>
    <!-- Data kontak ditampilkan di sini. --> 
    <p><strong>ID:</strong> <?= bersihkan($data["id"]); ?></p> 
    <p><strong>Nama:</strong> <?= bersihkan($data["id"]); ?></p> 
    <p><strong>Email:</strong> <?= bersihkan($data["email"]); ?></p> 
    … 
    
 </section>
<?php endforeach; ?>

<!-- P13 --> 
 <p><a href="index.php?id=<?= bersihkan($data["id"]); ?>#contact">Edit</a></p>

 // P13: Menerima dan memvalidasi ID record melalui GET. 
 $pesanEdit = ""; 
 $dataEdit = null;  
 
 if (isset($_GET["id"])) {   
   // Memastikan parameter ID berupa teks.   
   $idInput = is_string($_GET["id"]) ? trim($_GET["id"]) : ""; 
} 

<?php if (isset($_GET["id"])): ?>   
  <p><?= bersihkan($pesanEdit); ?></p> 
<?php endif; ?> 

if ($idValid === false) {   
  $pesanEdit = "ID data tidak valid."; 
} else {   
  // Proses pengambilan satu record berdasarkan ID. 
}

// P13: Mengambil satu record berdasarkan ID. 
$sqlEdit = "SELECT * FROM tbl_kontak_nim WHERE id = ?";

// P13: Menentukan mode formulir dan status record. 
$modeEdit = isset($_GET["id"]); 
$recordDitemukan = ($dataEdit !== null);

// Menentukan sumber nilai awal formulir. 
$nilaiForm = $recordDitemukan ? $dataEdit : $oldInput;

<form id="contactForm" class="js-contact-form <?= $modeEdit ? 'form-edit' : 'form-tambah' ?>"
  <?= !$modeEdit ? 'data-validation="contact"' : '' ?> 
  action="index.php" method="post" novalidate 
  <?= $modeEdit ? 'onsubmit="return false;"' : '' ?>>

  <?php if ($modeEdit): ?>
    <p>
    Formulir edit sedang dalam tahap penyajian data.
    Penyimpanan perubahan akan diterapkan pada P14.
</p>
<?php else: ?>
    <button type="submit">Kirim</button>
    <button type="reset">Batal</button>
<?php endif; ?>
