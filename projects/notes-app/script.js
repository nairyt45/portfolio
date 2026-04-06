function saveNote(){

let text =
document.getElementById("noteInput").value.trim()

if(text==="") return



let div =
document.createElement("div")

div.className="note"



div.innerHTML =
text +
"<span class='delete' onclick='removeNote(this)'>X</span>"



document
.getElementById("notes")
.appendChild(div)



document.getElementById("noteInput").value=""

}



function removeNote(el){

el.parentElement.remove()

}