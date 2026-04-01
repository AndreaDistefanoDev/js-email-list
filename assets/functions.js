//Function for create email list

function createLi() {
    for (let i = 0; i < 10; i++) {
        fetch(apiEndpoint)
            .then(response => response.json())
            .then(data => {
                const email = data.response
                emailList.push(email)
                const liEl = document.createElement("li")
                liEl.innerHTML = email
                ulEl.appendChild(liEl)

            })
    }
}

function generateEmail() {
    btnEl.addEventListener('click', function (e) {
        e.preventDefault()
        ulEl.innerHTML = ''
        for (let i = 0; i < 10; i++) {
            fetch(apiEndpoint)
                .then(response => response.json())
                .then(data => {
                    const email = data.response
                    emailList.push(email)
                    const liEl = document.createElement("li")
                    liEl.innerHTML = email
                    ulEl.appendChild(liEl)

                })

        }
    })
}