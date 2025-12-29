const sequence = document.getElementById("sequence");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const answerInput = document.getElementById("answer");
const result = document.getElementById("result");
const scoreSeq = document.getElementById("score");

const sequences = [
  { seq: [2, 4, 5, 10, 11], answer: 22, rule: "×2, +1" },
  { seq: [1, 2, 4, 7, 11], answer: 16, rule: "+1, +2, +3, +4" },
  { seq: [3, 5, 9, 17], answer: 33, rule: "×2 −1" },
  { seq: [1, 4, 2, 8, 3, 12], answer: 4, rule: "Mixed" },
  { seq: [1, 5, 10, 17], answer: 26, rule: "n² + 1" },
  { seq: [2, 3, 5, 8, 12], answer: 17, rule: "Increasing addition" },
  { seq: [20, 18, 21, 19, 22], answer: 20, rule: "−2, +3" },
  { seq: [2, 5, 14, 41], answer: 122, rule: "×3 −1" },
  { seq: [3, 5, 7, 11], answer: 13, rule: "Prime numbers" },
  { seq: [1, 4, 9, 16], answer: 25, rule: "Squares" },
];

let score = 0;
let currentIndex = 0;

function loadLevel() {
  
  if (currentIndex < sequences.length) {
    const currentData = sequences[currentIndex];

   
    sequence.textContent = currentData.seq.join(", ") + ", ...";
    result.textContent = "";
    answerInput.value = "";

   
    nextBtn.style.display = "none"; 
    checkBtn.style.display = "inline-block"; 
    answerInput.disabled = false;
    answerInput.focus();
  } else {

    sequence.textContent = "All Levels Complete! 🎉";
    nextBtn.style.display = "none";
    checkBtn.style.display = "none";
    answerInput.style.display = "none";
  }
}

checkBtn.addEventListener("click", () => {
  const userAnswer = Number(answerInput.value);
  const correctAnswer = sequences[currentIndex].answer;

  if (userAnswer === correctAnswer) {
    result.textContent = "✅ Correct!";
    result.style.color = "green";

    score++;
    scoreSeq.textContent = score;


    checkBtn.style.display = "none"; 
    nextBtn.style.display = "inline-block"; 
    answerInput.disabled = true;
  } else {
    result.textContent = "❌ Wrong! Try again.";
    result.style.color = "red";
    answerInput.value = "";
    
  }
});


nextBtn.addEventListener("click", () => {
  currentIndex++; 
  loadLevel(); 
});


loadLevel();


// {
//   seq: [1, 2, 6, 15, 31],
//   answer: 56,
//   rule: "Add squares: +1², +2², +3², +4², +5²"
// }