const quotes = [

  "Believe in yourself.",

  "Success is not final.",

  "Dream big and dare to fail.",

  "Stay positive and happy.",

  "Never stop learning.",

  "Work hard in silence.",

  "Push yourself every day.",

  "Small steps lead to big results.",

  "Consistency beats motivation.",

  "Your future depends on today.", 

  "Believe in the power of your dreams.",

  "Great things take time.",

  "Be stronger than your excuses.",

  "Every day is a fresh start.",

  "Stay focused and never give up.",

  "Turn your dreams into plans.",

  "Happiness begins with gratitude.",

  "Difficult roads lead to beautiful destinations.",

  "Success starts with self-discipline.",

  "You are capable of amazing things."

];

function generateQuote() {

  let randomIndex =
    Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").innerText =
    quotes[randomIndex];
}