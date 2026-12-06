<?php
const WILAYAH_LIST = ['Jakarta Pusat','Jakarta Utara','Jakarta Barat','Jakarta Selatan','Jakarta Timur'];
const TINGKAT_LIST = ['Rendah','Sedang','Tinggi','Sangat Tinggi'];
const KEYAKINAN_NILAI = [0.2, 0.4, 0.6, 0.8, 1.0];

function tingkat_dari_cf(float $cf): string
{
    $cf = round($cf, 2);
    if ($cf < 0.40) return 'Rendah';
    if ($cf < 0.70) return 'Sedang';
    if ($cf < 0.90) return 'Tinggi';
    return 'Sangat Tinggi';
}
