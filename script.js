/****************** YOUR NAME: Mankirat Sandhu ******************/

/****************** create variables ******************/

let modelName = "XYZ";
let duration = 0;

/****************** helper function ******************/

function recalculate() {
  let costLabel = document.getElementById("calculated-cost");
  let totalCost;

  if (modelName === "XYZ") {
    totalCost = duration * 100;
  } else if (modelName === "CPRG") {
    totalCost = duration * 213;
  }

  costLabel.innerHTML = totalCost.toFixed(2);
}

/****************** model button logic ******************/

let modelButton = document.getElementById("model-button");

function changeModel() {
  let modelText = document.getElementById("model-text");

  if (modelName === "XYZ") {
    modelName = "CPRG";
    modelText.innerHTML = "Model CPRG";
  } else if (modelName === "CPRG") {
    modelName = "XYZ";
    modelText.innerHTML = "Model XYZ";
  }

  recalculate();
}

modelButton.addEventListener("click", changeModel);

/****************** duration button logic ******************/

let durationButton = document.getElementById("duration-button");

function changeDuration() {
  let durationText = document.getElementById("duration-text");

  let newDuration = prompt(
    "Enter the number of days you want to rent the robot:",
  );

  if (
    newDuration !== null &&
    newDuration.trim() !== "" &&
    Number.isFinite(Number(newDuration)) &&
    Number(newDuration) >= 0
  ) {
    duration = Number(newDuration);
    durationText.innerHTML = duration;
    recalculate();
  }
}

durationButton.addEventListener("click", changeDuration);
