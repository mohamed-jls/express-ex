const nameInput = document.querySelector('input[type="text"')
const emailInput = document.querySelector('input[type="email"')
const ageInput = document.querySelector('input[type="number"')
const submit = document.querySelector('input[type="submit"')

const table = document.querySelector('table')

submit.addEventListener('click', async (e)=>{
    e.preventDefault()
    if(!nameInput.value || !emailInput.value || !ageInput.value){
        return alert('missing value(s)')
    }

    const newUser = {
        name: nameInput.value,
        email: emailInput.value,
        age: ageInput.value
    }

    const res = await fetch('/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUser)
    })

    const u = await res.json()
    createRow(u)
})

document.addEventListener('DOMContentLoaded', async () => {
    const res = await fetch('/users')
    const users = await res.json()

    for(let u of users){
        createRow(u)
    }
})

function createRow(user){
    const tr = document.createElement('tr')
    tr.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>`

    const delBtn = document.createElement('button')
    delBtn.textContent = '❌'
    delBtn.addEventListener('click', async function(){
        await fetch(`/users/${user.id}`, {
            method: 'DELETE',
        })
        this.parentElement.parentElement.remove()
    })

    const td = document.createElement('td')
    td.appendChild(delBtn)
    tr.appendChild(td)
    table.appendChild(tr)
}