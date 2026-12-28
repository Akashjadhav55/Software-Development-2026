console.log(1);
function handler() {
  const id = setInterval(() => {
    console.log("Checking...");
  }, 5000);
}

console.log(2);
window.addEventListener("keydown", handler);
