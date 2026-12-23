
<?php

// UGDC OFFICIAL WEBSITE
// PHP BACKEND SYSTEM

session_start();

$company = "Universal Global Digital Company";

$system = "UGDC Backend Management System";

$version = "1.0.0";

$services = [
    "Website Development",
    "Software Development",
    "Artificial Intelligence",
    "Graphic Design",
    "Digital Marketing",
    "Programming Education",
    "Digital Business Solutions"
];

?>

<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width, initial-scale=1.0">

<title>UGDC Backend</title>

</head>

<body>

<h1><?= htmlspecialchars($company) ?></h1>

<h2><?= htmlspecialchars($system) ?></h2>

<p>Version: <?= $version ?></p>

<h3>UGDC Services</h3>

<?php foreach ($services as $service): ?>

<p>
<?= htmlspecialchars($service) ?>
</p>

<?php endforeach; ?>

<p>
Backend Status: Running
</p>

</body>

</html>
