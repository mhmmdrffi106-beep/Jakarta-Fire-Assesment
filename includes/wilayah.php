<?php
/** Data wilayah administratif DKI Jakarta (kota > kecamatan > kelurahan) dari assets/data/wilayah.json. */
function wilayah_data(): array
{
    static $d = null;
    if ($d === null) {
        $j = json_decode((string)@file_get_contents(dirname(__DIR__) . '/assets/data/wilayah.json'), true);
        $d = is_array($j) ? $j : [];
    }
    return $d;
}
/** True bila kecamatan memang berada di kota tersebut dan kelurahan di kecamatan tersebut. */
function wilayah_valid(string $kota, string $kec, string $kel): bool
{
    $d = wilayah_data();
    return isset($d[$kota][$kec]) && in_array($kel, $d[$kota][$kec], true);
}
