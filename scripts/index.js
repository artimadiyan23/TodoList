import { todayDate } from "./data/date.js";

const date = document.querySelector(".header__date p");
date.textContent = todayDate();

const input = document.querySelector(".input");
const addButton = document.querySelector(".input-btn");
const ul = document.querySelector(".lists")

addButton.addEventListener("click", (e)=>{
    const id = crypto.randomUUID();
    let inputValue = input.value.trim();
    if (!inputValue) {
        input.value = "";
        return;
    }
    let html = `
        <li>
            <div class="list__item">
                <label for="${id}" class="list__item__check">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M7 12.5l3.2 3.2L17.8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </label>
                <input type="checkbox" id="${id}" name="check" class="list__item__checkbox">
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
    ul.insertAdjacentHTML("afterbegin", html);
    input.value = "";
})