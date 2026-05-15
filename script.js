const foemEl = document.querySelector("form");
const foemInput = document.querySelector("form input");
const todosEL = document.querySelector(".todos");
const todos = JSON.parse(localStorage.getItem("todos"))
// const todos = [ ];

foemEl.addEventListener("submit", function (event) {
  event.preventDefault();
  if (foemInput.value === "") return alert("please iniput the todo");
  const inputText = foemInput.value;
  todos.push({ text: inputText });
  
  localStorage.setItem("todos",JSON.stringify(todos));
  console.log(inputText);
  displayTodos();
  
});
const displayTodos = function () {
  todosEL.innerHTML = "";
  for (const todo of todos) {
    const html = `<li class="todo">
            <span class="todo-task">${todo.text}</span>
            <div>
              <button class="btn-update">update</button>
              <button class="btn-delete">delete</button>
            </div>
          </li>
         `;
    todosEL.insertAdjacentHTML("beforeend", html);
  }
  foemInput.value="";
};
