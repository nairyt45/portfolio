function addTask(){

let input =
document.getElementById("taskInput")

let task =
input.value.trim()



if(task === ""){

return

}



let li =
document.createElement("li")



li.innerHTML =

task +

"<span class='delete' onclick='removeTask(this)'>X</span>"



document
.getElementById("taskList")
.appendChild(li)



input.value = ""

}



function removeTask(el){

el.parentElement.remove()

}