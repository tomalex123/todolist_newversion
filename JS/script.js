
let menu = document.querySelector('#menu')

menu.style.cssText = `
    width: 100%;
    height: 60px;
    background-color: teal;
    display: flex;
    justify-content: start;
    align-items: center;    
    box-shadow: 0 15px 25px -10px rgb(70, 66, 66);   
    
`

let menuList = document.querySelector('.menuList')

menuList.style.cssText = `
    display: flex;
    width: 50%;
    justify-content: space-between;
    margin-left: 50px
`

let listItems = document.querySelectorAll('li')

for (let i = 0; i < listItems.length; i++) {
    listItems[i].style.cssText = `
        list-style: none
    `
}

let links = document.querySelectorAll('a')

for (let i = 0; i < links.length; i++) {
    links[i].style.cssText = `
        color: blanchedalmond;
        text-decoration: none;
        font-size: 20px;
        font-weight: bold;
        letter-spacing: 3px;
        padding: 5px 10px;
        transition: 1s;    
    `
}

/** ********To Do Date and Time************** */

let pDemo = document.querySelector("#demo")
let x = document.querySelector('#btn');
x.addEventListener("click", (e)=>{
    e.preventDefault()
    x.innerHTML = Date();
    pDemo.innerHTML = Date()
})


/** ********To Do LIST************** */

let input = document.querySelector("#input"); 
let btn = document.querySelector(".addBtn");

//Set new data to local storage

btn.addEventListener("click", function () {    
    let id = 1;  

    if (localStorage.getItem('id')) {
        id = +localStorage.getItem('id') + 1
    }

    localStorage.setItem(`id`, id);
    localStorage.setItem(`username_${id}`, input.value);
    localStorage.setItem(`isCompleted_${id}`, false);

    showTitle();
});

//Get data from local storage and write to ol list.

function showTitle() {
    ol.innerHTML = '';
    
    let count = localStorage.getItem('id');
    
    let number = 1; // ← отдельный счётчик для вывода  
    
    for (let i = 1; i <= count; i++) {
        let username = localStorage.getItem(`username_${i}`);    
        
        if (username) {
            ol.innerHTML += `
            <label for=""><li onclick='checkTask(this)'class='task'>
            <span class='chbk'><input type="checkbox" name="check" id="box">
            </span>
            ${number++} .
            ${username}
            <span onclick='remove(${i})' class='close'><i class="fa-sharp-duotone fa-solid fa-trash"></i></span></li>
            </label>    
            `
        }
    }
    input.value = '';
}

// Use remove button to erase ol list element 

function remove(id) {
    localStorage.removeItem(`username_${id}`)
    showTitle()
}

//   

const li = document.querySelector(".task");
const checkBox = document.querySelector("#box");

function checkTask(li) {
    li.classList.toggle('checked');
    
    if (li.classList.contains('checked')) {
        checkBox.checked = true;
    } else {
        checkBox.checked = false;
    } 
}

showTitle();





//***************OLD********************* */



// function newElement() {

//     let id = 1    

//     if (localStorage.getItem('id')) {
//         id = +localStorage.getItem('id') + 1
//     }

//     localStorage.setItem(`id`, id);
//     localStorage.setItem(`username_${id}`, input.value);
//     localStorage.setItem(`isCompleted_${id}`, true);

//     showTitle()
// }


// // Клик по li — ставим/убираем галочку
// li.addEventListener("click", () => {
//   li.classList.toggle("checked");
//   checkBox.checked = li.classList.contains("checked");
// });

// // Клик по чекбоксу — добавляем/удаляем класс
// checkBox.addEventListener("change", () => {
//   if (checkBox.checked) {
//     li.classList.add("checked");
//   } else {
//     li.classList.remove("checked");
//   }
// });