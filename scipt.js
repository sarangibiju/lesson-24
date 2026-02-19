function Validate(e) {
e.preventDefault();
const email = document.getElementById('email').value;
const pass = document.getElementById('password').value; 
const age = document.getElementById('age').value; 
const msgBox = document.getElementById('message').value; 
let message = '';
if(email === '') {
message = 'Please enter your email';
msgBox.style.color = 'grey';  
}
else if(pass === '') {
message = 'Please enter your password';
msgBox.style.color = 'grey';  
}
else if( age=== '') {
message = 'Please enter your age';
msgBox.style.color = 'purple';  
}
else {
message = 'Login Successful';
msgBox.style.color = 'pink';

}
msgBox.innerHTML = message; 
}
document.getElementById("loginForm").onsubmit = validate;
document.getElementById("email").oninput = () => validate({ preventDefault: () =>{}});
document.getElementById("passwrd").oninput = () => validate({ preventDefault: () =>{}});
document.getElementById("age").oninput = () => validate({ preventDefault: () =>{}});