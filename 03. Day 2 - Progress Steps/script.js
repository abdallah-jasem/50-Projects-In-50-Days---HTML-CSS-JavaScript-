


const btnNext = document.querySelector('.next');

const btnPrev = document.querySelector('.prev');




const circles = document.querySelectorAll('.circle');

console.log(circles.length);

const ProgressNumber = circles.length - 1;
let Progre = 0;

btnNext.addEventListener('click', function () {

    if (Progre > ProgressNumber) {
        return
    }

    console.log(Progre)
    circles[Progre].classList.add('active');
    Progre += 1;




    if (ProgressNumber + 1 === Progre) {
        setTimeout(() => {
            circles.forEach(circle => {
                circle.classList.remove('active');
            });
            Progre = 0;
            btnNext.classList.remove('active');
        }, 1000); // ✅ 5-second delay
    }


    btnPrev.classList.remove('active');
    btnNext.classList.add('active');

});

btnPrev.addEventListener('click', function () {

    if (Progre < 0) {
        return;
    }

    circles[Progre].classList.remove('active');

    if (!(Progre === 0)) {
        Progre -= 1;
    }

    console.log(Progre)

    btnNext.classList.remove('active');
    btnPrev.classList.add('active');
});  