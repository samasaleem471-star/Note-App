let mBtn = document.querySelector("#mbtn");

mBtn.addEventListener("click", () => {
  let note = document.querySelector("#input");
  let carts = document.querySelector(".notecontainer");

  carts.innerHTML += `
<div class="card" style="width: 18rem; ">
  <div class="card-body">
    <h2 class="card-title">${note.value}</h2>
    <a href="#" id="edit" onClick = "edit(event)" class="btn btn-primary">Edit</a>
    <a href="#" id="dlt" onClick = "dlt(event)" class="btn btn-primary">Delete</a>
  </div>
</div>`
  note.value = "";
});

// Edit Functionality
const edit = (event) =>{
  let updatedNote = prompt("Edit your note",event.target.parentNode.firstElementChild.innerHTML)
   event.target.parentNode.firstElementChild.innerHTML = updatedNote; 
}
// Delete Functionality
const dlt = (event) =>{
 event.target.parentNode.parentNode.remove();

}