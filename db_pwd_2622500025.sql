CREATE TABLE `tbl_kontak_nim` (
    `id` INT NOT NULL,
    `nama` VARCHAR(50) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `semester` TINYINT NOT NULL,
    `tanggal` DATE NOT NULL,
    `jenis_pesan` VARCHAR(20) NOT NULL,
    `minat` VARCHAR(50) NOT NULL,
    `prodi` VARCHAR(2) NOT NULL,
    `pesan` VARCHAR(300) NOT NULL
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;


-- Menambahkan Primary Key
ALTER TABLE `tbl_kontak_nim`
ADD PRIMARY KEY (`id`);


-- Mengatur Auto Increment
ALTER TABLE `tbl_kontak_nim`
MODIFY `id` INT NOT NULL AUTO_INCREMENT,
AUTO_INCREMENT = 3;


-- Memasukkan data
INSERT INTO `tbl_kontak_nim` (
    `id`,
    `nama`,
    `email`,
    `semester`,
    `tanggal`,
    `jenis_pesan`,
    `minat`,
    `prodi`,
    `pesan`
) VALUES
(
    1,
    'Nia Khoirunnisa',
    'nia01808@atmaluhur.ac.id',
    2,
    '2026-11-15',
    'saran',
    'HTML, CSS',
    'TI',
    'rajin-rajin lah belajar, jangan sampai menyesal kemudian atau ngeribetin dosen'
),
(
    2,
    'Andi',
    'andi@example.com',
    2,
    '2026-11-15',
    'pertanyaan',
    'HTML, CSS',
    'TI',
    'Saya ingin belajar pemrograman web.'
);


COMMIT;