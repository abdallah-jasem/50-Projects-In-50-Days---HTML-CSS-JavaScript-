

const panles = document.querySelectorAll('.panel');

const removeActiveClasses = function () {
    panles.forEach(panle => {
        panle.classList.remove('active');
    })
}

panles.forEach(panle => panle.addEventListener('click', () => {
    removeActiveClasses();
    panle.classList.add('active');
}))


