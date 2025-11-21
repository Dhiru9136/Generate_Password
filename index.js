const passwordbox= document.getElementById("display");
const length=16;
const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase="abcdefghijklmnopqrstuvwxyz";
const numbers="0123456789";
const symbols="!@#$%^&*()_+~`|}{[]:;?><,./-=";

const allchar=uppercase+lowercase+numbers+symbols;

function createpassword(){
    let password ="";
    password+=uppercase[Math.floor(Math.random()*uppercase.length)];
    password+=lowercase[Math.floor(Math.random()*lowercase.length)];
    password+=numbers[Math.floor(Math.random()*numbers.length)];
    password+=symbols[Math.floor(Math.random()*symbols.length)];
    while(password.length<length){
        password+=allchar[Math.floor(Math.random()*allchar.length)];
    }
    passwordbox.value=password;
}



function copyPassword(){
    passwordbox.select();
    document.execCommand("copy");
}