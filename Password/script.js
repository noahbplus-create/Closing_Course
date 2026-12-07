"use strict";

let lockicon = document.getElementById('lockicon');
let password = document.getElementById('password');


lockicon.onclick = function(){
    if(password.type == "password"){
        password.type = "text"
        lockicon.src = "lock_off.png"
    } else {
        password.type = "password"
        lockicon.src = "lock_on.png"
    }

}

var login = document.getElementById('login');

login.onclick = function(){

    if(password.value == "yes"){
        window.location.href = "Home.html"
    }else{
        alert('Wrong, type in "yes" for password');
    }
}



