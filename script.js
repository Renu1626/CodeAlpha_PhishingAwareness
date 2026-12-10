let currentQ = 0;
let questions = [
  {
    q: "Q1: Bank nunchi 'OTP cheppandi' ani call vaste em cheyali?",
    options: ["A) OTP cheppali", "B) OTP cheppakudadu, call cut cheyali", "C) Password kuda cheppali"],
    correct: 1
  },
  {
    q: "Q2: Ee link lo edi Phishing link?",
    options: ["A) https://www.google.com", "B) https://www.g00gle.com/login", "C) https://www.amazon.in"],
    correct: 1
  },
  {
    q: "Q3: 'You won ₹1 Lakh' ani mail vaste em cheyali?",
    options: ["A) Link click chesi details ivvali", "B) Ignore / Report as Phishing", "C) Friends ki forward cheyali"],
    correct: 1
  }
];

function checkAnswer(selected) {
  let result = document.getElementById("result");
  if (selected === questions[currentQ].correct) {
    result.innerText = "✅ Correct! Super, nuvvu safe!";
    result.style.color = "green";
  } else {
    result.innerText = "❌ Wrong! Careful ga undali. Real bank OTP adagadu.";
    result.style.color = "red";
  }
}

function nextQuestion() {
  currentQ = (currentQ + 1) % questions.length;
  let q = questions[currentQ];
  document.getElementById("question").innerText = q.q;
  let buttons = document.querySelectorAll(".quiz button");
  // First 3 buttons are options
  buttons[0].innerText = q.options[0];
  buttons[1].innerText = q.options[1];
  buttons[2].innerText = q.options[2];
  document.getElementById("result").innerText = "";

  // Fix onclick for new question
  buttons[0].onclick = () => checkAnswer(0);
  buttons[1].onclick = () => checkAnswer(1);
  buttons[2].onclick = () => checkAnswer(2);
}