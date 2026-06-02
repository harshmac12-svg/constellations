function nextScreen(number) {

    const screens = document.querySelectorAll('.screen');

    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    document
        .getElementById('screen' + number)
        .classList.add('active');
}


function checkAnswer1() {

    const answer =
        document.getElementById('answer1')
        .value
        .toLowerCase();

    if (answer.includes('star hirachand marg')) {

        nextScreen(3);

    } else {

        document.getElementById('response1')
        .innerText = 'Signal corrupted.';
    }
}


function checkAnswer2() {

    const answer =
        document.getElementById('answer2')
        .value
        .toLowerCase();

    if (answer.includes('first kiss')) {

        nextScreen(4);

    } else {

        document.getElementById('response2')
        .innerText = 'Memory mismatch.';
    }
}


function checkAnswer3() {

    const answer =
        document.getElementById('answer3')
        .value
        .toLowerCase();

    if (answer.includes('albion')) {

        nextScreen(5);

    } else {

        document.getElementById('response3')
        .innerText = 'World not found.';
    }
}


let sequence = [];

function tapStar(letter) {

    sequence.push(letter);

    event.target.classList.add('active-star');

    const correct = ['S', 'T', 'A', 'R'];

    for (let i = 0; i < sequence.length; i++) {

        if (sequence[i] !== correct[i]) {

            sequence = [];

            document.getElementById('starMessage')
            .innerText = 'The stars lose their way.';

            return;
        }
    }

    if (sequence.length === 4) {

        document.body.classList.add('glitch');

        setTimeout(() => {

            document.body.classList.remove('glitch');

            const screens =
            document.querySelectorAll('.screen');

            screens.forEach(screen => {
                screen.classList.remove('active');
            });

            document
            .getElementById('finalScreen')
            .classList.add('active');

            startTypewriter();

        }, 1200);
    }
}

/* MOVING STARS */

const starsContainer =
document.getElementById('stars');

for(let i = 0; i < 120; i++) {

    const star =
    document.createElement('div');

    star.classList.add('star-bg');

    star.style.left =
    Math.random() * 100 + 'vw';

    star.style.top =
    Math.random() * 100 + 'vh';

    star.style.animationDuration =
    (5 + Math.random() * 10) + 's';

    star.style.opacity =
    Math.random();

    starsContainer.appendChild(star);
}

/* TYPEWRITER EFFECT */

const finalMessage =
"I can't promise to love you perfectly,\n\nbut I can promise to love you endlessly.\n\nEven the stars burn,\nbut my love for you will remain.";

let index = 0;

function startTypewriter() {

    const element =
    document.getElementById('typewriter');

    element.innerHTML = '';

    index = 0;

    function type() {

        if(index < finalMessage.length) {

            let char = finalMessage.charAt(index);

            if(char === '\n') {

                element.innerHTML += '<br>';

            } else {

                element.innerHTML += char;
            }

            index++;

            setTimeout(type, 45);
        }
    }

    type();
}