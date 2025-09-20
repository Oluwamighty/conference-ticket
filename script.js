
const form = document.querySelector("#form")
const dropArea = document.querySelector(".drop-area")
const inputFile = document.querySelector("#avatar");
const imageView = document.querySelector(".avatar-image");
const imageDiv = document.querySelector(".img-view");


inputFile.addEventListener("change", uploadImage);



function card(){
    const card = document.createElement("div")
    card.classList.add("card");
    card.innerHTML = `
        <button class= "card-btn remove">Remove image</button>
        <button class= "card-btn change">Change image</button>
         `
  dropArea.replaceChild(card, dropArea.lastChild)
}

// uploadind Image from click
function uploadImage(){
  formValidation(inputFile);
  let imgLink = URL.createObjectURL(inputFile.files[0]) ;
  console.log(imgLink)
  imageView.src = imgLink;
  document.querySelector(".drag").innerHTML = "";
  card();
  
  // remove image button
  document.querySelector(".remove").addEventListener("click", (e)=>{
    e.preventDefault();
    imageView.src = "assets/images/icon-upload.svg"
  });

  // change immage button event
  document.querySelector(".change").addEventListener("click", (e)=>{
    e.preventDefault();

    document.querySelector("#avatar").click()

  })
}
    // let avatar = inputFile.files[0];
    // console.log(avatar)
    



// submit event handler
form.addEventListener("submit", function(event){
  const nameField = document.querySelector("#fname").value;
  const emailField = document.querySelector("#email").value;
  const gitUserField = document.querySelector("#git-username").value;

  // event.preventDefault();

  let avatar = imageView.src;
  // localStorage.setItem("image", avatar)
  // ticketAvatar.scr = localStorage.getItem("image")
  const formData = {
    name: nameField,
    email: emailField,
    git: gitUserField,
    image: avatar
  }
  localStorage.setItem("userData", JSON.stringify(formData))
  window.location.href = "success.html";
  // displaySavedData();
});

function formValidation(inputFile){
  const maxImageSize = 500 * 1024;
  let message = document.querySelector(".validation-message");
  const file = inputFile.files[0];
  if (file.size > maxImageSize){
    let hint = document.querySelector(".message");
    hint.style.display = "none";
    message.textContent = "File too large! please upload a photo under 500KB"
    inputFile.value = null;
    return false;
  }else{
    message.textContent = "";
    return true;
  }
}



dropArea.addEventListener("drop", dropHandler);
// drag and drop handler
function dropHandler(ev) {
  console.log("Drop");
  ev.preventDefault();
  for (const item of ev.dataTransfer.items) {
    if (item.kind === "string" && item.type.match("^text/plain")) {
      // This item is the target node
      item.getAsString((s) => {
        ev.target.appendChild(document.getElementById(s));
      });
    } else if (item.kind === "string" && item.type.match("^text/html")) {
      // Drag data item is HTML
      console.log("… Drop: HTML");
    } else if (item.kind === "string" && item.type.match("^text/uri-list")) {
      // Drag data item is URI
      console.log("… Drop: URI");
    } else if (item.kind === "file" && item.type.match("^image/")) {
      // Drag data item is an image file
      const f = item.getAsFile();
      console.log(f)
      let objectfile = URL.createObjectURL(f);
      imageView.src = objectfile;
        card();
        dropArea.appendChild(card)
    //   console.log("… Drop: File");
    }
    
  }
}
window.addEventListener("dragover", (e)=>{
    e.preventDefault();
});
window.addEventListener("drop", (e)=>{
    e.preventDefault();
});

