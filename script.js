const foemEl = document.querySelector("form");
const foemInput = document.querySelector("form input");
const todosEL = document.querySelector(".todos");
let todos = JSON.parse(localStorage.getItem("todos")) || [];
console.log(todos);
// const todos = [ ];

foemEl.addEventListener("submit", function (event) {
  event.preventDefault();
  if (foemInput.value === "") return alert("please iniput the todo");
  const inputText = foemInput.value;
  todos.push({id: Date.now(), text: inputText, isCompleted: false });

  localStorage.setItem("todos", JSON.stringify(todos));
  console.log(inputText);
  displayTodos();
});
const displayTodos = function () {
  todosEL.innerHTML = "";
  for (const todo of todos) {
    const html = `<li class="todo" id = ${todo.id}>
            <span class="todo-task${todo.isCompleted ? " line" : ""}">${todo.text}</span>
            <div>
              <button class="btn-update">update</button>
              <button class="btn-delete">delete</button>
            </div>
          </li>
         `;
    todosEL.insertAdjacentHTML("beforeend", html);
  }
  foemInput.value = "";
};
displayTodos();
todosEL.addEventListener("click", function (event) {
  const todo = event.target.closest(".todo");
  if(!todo || !event.target.classList.contains("btn-delete")) return;
  const todoId = +todo.getAttribute("id");
   todos = todos.filter(function (item) {
    if (todoId === item.id) {
       return false 
    }
    else {
      return true;
    }
    
  });
   localStorage.setItem("todos", JSON.stringify(todos));
   todo.remove();
  
});
todosEL.addEventListener("click", () => {
  const todo = event.target.closest(".todo");
  if(!todo || !event.target.classList.contains("todo-task")) return;
  todo.querySelector(".todo-task").classList.toggle("line")
  const todoId = +todo.getAttribute("id");
  todos = todos.map((el) => {
    if (el.id === todoId) {
      return { ...el, isCompleted: !el.isCompleted }
    } else {
      return el
    }
  })
  localStorage.setItem("todos", JSON.stringify(todos))
})


