<?php

session_start();

$quizData = [
    [
        "round" => "Interests",
        "questions" => [
            ["q" => "What do you enjoy most?", "options" => ["Logic", "Creativity", "People", "Planning"]],
            ["q" => "Which task attracts you?", "options" => ["Analysis", "Design", "Helping", "Managing"]],
            ["q" => "Preferred activity?", "options" => ["Coding", "Art", "Communication", "Organization"]],
            ["q" => "You are best at?", "options" => ["Problem solving", "Ideas", "Empathy", "Execution"]],
            ["q" => "You feel satisfied when?", "options" => ["Systems work", "Visuals shine", "People benefit", "Plans succeed"]]
        ]
    ]
];

$traits = [
    "logical" => 0,
    "creative" => 0,
    "social" => 0,
    "practical" => 0
];

if (isset($_POST["answers"])) {
    foreach ($_POST["answers"] as $index => $answer) {
        if ($answer == 0) $traits["logical"]++;
        if ($answer == 1) $traits["creative"]++;
        if ($answer == 2) $traits["social"]++;
        if ($answer == 3) $traits["practical"]++;
    }
}

arsort($traits);

$careerMap = [
    "logical" => ["Software Engineer", "Data Analyst", "System Architect"],
    "creative" => ["UI Designer", "Content Creator", "Animator"],
    "social" => ["Teacher", "Counselor", "HR Specialist"],
    "practical" => ["Project Manager", "Operations Officer", "Administrator"]
];

$topTrait = array_key_first($traits);
$recommendedCareers = $careerMap[$topTrait];

$_SESSION["quiz_result"] = [
    "traits" => $traits,
    "careers" => $recommendedCareers,
    "generated_at" => date("Y-m-d H:i:s")
];

?>
