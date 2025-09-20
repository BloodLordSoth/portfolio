const textbox = document.getElementById('textbox')
const msg = document.getElementById('tag')
const form = document.getElementById('form')
const email = document.getElementById('email')
const subject = document.getElementById('subject')
const message = document.getElementById('message')
const succeed = document.getElementById('succeed')
const pic1 = document.getElementById('pic1')
const pic2 = document.getElementById('pic2')
const pic3 = document.getElementById('pic3')

function type(){
    const val = document.createElement('p')
    val.textContent = ''
    val.classList.add('val')
    const str = 'Hey! Welcome to my website, I\'m BloodLordSoth. Links to my work/Github are below. For any inquiries, a form has been provided for you. If you visit my Youtube, you best smash the like and subscribe button or I\'ll smash your face. kthx :) -BloodLordSoth'

    let i = 0
    function insert(){
        if (i < str.length){
            val.textContent += str.charAt(i)
            i++
            textbox.appendChild(val)
            setTimeout(insert, 80)
        }
    }
    insert()
}
setTimeout(() => {
    type()
    msg.style.animation = 'none'
    textbox.innerText = ''
}, 5000)

async function submit(){
    if (email.value.length === 0){
        window.alert('Email field is required.')
        return
    }

    if (subject.value.length === 0){
        window.alert('subject field is required.')
        return
    }

    if (message.value.length === 0){
        window.alert('Message field is required.')
        return
    }

    const dataObj = {
        email: email.value,
        subject: subject.value,
        message: message.value
    }

    const res = await fetch('/mail', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataObj)
    })

    subject.value = ''
    email.value = ''
    message.value = ''

    if (!res.ok){
        window.alert('There was a server error')
        return
    }

    succeed.style.display = 'block'

    setTimeout(() => {
        succeed.style.display = 'none'
    }, 2000)

}

form.addEventListener('submit', (e) => {
    e.preventDefault()
    submit()
})

pic1.addEventListener('click', () => {
    window.location.href = 'http://github.com/BloodLordSoth'
})

pic2.addEventListener('click', () => {
    window.location.href = 'https://www.youtube.com/@BloodLordSoth'
})

pic3.addEventListener('click', () => {
    window.location.href = 'https://www.boot.dev/u/bloodlordsoth'
})