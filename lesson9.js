//Формы
//value, checked
//disabled, hidden
//Отправка данных имитация

const dataForm = document.querySelector('#dataForm');
const btnSubmit = document.querySelector('button[type="submit"]');
const login = document.querySelector('.login');
const inputPassword = document.querySelector('.inputPassword');
const email = document.querySelector('.email');
const checkedbox = document.querySelector('.checkBox');
//console.log(dataForm.login, dataForm.password, dataForm.email, dataForm.agree);

//const savePass = 'jardas123';

btnSubmit.addEventListener('click', (e) => {
    e.preventDefault();

    if(inputPassword.value.length >= 6 && checkedbox.checked === true) {

        const data = {
            login: login.value,
            password: inputPassword.value,
            email: email.value,
            check: checkedbox.checked
        }

        console.log(data);

        setTimeout(() => {
            alert('Данные отправлены!');
        }, 1500);

        dataForm.reset();

    } else {
        alert('Error...');
    }
});


//btnSubmit.addEventListener('click', (e) => {
//    e.preventDefault();

//    //console.log(login.value);
//    //console.log(inputPassword.value);
//    //console.log(email.value);
//    //console.log(checkedbox.checked);


//    if(inputPassword.value.length >= 8 && checkedbox.checked === true) {
//        if(inputPassword.value === savePass) {
//            alert('Добро пожаловать! ' + login.value);
//        };

//        const data = {
//            login: login.value,
//            password: inputPassword.value,
//            email: email.value,
//            rules: checkedbox.checked
//        };

//        inputPassword.style.border = 'initial';

//        setTimeout(() => {
//            alert('Данные отправленые!');
//            console.log(data);
//            dataForm.reset();

//        }, 1500);

//    } else if(inputPassword.value.length < 8) {
//        inputPassword.style.border = '1px solid red';
//        alert('Короткий пароль!');
//    } else if(checkedbox.checked === false) {
//        alert('Вы не согласились с правилами!');
//    };


//});




//btnSubmit.addEventListener('click', (e) => {
//    e.preventDefault();

//    //console.log(login.value);
//    //console.log(inputPassword.value);
//    //console.log(email.value);
//    //console.log(checkedbox.checked);

//    const data = {
//        login: login.value,
//        password: inputPassword.value,
//        email: email.value,
//        rules: checkedbox.checked
//    };

//    console.log('Data sent: ', data);
    
//    dataForm.reset();
    
//});



//Имитация отправки дaнных
//const form = document.querySelector('#dataForm');

//form.addEventListener("submit", (e) => {
//  e.preventDefault();

//  if(form.password.value.length >= 8 && form.password.value === passwords && form.agree.checked === true) {
//     const data = {
//       login: form.login.value,
//       password: form.password.value,
//       email: form.email.value,
//       agree: form.agree.checked,
//     };

//     inputPassword.style.border = 'initial';

//     console.log("Отправка данных:", data);
//     setTimeout(() => {
//       alert("Вход успешный!");
//     }, 1000);

//     form.reset();

//    } else if(form.password.value !== passwords) {
//        inputPassword.style.border = '1px solid red';
//        alert('Неверный пароль!');
//    } else if(form.agree.checked === false) {
//        alert('Вы не согласились с правилами!');
//    };
 
//});

