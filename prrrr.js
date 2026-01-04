// Q . 1

// let num=[1,2,3,2,3,4,5,6]
// let empty=[]
// for (let i=0; i<num.length; i++){
//     if(!empty.includes(num[i]))
//     {
//         empty.push(num[i])
//     }
// }

// console.log(empty);


// Q . 2

// const student=[
// {
//     rollno: 101,
//     name: 'sharvan',
//     city: 'bihar'
// },
// {
//     rollno: 102,
//     name: 'dipak',
//     city: 'kolkata'
// },
// {
//     rollno: 103,
//     name: 'pandey',
//     city: 'bihar'
// },
// {
//     rollno: 104,
//     name: 'ankit',
//     city: 'bhopal'
// },
// {
//     rollno: 105,
//     name: 'suarbh',
//     city: 'bihar'
// }
// ]

// rashi=()=>{

// let page = document.getElementById("start")
// page.innerHTML = ""

// student.map(student=>{
// page.innerHTML += `
//     <tr> 
//         <td>${student.rollno}</td>    
//         <td>${student.name}</td>    
//         <td>${student.city}</td> 
//      </tr>`
//     });

// }


// Q . 3
// let a=document.querySelector('#rashi')

// function add(){
//     a.innerHTML+=`
//     <label> Enter Subject </label>
//    <input type="text" placeholder="Please Enter Subject"> <br>
//     `
// }
// function remove(){
//     a.innerHTML-=`
//     <label> Enter Subject </label>
//    <input type="text" placeholder="Please Enter Subject"> <br>
//     `
// }



// Q .4
function Box() {
    let box = document.getElementById("box");
    box.style.borderRadius = "50%";
    box.style.backgroundColor = "black";
    box.style.border = "1px solid black";
}