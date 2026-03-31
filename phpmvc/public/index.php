<?php
// ALAMAT UTAMA WEB YANG DIAKSES USER
#bootstarping

if( !session_id()){
    session_start();
}
require_once '../app/init.php';

// Jalankan/Inisiasi kelas dari App.php

$app = new App;