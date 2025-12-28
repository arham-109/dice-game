function dice_one(event) {
    event.preventDefault()

    let number = Math.random() * 6
    number = Math.round(number)
    number = Number(number)


    if (number === 1) {

        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-1 icon"></i>'
    }

    else if (number === 2) {
        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-2 icon"></i>'
    }

    else if (number === 3) {
        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-3 icon"></i>'
    }

    else if (number === 4) {
        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-4 icon"></i>'
    }

    else if (number === 5) {
        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-5 icon"></i>'
    }

    else {
        document.getElementById("dice-1").innerHTML = '<i class="bi bi-dice-6 icon"></i>'
    }

}

function dice_two(event) {

    let number = Math.random() * 6
    number = Math.round(number) + 1
    number = Number(number)

    if (number === 1) {
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 2) {
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 3) {
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 4) {
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 5) {
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else (
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    )




    console.log(number)

}

function both(event) {

    let number = Math.random() * 36
    number = Math.round(number) + 1
    number = Number(number)

    if (number === 1) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 2) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 3) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 4) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 5) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 6) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-1 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }
    else if (number === 7) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 8) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 9) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 10) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 11) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 12) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-2 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }
    else if (number === 13) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 14) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 15) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 16) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 17) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 18) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-3 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }
    else if (number === 19) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 20) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 21) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 22) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 23) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 24) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-4 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }
    else if (number === 25) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 26) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 27) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 28) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 29) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 30) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-5 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }
    else if (number === 31) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-1-fill icon"></i>`
    }
    else if (number === 32) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-2-fill icon"></i>`
    }
    else if (number === 33) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-3-fill icon"></i>`
    }
    else if (number === 34) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-4-fill icon"></i>`
    }
    else if (number === 35) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-5-fill icon"></i>`
    }
    else if (number === 36) {
        document.getElementById("dice-1").innerHTML = `<i class="bi bi-dice-6 icon"></i>`
        document.getElementById("dice-2").innerHTML = `<i class="bi bi-dice-6-fill icon"></i>`
    }

}