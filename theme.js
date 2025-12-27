const button = document.querySelectorAll('.button')
console.log(button);
const body = document.querySelector('body')
console.log(body);
button.forEach(function(box){
    console.log(box);
    box.addEventListener('click', function(e){
        console.log(e);
        console.log(e.target);
        switch (e.target.id) {
            case 'lavender':
                body.style.backgroundColor = 'rgb(198, 133, 208)'
                break;
            case 'green':
                body.style.backgroundColor = 'rgb(117, 211, 100)'
                break;
            case 'blue':
                body.style.backgroundColor = 'rgb(110, 190, 230)'
                break;
            case 'grey':
                body.style.backgroundColor = 'rgb(163, 163, 163)'
        }
    })
})