let signup=() =>{
    let name = document.querySelector('#Name').value.trim()
    let num = document.querySelector('#Number').value.trim()
    let email = document.querySelector('#Email').value.trim()
    let pass = document.querySelector('#Password').value.trim()
    let cpass = document.querySelector('#CPass').value.trim()
    
    let p1= document.querySelector('#errName')
    let p2= document.querySelector('#errNumber')
    let p3= document.querySelector('#errEmail')
    let p4= document.querySelector('#errPassword')
    let p5= document.querySelector('#errCPass')
    

    if(name == ""){

        errName.innerHTML = "please enter name"
        errName.style.color = "red"
        return false;
    } if(num == ""){
        
        errName.innerHTML = "please enter number"
        errName.style.color = "red"
        return false
    }else if(num.length !=10){
        errName.innerHTML = "please valid number";
        return false 
    }

    if(email == ""){
        errName.innerHTML = "please enter email"
        errName.style.color = "red"
        return false
    }else if(!(email.includes("@") && email.includes(".com"))){
        errName.innerHTML = "please enter valid email";
        return false;
    }  
    
    if(pass == ""){
        errName.innerHTML = "please enter passward"
        errName.style.color = "red"
        return false
    }  else if(!(pass .match(/[1234567890]/) && pass.match(/[!@#$%^&*]/) && pass.match(/[a-z]/) && pass.match(/[A-Z]/))){
        errName.innerHTML = "please enter strong password"
        return false
    }

    if(cpass == ""){
        errName.innerHTML = "please enter cpass"
        errName.style.color = "red"
        return false
    }else if(cpass != pass){
        alert("password does not match")
        return false;
    }

   
    localStorage.setItem("Name",name)
    localStorage.setItem("Number",num)
    localStorage.setItem("Email",email)
    localStorage.setItem("Password",pass)

    location.href = "login.html"
    return false
}



let login=() =>{
    let loginName = document.querySelector("#loginname").value
    let loginPass = document.querySelector("#loginpass").value


    let LocalName = localStorage.getItem("Name")
    let LocalPass = localStorage.getItem("Password")


    if(LocalName == loginName  && LocalPass == loginPass){
        location.href = "login_home.html"
        return false
    }else {
        alert("invalid")
        return false
    }

}

    

 


   


