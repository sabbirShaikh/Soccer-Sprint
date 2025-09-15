let ball = document.getElementById("ball");
let upBtn = document.getElementById("btn-up");
let leftBtn = document.getElementById("btn-left");
let rightBtn = document.getElementById("btn-right");
let downBtn = document.getElementById("btn-down");

let x = 0;
let y = 0;

function movement(btnValue) {
  if (btnValue == "up") {
    x -= 10;
    ball.style.top = `${x}px`;
  } else if (btnValue == "down") {
    x += 10;
    ball.style.top = `${x}px`;
  } else if (btnValue == "left") {
    y -= 10;
    ball.style.left = `${y}px`;
  } else if (btnValue == "right") {
    y += 10;
    ball.style.left = `${y}px`;
  }
}

upBtn.addEventListener("click", () => {
  movement(upBtn.value);
});

leftBtn.addEventListener("click", () => {
  movement(leftBtn.value);
});

rightBtn.addEventListener("click", () => {
  movement(rightBtn.value);
});

downBtn.addEventListener("click", () => {
  movement(downBtn.value);
});

document.addEventListener("keyup", (e) => {
  switch (e.key) {
    case "ArrowUp": {
      movement(upBtn.value);
      break;
    }
    case "ArrowLeft": {
      movement(leftBtn.value);
      break;
    }
    case "ArrowRight": {
      movement(rightBtn.value);
      break;
    }
    case "ArrowDown": {
      movement(downBtn.value);
      break;
    }
    default: {
      break;
    }
  }
});
