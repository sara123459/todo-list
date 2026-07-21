const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = loadTasks;

function addTask(){

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    createTask(taskInput.value,false);

    saveTask(taskInput.value,false);

    taskInput.value="";
}

function createTask(text,completed){

    let li=document.createElement("li");

    let span=document.createElement("span");
    span.innerText=text;

    if(completed){
        span.classList.add("completed");
    }

    span.onclick=function(){
        span.classList.toggle("completed");
        updateStorage();
    }

    let del=document.createElement("button");
    del.innerText="Delete";
    del.className="delete-btn";

    del.onclick=function(){
        li.remove();
        updateStorage();
    }

    li.appendChild(span);
    li.appendChild(del);

    taskList.appendChild(li);
}

function saveTask(text,completed){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text:text,
        completed:completed
    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateStorage(){

    let tasks=[];

    document.querySelectorAll("#taskList li").forEach(li=>{

        tasks.push({
            text:li.querySelector("span").innerText,
            completed:li.querySelector("span").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task=>{
        createTask(task.text,task.completed);
    });

}