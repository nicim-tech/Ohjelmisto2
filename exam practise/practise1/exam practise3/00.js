"use strict";
const form = document.querySelector("form");
const input = document.querySelector("#email");
const list = document.querySelector("#names");

form.addEventListener("submit", function (evt) {
    evt.preventDefault();
    const li = document.createElement("li");
    li.innerText = input.value;
    list.appendChild(li);
});