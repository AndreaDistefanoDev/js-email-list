const apiEndpoint = "https://flynn.boolean.careers/exercises/api/random/mail"
const ulEl = document.querySelector('ul')
const btnEl = document.querySelector('button')


const emailList = []

createLi()

btnEl.addEventListener('click', createLi)

