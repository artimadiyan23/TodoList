import { todayDate } from "./data/date.js";
import { listItem } from "./data/storage.js";

const date = document.querySelector(".header__date p");
date.textContent = todayDate();


const input = document.querySelector(".input");
const addButton = document.querySelector(".input-btn");
const ul = document.querySelector(".lists")
let html;

addButton.addEventListener("click", (e)=>{
    const id = crypto.randomUUID();
    const done = document.querySelector("#list__order__radio-3");
    let inputValue = input.value.trim();
    if (!inputValue) {
        input.value = "";
        return;
    }
    addList(inputValue, id);
    input.value = "";
    ul.insertAdjacentHTML("afterbegin", html);
    const checkbox = document.getElementById(`${id}`);
    listItem.savingData(id, inputValue, checkbox.checked);
    let items = listItem.getData();
    if (done.checked) {
        ul.innerHTML = "";
        let doneItem = items.filter((element) => {
            return element.checkbox === true;
        });
        doneItem.forEach((element) => {
            addList(element.text, element.id, element.checkbox);
            ul.insertAdjacentHTML("afterbegin", html);
        });
    }
    taskLeft();
})

listItem.getData().forEach((element) => {
    addList(element.text, element.id, element.checkbox);
    ul.insertAdjacentHTML("afterbegin", html);
    taskLeft();
});

function addList(inputValue, id, checkbox) {
    html = `
        <li data-id="${id}">
            <div class="list__item">
                <label for="${id}" class="list__item__check">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M7 12.5l3.2 3.2L17.8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </label>
                <input type="checkbox" id="${id}" name="check" ${(!checkbox) ? "" : "checked"} class="list__item__checkbox">
                <span>${inputValue}</span>
            </div>
            <div class="list__delete">
                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </li>
    `
}


ul.addEventListener("click", (e)=>{
    const inputCheckBox = e.target.closest(".list__item__checkbox");
    const liDataId = e.target.closest("li").dataset.id;
    if (!inputCheckBox) {
        return;
    } if (inputCheckBox) {
        inputCheckBox.toggleAttribute("checked");
        e.target.closest("li").classList.add("list__item--checked");
        listItem.checkboxData(liDataId, inputCheckBox.checked); 
    }
    taskLeft();
})

ul.addEventListener("animationend", (e)=>{
    e.target.closest("li").classList.remove("list__item--checked");
})


const listOrder = document.querySelector(".main__list-order");
const all = document.querySelector("#list__order__radio-1");
const active = document.querySelector("#list__order__radio-2");
const done = document.querySelector("#list__order__radio-3");

listOrder.addEventListener("change", (e)=>{
    let items = listItem.getData();
    if (all.checked) {
        all.setAttribute("checked", "");
        active.removeAttribute("checked");
        done.removeAttribute("checked");
        ul.innerHTML = "";
        items.forEach((element) => {
            addList(element.text, element.id, element.checkbox);
            ul.insertAdjacentHTML("afterbegin", html);
        });
    } else if (active.checked){
        all.removeAttribute("checked");
        done.removeAttribute("checked");
        active.setAttribute("checked", "");
        ul.innerHTML = "";
        let activeItem = items.filter((element) => {
            return element.checkbox === false;
        });
        activeItem.forEach((element) => {
            addList(element.text, element.id, element.checkbox);
            ul.insertAdjacentHTML("afterbegin", html);
        });
    } else if (done.checked) {
        all.removeAttribute("checked");
        active.removeAttribute("checked");
        done.setAttribute("checked", "");
        ul.innerHTML = "";
        let doneItem = items.filter((element) => {
            return element.checkbox === true;
        });
        doneItem.forEach((element) => {
            addList(element.text, element.id, element.checkbox);
            ul.insertAdjacentHTML("afterbegin", html);
        });
    }
})


listOrder.addEventListener("click", (e)=>{
    const clearItems = e.target.closest(".lists__delete button");
    if(!clearItems) {
        return;
    }
    if (clearItems) {
        ul.innerHTML = "";
        listItem.setData([]);
    }
    taskLeft();
})

ul.addEventListener("click", (e)=>{
    const clearItem = e.target.closest(".list__delete button");
    const targetItem = e.target.closest("li");
    const targetItemId = targetItem.dataset.id;
    if(!clearItem) {
        return;
    }
    if (clearItem) {
        targetItem.remove();
        listItem.deleteLi(targetItemId);
    }
    taskLeft();
})

function taskLeft() {
    const items = listItem.getData();
    const footerText1 = document.querySelector(".footer__first span");
    const footerText2 = document.querySelector(".footer__second span");
    let doneItem = items.filter((element) => {
            return element.checkbox === true;
    });
    let count = items.length - doneItem.length;
    let countPrecent = ((doneItem.length * 100) / (items.length)).toFixed(0);
    if (countPrecent === NaN) {
        countPrecent = 0;
    }
    footerText1.textContent = count;
    footerText2.textContent = countPrecent;
}