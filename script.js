function check() {
    waga = document.getElementById('Waga').value
    wzrost = document.getElementById('Wzrost').value
    result = document.getElementById('result')
    klas = document.getElementById('klas')

    if ((waga == '' || wzrost == '') || (waga == NaN || wzrost == NaN)) {
        result.innerText = "Wprowadź poprawne dane!"
        result.style.color = "red"
        return
    }

    if (wzrost == 0 && waga != NaN) {
        result.innerText = "Ty głuptasie ^_o!"
        result.style.color = "pink"
        return
    }
    result.style.color = "black"
    wzrost = wzrost / 100
    BMI = waga / (wzrost * wzrost)
    result.innerHTML = ("Twoja BMI wynosi " + BMI)
    BMI = parseFloat(BMI)
    if (BMI < 18.5) {
        klas.innerHTML = "Klasyfikacja: Niedowaga"
        klas.style.color = "blue"
        return
    }
    if (18.6 < BMI && BMI < 24.9) {
        klas.innerHTML = "Klasyfikacja: Waga prawidłowa"
        klas.style.color = "green"
        return
    }
    if (25.0 < BMI && BMI < 29.9) {
        klas.innerHTML = ("Klasyfikacja: Nadwaga")
        klas.style.color = "orange"
        return
    }
    if (BMI > 30) {
        klas.innerHTML = ("Klasyfikacja: Otyłość")
        klas.style.color = "red"
        return
    }

}

checkbtn = document.getElementById('Check-btn')
checkbtn.addEventListener("click", check)