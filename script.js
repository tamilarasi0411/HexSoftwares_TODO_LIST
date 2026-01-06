let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function openCalendar(){
    document.getElementById("dateInput").showPicker();
}

function addTask(){
    const text = taskInput.value.trim();
    const date = dateInput.value;

    if(!text){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text,
        date,
        completed:false,
        added:new Date().toISOString()
    });

    saveTasks();
    taskInput.value="";
    dateInput.value="";
    renderTasks();
}

function toggleTask(i){
    tasks[i].completed=!tasks[i].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(i){
    tasks.splice(i,1);
    saveTasks();
    renderTasks();
}

function renderTasks(){
    taskList.innerHTML="";
    let list=[...tasks];

    if(filter.value==="completed") list=list.filter(t=>t.completed);
    if(filter.value==="pending") list=list.filter(t=>!t.completed);

    if(sort.value==="due"){
        list.sort((a,b)=>new Date(a.date||0)-new Date(b.date||0));
    }else{
        list.sort((a,b)=>new Date(a.added)-new Date(b.added));
    }

    list.forEach((t,i)=>{
        const li=document.createElement("li");
        if(t.completed) li.classList.add("completed");

        li.innerHTML=`
        <div class="left">
            <input type="checkbox" ${t.completed?"checked":""} onclick="toggleTask(${i})">
            <span>${t.text}</span>
        </div>
        <div>
            ${t.date?`<span class="date">${t.date}</span>`:""}
            <span class="delete" onclick="deleteTask(${i})">✖</span>
        </div>`;
        taskList.appendChild(li);
    });
}

const filter=document.getElementById("filter");
const sort=document.getElementById("sort");
const taskInput=document.getElementById("taskInput");
const dateInput=document.getElementById("dateInput");
const taskList=document.getElementById("taskList");

renderTasks();
