const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')
const input3 = document.getElementById('input3')
const input4 = document.getElementById('input4')
const input5 = document.getElementById('input5')


const right1 = document.getElementById('right1')
const right2 = document.getElementById('right2')
const right3 = document.getElementById('right3')
const right4 = document.getElementById('right4')
const right5 = document.getElementById('right5')


input1.addEventListener('keyup', (e) => {
    if(input1.value === "Where's the teacher's coat") {
        input1.style.color = 'darkorange'
        right1.style.visibility = 'visible'
        const audio = document.getElementById('rightSound')
        audio.play()
        document.getElementById('input2').focus()
    }
})

input2.addEventListener('keyup', (e) => {
    if(input2.value === "Where's the students' cafeteria") {
        input2.style.color = 'darkorange'
        right2.style.visibility = 'visible'
        const audio = document.getElementById('rightSound')
        audio.play()
        document.getElementById('input3').focus()
    }
})

input3.addEventListener('keyup', (e) => {
    if(input3.value === "Where's the teachers' room") {
        input3.style.color = 'darkorange'
        const audio = document.getElementById('rightSound')
        audio.play()
        right3.style.visibility = 'visible'
        document.getElementById('input4').focus()
    }
})

input4.addEventListener('keyup', (e) => {
    if(input4.value === "Where are the students' test papers") {
        input4.style.color = 'darkorange'
        const audio = document.getElementById('rightSound')
        audio.play()
        right4.style.visibility = 'visible'
        document.getElementById('input5').focus()
    }
})

input5.addEventListener('keyup', (e) => {
    if(input5.value === "Where's the teacher's book bag") {
        input5.style.color = 'darkorange'
        const audio = document.getElementById('rightSound')
        audio.play()
        right5.style.visibility = 'visible'
        document.getElementById('input6').focus()
    }
})





