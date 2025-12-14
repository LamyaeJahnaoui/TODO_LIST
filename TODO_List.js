const inputTask=document.body.querySelector("#task");
const button=document.body.querySelector("#butt");
const list=document.body.querySelector("#taskList");
button.addEventListener("click",ajouterTache);

function ajouterTache(){

    const taskValue=inputTask.value;
    if(taskValue.trim() === ""){
        alert("ENTER A TASK PLEASE!!!");
        return;
    }
    const li=document.createElement("li");
    li.textContent=taskValue;
    list.appendChild(li);
    inputTask.value="";

    const doneButton=document.createElement("button");
    const deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    doneButton.textContent="Done";
    li.appendChild(doneButton);
    li.appendChild(deleteButton);
    deleteButton.style.marginLeft="10px";
    deleteButton.style.padding="3px 6px";
    deleteButton.classList.add("delete-btn");
    doneButton.style.marginLeft="10px";
    doneButton.style.padding="3px 6px";

    deleteButton.addEventListener("click",()=>{
        list.removeChild(li);
    })

    doneButton.addEventListener("click",function(){
        
        li.classList.add("done");

    })

}