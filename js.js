const buttonpage1 = document.querySelector(".page1button");
const buttonpage2 = document.querySelector(".page2button")
const buttonpage3 = document.querySelector(".page3button")
const buttonpage5 = document.querySelector(".page5button")
const buttonpage6 = document.querySelector(".page6button")
const buttonpage7 = document.querySelector(".page7button")
const buttonpage9 = document.querySelector(".page9button")


const page1 = document.querySelector(".page1");
const page2 = document.querySelector(".page2")
const page3 = document.querySelector(".page3")
const pagecorrect = document.querySelector(".pagecorrect")
const page5 = document.querySelector(".page5")
const page6 = document.querySelector(".page6")
const page7 = document.querySelector(".page7")
const page8 = document.querySelector(".page8")
const page9 = document.querySelector(".page9")
const page10 = document.querySelector(".page10")

let pagecorrectP = document.querySelector(".pagecorrect p")


buttonpage1.addEventListener("click", function () {
    page1.style.display = "none";
    page2.style.display = "block";
});

buttonpage2.addEventListener("click", function () {
    page2.style.display = "none";
    page3.style.display = "block";
})

buttonpage3.addEventListener("click", function () {
    page3.style.display = "none";
    pagecorrect.style.display = "block"
    pagecorrectP.textContent = "Питання 1"

    setTimeout(function () {
        pagecorrect.style.display = "none"
        page5.style.display = "block"
    }, 2000)
})

buttonpage5.addEventListener("click", function () {
    page5.style.display = "none";
    pagecorrect.style.display = "block"
    pagecorrectP.textContent = "Питання 2"

    setTimeout(function () {
        pagecorrect.style.display = "none"
        page6.style.display = "block"
    }, 2000)
})

buttonpage7.addEventListener("click", function () {
    page7.style.display = "none";
    pagecorrect.style.display = "block"
    pagecorrectP.textContent = "Питання 4"

    setTimeout(function () {
        pagecorrect.style.display = "none"
        page8.style.display = "block"
    }, 2000)
})

buttonpage6.addEventListener("click", function () {
    page6.style.display = "none";
    pagecorrect.style.display = "block"
    pagecorrectP.textContent = "Питання 3"

    setTimeout(function () {
        pagecorrect.style.display = "none"
        page7.style.display = "block";
    }, 2000)
})

const P3CORRECT_CODE = "03121975";
const p3dots = document.querySelectorAll(".page3passwordpindots img");
const p3buttons = document.querySelectorAll(".page3passwordpins button")
let p3vvod = "";


p3buttons.forEach(function (p3button) {
    p3button.addEventListener("click", function () {
        if (p3vvod.length >= 8) return;
        p3vvod += p3button.textContent
        p3updateDots()
        if (p3vvod.length === 8) {
            if (p3vvod === P3CORRECT_CODE) {
                buttonpage3.disabled = false
            } else {
                p3vvod = ""
                p3updateDots()
            }
        }
    })
})


function p3updateDots() {
    p3dots.forEach(function (dot, index) {
        if (index < p3vvod.length) {
            dot.src = "img/fullpindot.svg"
        } else {
            dot.src = "img/ячейка пароля.svg"
        }
    })
}



const p5buttons = document.querySelectorAll(".page5passwordpins button")
const P5CORRECT_CODE = "01102000"
const p5dots = document.querySelectorAll(".page5passwordpindots img")
let p5vvod = ""

p5buttons.forEach(function (p5button) {
    p5button.addEventListener("click", function () {
        if (p5vvod.length >= 8) return;
        p5vvod += p5button.textContent
        p5updateDots()
        if (p5vvod.length === 8) {
            if (p5vvod === P5CORRECT_CODE) {
                buttonpage5.disabled = false
            } else {
                p5vvod = ""
                p5updateDots()
            }
        }
    })
})

function p5updateDots() {
    p5dots.forEach(function (p5dot, index) {
        if (index < p5vvod.length) {
            p5dot.src = "img/fullpindot.svg"
        } else {
            p5dot.src = "img/ячейка пароля.svg"
        }
    })

}


const p6buttons = document.querySelectorAll(".page6passwordpins button")
const P6CORRECT_CODE = "06062001"
const p6dots = document.querySelectorAll(".page6passwordpindots img")
let p6vvod = ""

p6buttons.forEach(function (p6button) {
    p6button.addEventListener("click", function () {
        if (p6vvod.length >= 8) return;
        p6vvod += p6button.textContent
        p6updateDots()
        if (p6vvod.length === 8) {
            if (p6vvod === P6CORRECT_CODE) {
                buttonpage6.disabled = false
            } else {
                p6vvod = ""
                p6updateDots()
            }
        }
    })
})

