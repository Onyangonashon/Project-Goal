const goalForm = document.getElementById("goalForm");
const goalInput = document.getElementById("goalInput");
const goalList = document.getElementById("goalList");

const goalCount = document.getElementById("goalCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const techieBtn = document.getElementById("techieBtn");
const techieName = document.getElementById("techieName");
const techieFact = document.getElementById("techieFact");

const themeBtn = document.getElementById("themeBtn");


/* Starting coding goals */

let goals = [
  {
    text: "Practice JavaScript loops",
    completed: false
  },

  {
    text: "Build an interactive webpage",
    completed: false
  },

  {
    text: "Learn JavaScript objects",
    completed: false
  }
];


/* Techies */

const techies = [
  {
    name: "Grace Hopper",
    fact: "A computer science pioneer who helped popularize machine-independent programming."
  },

  {
    name: "Tim Berners-Lee",
    fact: "The inventor of the World Wide Web."
  },

  {
    name: "Ada Lovelace",
    fact: "A mathematical pioneer known for an early computer algorithm."
  },

  {
    name: "Margaret Hamilton",
    fact: "She led the software team for NASA's Apollo missions."
  },

  {
    name: "James Gosling",
    fact: "A computer scientist known as the father of Java."
  }
];


/* Display goals */

function displayGoals() {

  goalList.innerHTML = "";

  goals.forEach(function(goal, index) {

    const li = document.createElement("li");

    li.className = "goal";

    if (goal.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <input type="checkbox"
        ${goal.completed ? "checked" : ""}>
      <span>${goal.text}</span>
    `;

    const checkbox = li.querySelector("input");

    checkbox.addEventListener("change", function() {

      goals[index].completed = checkbox.checked;

      displayGoals();

    });

    goalList.appendChild(li);

  });

  updateProgress();
}


/* Add a new goal */

goalForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const newGoal = goalInput.value.trim();

  if (newGoal !== "") {

    goals.push({
      text: newGoal,
      completed: false
    });

    goalInput.value = "";

    displayGoals();
  }

});


/* Update progress */

function updateProgress() {

  const completedGoals =
    goals.filter(function(goal) {
      return goal.completed;
    }).length;

  const percentage =
    goals.length === 0
      ? 0
      : Math.round((completedGoals / goals.length) * 100);

  goalCount.textContent =
    goals.length + (goals.length === 1 ? " goal" : " goals");

  progressFill.style.width = percentage + "%";

  progressText.textContent = percentage + "%";
}


/* Choose Techie of the Day */

techieBtn.addEventListener("click", function() {

  const randomNumber =
    Math.floor(Math.random() * techies.length);

  const selectedTechie = techies[randomNumber];

  techieName.textContent = selectedTechie.name;

  techieFact.textContent = selectedTechie.fact;

});


/* Change theme */

themeBtn.addEventListener("click", function() {

  document.body.classList.toggle("warm");

});


/* Start the page */

displayGoals();