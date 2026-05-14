const input = document.getElementById("input-text");
const btn = document.getElementById("btn");
const itemStorage = document.getElementById("item");

function deleteTask(button) {
  const li = button.parentElement;
  itemStorage.removeChild(li);
}

btn.addEventListener("click", function add() {
  const value = input.value;
  if (value === "") return; 

  itemStorage.innerHTML += `<li><span>${value}</span><button onclick="deleteTask(this)">Delete</button></li>`;
 
});
