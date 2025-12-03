let redBtn=document.querySelector("#red");
let yellowBtn =document.querySelector("#yellow")
let greenBtn =document.querySelector("#green")
let colorsBtn=document.querySelectorAll(".color")
let notesContainer= document.querySelector(".notesContainer")
let clockContaoner = document.querySelector(".clock")
let count=document.querySelectorAll(".count");
let hrs=document.querySelector(".hrs")
let mins=document.querySelector(".mins")
let secs=document.querySelector(".secs")
let themeBtn=document.querySelector(".backgroundChanger")
let noteCreatorBtn=document.querySelector("#noteCreator")
let deletebutton=document.querySelector("#deleteBtn")


//color pallete
colorsBtn.forEach(color=>{
    color.addEventListener("click",()=>{
        let btnColor=color.id;
        notesContainer.style.backgroundColor=btnColor;
    })
})

//digital clock
 setInterval(()=>{
    
    let currentTime= new Date();
hrs.textContent= currentTime.getHours();
mins.textContent=currentTime.getMinutes();
secs.textContent=currentTime.getSeconds();

 
 
    let secsEl=parseInt(secs.textContent) 
    let hrsEl=parseInt(hrs.textContent)
    let minsEl=parseInt(mins.textContent)
    if(hrsEl<10){
        hrsEl="0"+hrsEl
    }
    hrs.textContent=hrsEl

    if(minsEl<10){
        minsEl="0"+minsEl
    }
    mins.textContent=minsEl

    if (secsEl < 10){
      secsEl =  "0" + secsEl
    }
    secs.textContent=secsEl
}, 1000)


//ThemeChange
themeBtn.addEventListener("click", ()=>{
    notesContainer.style.backgroundColor="";
    themeBtn.classList.toggle("active")
    notesContainer.classList.toggle("active")
})


//Create a sticky note

noteCreatorBtn.addEventListener("click", ()=>{
    let notesWrapper=document.createElement("div")
    notesWrapper.classList.add("notesContainer")
    let notes=document.createElement("div")
    notes.classList.add("notes")
    notesContainer.appendChild(notes)
  let textarea=document.createElement("textarea")
    textarea.id="notesInput"
    notes.appendChild(textarea)
    let btnwrap=document.createElement("div")
    btnwrap.classList.add("btnCont")
    notes.appendChild(btnwrap)

    let editbutton= document.createElement("button")
    editbutton.innerHTML="&#x2712"
    editbutton.id="editBtn"
    btnwrap.appendChild(editbutton)

    let deletebutton=document.createElement("button")
    deletebutton.innerHTML="&#x1F5D1"
    deletebutton.id="deleteBtn"
    btnwrap.appendChild(deletebutton)

    //console.log(notesContainer)
    deletebutton.addEventListener("click",()=>{
        let container= deletebutton.closest(".notes")
        container.remove()
    })

    textarea.disabled=true;

    editbutton.addEventListener("click", ()=>{
       textarea.disabled=false
    
    })
    
})
