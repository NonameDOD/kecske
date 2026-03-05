


let lenyomottIndex = -1;
                
const balpart = Array("kepek/kecske2.png","kepek/kaposzta.png","kepek/farkas.png")
const jobbpart = Array(3);
const csonak_ = Array(1);
init()
kepek()
function init() {
    let balpart2 = document.getElementById("bal")
    for (let index = 0; index < balpart.length; index++) {
        balpart2.innerHTML += `<img src=${balpart[index]}>`;
    }
    let csonak = document.getElementById("csonak")
    csonak.innerHTML += `<button id="balgomb">Balra</button>
    <img src="kepek/csonak.png" alt="csonak">
    <button id="jobbgomb">Jobbra</button>`
}

function megjelenit() {
    let balpart2 = document.getElementById("bal")
    balpart2.innerHTML ="";
    for (let index = 0; index < balpart.length; index++) {
        if (balpart[index] != "") {
            balpart2.innerHTML += `<img src=${balpart[index]}>`;
        }
    }
}

function kepek() {
    const kepek = document.querySelectorAll("img")
    console.log(kepek)
    kepek[0].addEventListener("click",kecskeKezelo)
    kepek[1].addEventListener("click",kaposztaKezelo)
    kepek[2].addEventListener("click",farkasKezelo)
    kepek[3].addEventListener("click",csonakKezelo)
    let gombjobb = document.getElementById("jobbgomb")
    gombjobb.addEventListener("click",jobbpart_)
}

function kecskeKezelo() {
    if (lenyomottIndex == -1) {
        console.log("kecske");
        lenyomottIndex = 0;
    }
    
}
function kaposztaKezelo() {
    if (lenyomottIndex == -1) {
        console.log("kaposzta")
        lenyomottIndex = 1;
    }
}
function farkasKezelo() {
    if (lenyomottIndex == -1) {
        console.log("farkas");
        lenyomottIndex = 2;
    }
}
function jobbpart_() {
    console.log("igen")
    if (lenyomottIndex != -1) {
        let csonak = document.getElementById("jobb")
        let str = `<img src=${balpart[lenyomottIndex]}>`
        jobbpart[lenyomottIndex] = "";
        csonak.innerHTML += str
        megjelenit();
        lenyomottIndex = -1;
    }
}

function csonakKezelo() {
    if (lenyomottIndex != -1) {
        let csonak = document.getElementById("csonak")
        let str = `<img src=${balpart[lenyomottIndex]}>`
        csonak_.push(balpart[lenyomottIndex]);
        balpart[lenyomottIndex] = "";
        csonak.innerHTML += str
        megjelenit();
        lenyomottIndex = -1;
    }
}