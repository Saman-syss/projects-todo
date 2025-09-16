const input = document.getElementById("todoInput");
function addTodo(){
    
    const taskText = input.value.trim();
    if(taskText === ""){return;}

    const li = document.createElement("li");
    li.textContent = taskText;

    //delete button

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "delete";
    deleteButton.onclick = function(){
        li.remove();
    }
    li.appendChild(deleteButton);

    // add task now

    document.getElementById("todo-ul").appendChild(li);

    input.value = "";
}

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const today = new Date();
const dayName = days[today.getDay()];

document.getElementById("todo-day").textContent = dayName;

input.addEventListener("keydown",function(event){
    if(event.key == "Enter"){
        addTodo();
    }
});