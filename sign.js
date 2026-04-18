const signbtn = document.querySelector('.signin_section');
const sinbtn = document.querySelector('.sign_btn');
const cancelbtn = document.querySelector('.close-signin');

if (sinbtn && signbtn) {
    sinbtn.addEventListener('click', () => {
        console.log("button is activated");
        signbtn.classList.add('active');
    });
}

if (cancelbtn && signbtn) {
    cancelbtn.addEventListener('click', () => {
        console.log("button is deactivated");
        signbtn.classList.remove('active');
    });
}