function p6updateDots() {
    p6dots.forEach(function (p6dot, index) {
        if (index < p6vvod.length) {
            p6dot.src = "img/fullpindot.svg"
        } else {
            p6dot.src = "img/ячейка пароля.svg"
        }
    })

}

const p7buttons = document.querySelectorAll(".page7passwordpins button")
const P7CORRECT_CODE = "29122012"
const p7dots = document.querySelectorAll(".page7passwordpindots img")
let p7vvod = ""

p7buttons.forEach(function (p7button) {
    p7button.addEventListener("click", function () {
        if (p7vvod.length >= 8) return;
        p7vvod += p7button.textContent
        p7updateDots()
        if (p7vvod.length === 8) {
            if (p7vvod === P7CORRECT_CODE) {
                buttonpage7.disabled = false
            } else {
                p7vvod = ""
                p7updateDots()
            }
        }
    })
})

function p7updateDots() {
    p7dots.forEach(function (p7dot, index) {
        if (index < p7vvod.length) {
            p7dot.src = "img/fullpindot.svg"
        } else {
            p7dot.src = "img/ячейка пароля.svg"
        }
    })

}

buttonpage9.addEventListener("click", function () {
    page9.style.display = "none"
    page10.style.display = "block"
    document.querySelector(".page10 video").play()
})


// ===== ПЯТНАШКИ (страница 8) =====
const page8caption = document.querySelector(".page8caption");
const pazzleBox = document.querySelector(".pazzle");

const PIECES_FOLDER = "img/нарезаные картинки/";
const TILE_SIZE = 104; // размер одного кусочка в px
const EMPTY_TILE = 9; // номер убранного кусочка

// стартовый порядок (слева направо, сверху вниз). 9 = пустая клетка
let puzzleState = [2, 1, 3, 4, 6, 5, 7, 8, 9];

const puzzleTiles = {};
let puzzleGap = 0;
let puzzleLocked = false;

// создаём картинки
puzzleState.forEach(function (n) {
    const img = document.createElement("img");
    img.src = PIECES_FOLDER + n + ".png";
    img.alt = "";
    img.draggable = false;
    if (n === EMPTY_TILE) img.classList.add("empty");
    img.addEventListener("click", function () {
        moveTile(n);
    });
    pazzleBox.appendChild(img);
    puzzleTiles[n] = img;
});

// ставит каждый кусочек на своё место
function renderPuzzle() {
    puzzleState.forEach(function (n, pos) {
        const col = pos % 3;
        const row = Math.floor(pos / 3);
        puzzleTiles[n].style.left = col * (TILE_SIZE + puzzleGap) - puzzleGap + "px";
        puzzleTiles[n].style.top = row * (TILE_SIZE + puzzleGap) - puzzleGap + "px";
    });
}

// клик по кусочку: двигаем, если рядом пустая клетка
function moveTile(n) {
    if (puzzleLocked) return;

    const pos = puzzleState.indexOf(n);
    const emptyPos = puzzleState.indexOf(EMPTY_TILE);

    const dx = Math.abs((pos % 3) - (emptyPos % 3));
    const dy = Math.abs(Math.floor(pos / 3) - Math.floor(emptyPos / 3));
    if (dx + dy !== 1) return;

    puzzleState[pos] = EMPTY_TILE;
    puzzleState[emptyPos] = n;
    renderPuzzle();

    // проверка: все кусочки на своих местах (1,2,3...9)
    const solved = puzzleState.every(function (v, i) {
        return v === i + 1;
    });
    if (solved) puzzleWin();
}

// анимация победы
function puzzleWin() {
    puzzleLocked = true;

    // 1. кусочки раздвигаются
    setTimeout(function () {
        puzzleGap = 10;
        renderPuzzle();
    }, 400);

    // 2. появляется 9-й кусочек
    setTimeout(function () {
        puzzleTiles[EMPTY_TILE].classList.remove("empty");
    }, 1200);

    // 3. сжимаются в одну фотографию
    setTimeout(function () {
        puzzleGap = 0;
        renderPuzzle();
        Object.values(puzzleTiles).forEach(function (img) {
            img.style.borderRadius = "0";
        });
    }, 2100);

    // 4. появляется надпись
    setTimeout(function () {
        page8caption.classList.add("show");
    }, 3000);

    // 5. следующая страничка
    setTimeout(function () {
        page8.style.display = "none";
        page9.style.display = "block";
    }, 6000);
}

renderPuzzle();




const page10frame = document.querySelector(".page10 iframe")
const YOUTUBE_ID = "CQmuMp-eykA"

buttonpage9.addEventListener("click", function () {
    page9.style.display = "none"
    page10.style.display = "block"
    page10frame.src = "https://www.youtube.com/embed/" + YOUTUBE_ID + "?autoplay=1&playsinline=1&rel=0"
})