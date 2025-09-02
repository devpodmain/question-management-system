<?php
// database.php

function getDbConnection() {
    $host = '127.0.0.1';
    $username = 'root';
    $password = '';
    $dbname = 'questionpaper_management';

    $conn = new mysqli($host, $username, $password, $dbname);
    if ($conn->connect_error) {
        die('Database connection failed: ' . $conn->connect_error);
    }
    return $conn;
}
