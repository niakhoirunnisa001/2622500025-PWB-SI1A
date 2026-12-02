
CREATE TABLE `tbl_kontak_2622500025` (
    `id` int NOT NULL, 22
    `nama` varchar(50) NOT NULL, nia khoirunnisa (nuria)
    `email` varchar(255) NOT NULL, nia01808@gmail.com
    `semester` tinyint NOT NULL, 1
    `tanggal` date NOT NULL, 1 desember 2026
    `jenis_pesan` varchar(20) NOT NULL, 
    `minat` varchar(50) NOT NULL, 

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `tbl_kontak_nim` (
    `id`,  22
    `nama`, nia Khoirunnisa (nuria)
    `email`, nia01808@gmail.com
    `semester`, 1
    `tanggal`, 1 desember 2026
    `jenis_pesan`, saran
    `minat`, jogging
    `prodi`, SI
    `pesan`, berusaha untuk mengembangkan diri
    1,
    'nia khoirunnisa (nuria)',
    'nia01808@gmail.com',
    1,
    '2026-12-01',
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
),
(
    3,
    'Citra Kirana',
    'citra@cit.com',
    2,
    '2026-11-15',
    'saran',
    'HTML, CSS',
    'TI',
    'Hore saya bersinar cerah'
),
(
    4,
    'Sujono',
    'sujono@atmaluhur.ac.id',
    3,
    '2026-11-24',
    'pertanyaan',
    'HTML, CSS',
    'SI',
    'Lanjutkan proses yang diperlukan agar semangat'
);

ALTER TABLE `tbl_kontak_2622500025`
    ADD PRIMARY KEY (`22`);

ALTER TABLE `tbl_kontak_2622500025`
    MODIFY `id` int NOT NULL AUTO_INCREMENT,
    AUTO_INCREMENT = 5;

COMMIT;
