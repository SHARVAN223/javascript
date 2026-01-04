
// let show=()=>{
//     let box = document.querySelector("#box");
//     let color = document.querySelector("#color").value

//     box.style.background = color
// }


// let add = ()=>{
//     let number = document.querySelector("input").value
//     let number1 = document.querySelector("#number2").value

//     alert(parseInt(number) + parseInt(number1))
// }



let hello = () =>{
    localStorage.setItem("myname", "sharvan")
    localStorage.setItem("age", 21)
    loction.reload()
}


let show = docxument.querySelector("#okk")
show.innerHTML = localStorage.getItem("myname")

let remove = ()=>{
    localStorage.removeItem("myname")
    location.reload()
}

