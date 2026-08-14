// Coding goals
const goals = [
  "Learn HTML",
  "Learn CSS",
  "Learn JavaScript"
];

const goalList = document.getElementById("goalList");
const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoalBtn");

// Display goals
function displayGoals() {
  goalList.innerHTML = "";

  goals.forEach(function(goal) {
    const li = document.createElement("li");
    li.textContent = goal;
    goalList.appendChild(li);
  });
}

// Add a new goal
addGoalBtn.addEventListener("click", function() {
  const newGoal = goalInput.value.trim();

  if (newGoal !== "") {
    goals.push(newGoal);
    goalInput.value = "";
    displayGoals();
  }
});

// Show goals when page loads
displayGoals();


// Techie of the Day
const techies = [
  "Ada Lovelace",
  "Alan Turing",
  "Tim Berners-Lee",
  "Grace Hopper",
  "James Gosling"
];

const techieName = document.getElementById("techieName");
const techieBtn = document.getElementById("techieBtn");

techieBtn.addEventListener("click", function() {
  const randomIndex = Math.floor(Math.random() * techies.length);

  techieName.textContent = techies[randomIndex];
});


// Web Play button
const playBtn = document.getElementById("playBtn");
const playText = document.getElementById("playText");

playBtn.addEventListener("click", function() {
  playText.textContent = "🎉 Great job! You interacted with the webpage!";
});