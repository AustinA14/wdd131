const restartBtn = document.querySelector(".restart-btn");
const stage = document.querySelector("#stage");
const menu_button = document.querySelector(".menu-button");
const logo = document.querySelector("#logo");

const levels = [
    {
        html: `
            <h1>Welcome to the Rage Baiter</h1>
            <h2>Click <button class="real-start" tabindex="-1">start</button> to begin</h2>
            <div class="sub-stage1" aria-label="level one">
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
                <button class="fake-start">Start</button>
            </div>
        `,
        setup: function(succeed) {
            let startBtn = stage.querySelector(".real-start");
            startBtn.addEventListener("click", e => {
                succeed();
            });
        }
    },
    {
        html: `
            <h2>Hit the button to go to the next level</h2>
            <div class="sub_stage2" aria-label="level two">
                <button id="tab-btn">Just do it</button>
            </div>
            <div id="fake-cursor"></div>
        `,
        setup: function(succeed) {
            let button = stage.querySelector("#tab-btn");
            const fakeCursor = stage.querySelector("#fake-cursor");
            const sub_stage2 = stage.querySelector(".sub_stage2");
            sub_stage2.addEventListener('mousemove', e => {
                let fakeX = window.innerWidth - e.clientX;
                let fakeY = window.innerHeight - e.clientY;

                fakeCursor.style.left = `${fakeX}px`;
                fakeCursor.style.top = `${fakeY}px`;
            });
            button.addEventListener("keydown", e => {
                if (e.key === 'Enter') {
                    succeed();
                }
            });
        }
    },
    {
        html: `
            <h2>Corporate needs you to find the difference between this picture and this picture.</h2>
            <h3>Hint: (Your cursor will change when you are hovering over the button)</h3>
            <div class="sub-stage3" aria-label="level three">
                <div class="identical-images">
                    <img src="images/waldo-img.jpg" alt="Waldo Image 1">
                    <img src="images/waldo-img.jpg" alt="Waldo Image 2">
                </div>
                <button id="img-btn" tabindex="-1"></button>
            </div>
        `,
        setup: function(succeed) {
            let button = stage.querySelector("#img-btn");
            button.addEventListener('mouseup', e => {
                if (e.button === 0) {
                    succeed();
                }
            });
        }
    },
    {
        html: `
            <h2>🎶 Put the cat in the cradle 🎶</h2>
            <div class="sub-stage4" aria-label="level four">
                <img id="cat-img" src="images/drag-cat.webp" alt="cat image">
                <div class="cradle-div">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img id="dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                    <img class="not-dropzone" src="images/cat-cradle.webp" alt="cradle image">
                </div>
            </div>
        `,
        setup: function(succeed) {
            let cat = stage.querySelector("#cat-img");
            let dropzone = stage.querySelector("#dropzone");
            let not_dropzone = stage.querySelectorAll(".not-dropzone");
            cat.addEventListener('dragstart', () => {
                cat.style.opacity = '0.5';
            });
            cat.addEventListener('dragend', () => {
                cat.style.opacity = '1';
            });
            dropzone.addEventListener('dragover', e => {
                e.preventDefault();
            });
            not_dropzone.forEach(zone => {
                zone.addEventListener('dragover', e => {
                e.preventDefault();
            });
            })
            dropzone.addEventListener('drop', e => {
                e.preventDefault();
                succeed();
            });
        }
    },
    {
        html: `
            <h2>Find the hidden button and click it!</h2>
            <div class="sub-stage5" aria-label="level five">
                <button id="hidden-btn">That was easy!</button>
            </div>
        `,
        setup: function(succeed) {
            let hidden_btn = stage.querySelector("#hidden-btn");
            hidden_btn.addEventListener('click', e => {
                succeed();
            });
        }
    },
    {
        html: `
            <h2>Great job, all finished!</h2>
            <br>
            <div class="sub-stage6" aria-label="level six">
                <h3>...or is there something else? Can you find the secret level?</h3>
                <h3>Use what you've learned!</h3>
            </div>
        `,
    },
]

let currentLvl = 0

restartBtn.addEventListener("click", e => {
    currentLvl = 0;
    buildLvl(currentLvl);
});

function nextLvl() {
    currentLvl++;
    if(currentLvl >= levels.length) {
        return;
    }
    buildLvl(currentLvl);
}

function buildLvl(index) {
    stage.replaceChildren();
    let level = levels[index]
    stage.innerHTML = level.html;
    level.setup(nextLvl)
}

menu_button.addEventListener("click", e => {
    if(logo.style.display == "none") {
        logo.style.display = "block";
    }
    else {
        logo.style.display = "none";
    }
})

buildLvl(0)