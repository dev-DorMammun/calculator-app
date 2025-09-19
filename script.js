function select(string) {
  return document.getElementById(`${string}`);
}

function display(string) {
  select("displayContainer").innerText = string;
}

const buttons = document.getElementsByClassName("button");

let string = "";
for (let i = 0; i <= buttons.length - 1; i++) {
  buttons[i].addEventListener("click", function (event) {
    if (event.target.classList[1] === "special") return;
    if (string.length >= 10) return;

    string =
      string +
      (event.target.innerText == "×"
        ? "*"
        : event.target.innerText == "÷"
          ? "/"
          : event.target.innerText);

    display(string);
  });
}

function execute() {
  const result =
    String(eval(string)).length > 10
      ? String(eval(string)).slice(0, 9)
      : eval(string);

  if (result === undefined) return;

  if (result === 143) {
    display("I Love You");
    return;
  }

  display(result);

  localStorage.setItem("result", result);
  string = `${result}`;
}

function allClear() {
  string = "";
  display(string);
}

function getAns() {
  string = string + localStorage.getItem("result");
  display(string);
}

function removeOne() {
  string = string.slice(0, string.length - 1);
  display(string);
}
