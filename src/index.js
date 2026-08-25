import { power } from "./js/count.js";
const form = document.querySelector("#form")
const output = document.querySelector("#output")
form.addEventListener("submit", (e)=>{
    e.preventDefault()
    const num = Number(e.currentTarget.elements.num.value)
    const pow = Number(e.currentTarget.elements.pow.value)
    output.textContent = `${power(num, pow)}`
})
