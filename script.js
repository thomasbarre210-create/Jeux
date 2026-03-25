let paper = Number(localStorage.getItem("paper")) || 0;
let workers = Number(localStorage.getItem("workers")) || 0;

function update() {
  document.getElementById("paper").innerText = Math.floor(paper);
}

// produire à la main
function produce() {
  paper += 1;
  save();
  update();
}

// acheter ouvrier
function buyWorker() {
  if (paper >= 10) {
    paper -= 10;
    workers += 1;
    save();
    update();
  }
}

// production automatique
setInterval(() => {
  paper += workers;
  save();
  update();
}, 1000);

// sauvegarde
function save() {
  localStorage.setItem("paper", paper);
  localStorage.setItem("workers", workers);
}

update();