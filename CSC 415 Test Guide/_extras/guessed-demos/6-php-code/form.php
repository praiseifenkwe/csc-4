<?php
/*
  LIKELY TASK: "PHP Code" is probably a PHP form handler: a form that submits
  to PHP, which validates the input and displays it.

  HOW TO RUN (PHP does NOT run by double-clicking):
    1. Start XAMPP → start Apache
    2. Copy this file to C:\xampp\htdocs\csc415\form.php
    3. Open http://localhost/csc415/form.php in the browser
  (Or, if PHP is installed: run `php -S localhost:8000` in this folder → http://localhost:8000/form.php)

  KEY PHP FACTS
    <?php ... ?>          PHP code block
    $name = "Ada";        variables start with $
    echo "Hi " . $name;   . joins strings ("Hi $name" also works inside double quotes)
    $_POST['field']       data from <form method="post">
    $_GET['field']        data from <form method="get"> / URL ?field=value
    isset(), empty()      check if a value exists / is empty
    htmlspecialchars()    stops HTML/JS injection (XSS) when echoing user input  ← data security!
    filter_var($e, FILTER_VALIDATE_EMAIL)   validate email
    preg_match('/^[A-Za-z ]+$/', $name)     regex test (returns 1 or 0)
*/

$name = $email = $age = "";
$errors = [];
$submitted = false;

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $submitted = true;

    // trim() removes spaces; ?? '' avoids "undefined index" warnings
    $name  = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $age   = trim($_POST["age"] ?? "");

    if (empty($name)) {
        $errors[] = "Name is required";
    } elseif (!preg_match('/^[A-Za-z ]+$/', $name)) {
        $errors[] = "Name must contain letters only";
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Enter a valid email";
    }

    if (!is_numeric($age) || $age < 1 || $age > 120) {
        $errors[] = "Age must be a number between 1 and 120";
    }
}

// a small function + array + loop, in case he asks for PHP basics
function grade($score) {
    if ($score >= 70) return "A";
    elseif ($score >= 60) return "B";
    elseif ($score >= 50) return "C";
    elseif ($score >= 45) return "D";
    elseif ($score >= 40) return "E";
    else return "F";
}
$scores = ["Ada" => 78, "Bola" => 45, "Chidi" => 62];   // associative array
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>PHP Form</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    input { display: block; padding: 7px; margin: 6px 0; width: 280px; }
    .error { color: red; } .success { color: green; }
    table { border-collapse: collapse; } td, th { border: 1px solid #999; padding: 6px; }
  </style>
</head>
<body>
  <h2>PHP Form Handling</h2>

  <!-- action="" posts back to this same file -->
  <form method="post" action="">
    <!-- value=... keeps what the user typed after submitting -->
    <input type="text" name="name" placeholder="Name" value="<?php echo htmlspecialchars($name); ?>">
    <input type="text" name="email" placeholder="Email" value="<?php echo htmlspecialchars($email); ?>">
    <input type="text" name="age" placeholder="Age" value="<?php echo htmlspecialchars($age); ?>">
    <input type="submit" value="Submit">
  </form>

  <?php if ($submitted && count($errors) > 0): ?>
    <ul class="error">
      <?php foreach ($errors as $err): ?>
        <li><?php echo $err; ?></li>
      <?php endforeach; ?>
    </ul>
  <?php elseif ($submitted): ?>
    <p class="success">
      Welcome <b><?php echo htmlspecialchars($name); ?></b>!
      Your email is <?php echo htmlspecialchars($email); ?> and you are <?php echo (int)$age; ?> years old.
    </p>
  <?php endif; ?>

  <h3>PHP loop example</h3>
  <table>
    <tr><th>Name</th><th>Score</th><th>Grade</th><th>Status</th></tr>
    <?php foreach ($scores as $student => $score): ?>
      <tr>
        <td><?php echo $student; ?></td>
        <td><?php echo $score; ?></td>
        <td><?php echo grade($score); ?></td>
        <td><?php echo $score >= 50 ? "Pass" : "Fail"; ?></td>
      </tr>
    <?php endforeach; ?>
  </table>

  <p>Today is <?php echo date("l, jS F Y"); ?></p>
</body>
</html>
