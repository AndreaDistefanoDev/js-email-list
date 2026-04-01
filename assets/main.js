const apiEndpoint = "https://flynn.boolean.careers/exercises/api/random/mail"
const ulEl = document.querySelector('ul')
const btnEl = document.querySelector('button')


const emailList = []

createLi()
/* for (let i = 0; i < 10; i++) {
  fetch(apiEndpoint)
.then(response=>response.json())
.then(data=>{
    const email =data.response
    emailList.push(email)
    const liEl= document.createElement("li")
    liEl.innerHTML=email
    ulEl.appendChild(liEl)

})

 
    
} */

generateEmail()

/* btnEl.addEventListener('click',function(e){
    e.preventDefault()
    ulEl.innerHTML=''
    for (let i = 0; i < 10; i++) {
  fetch(apiEndpoint)
.then(response=>response.json())
.then(data=>{
    const email =data.response
    emailList.push(email)
    const liEl= document.createElement("li")
    liEl.innerHTML=email
    ulEl.appendChild(liEl)

})

}}) */
