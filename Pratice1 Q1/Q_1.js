// Q.1  

let ques=()=>{

let user=prompt("enter any number")

if (user%2==0){
    alert("given number is even")
}

else
{
    alert("given number is odd")
}

}

ques()


// Q.2 

let nums=()=>{

let user1 = prompt("enter first number")
let user2 = prompt("enter second number")
if (user1>user2){

    alert(user1)
}

else
{
    alert(user2)
}

}

nums()



// Q.3  

let para=()=>{

let user=prompt("enter any number")
if (user>0){
    console.log("positive number");
}

else if (user==0){
    console.log("zero");
}

else{
    console.log("negative number");
}
}

para()



// Q.4 

let age=()=>{

let user=prompt("enter your age")

if (user>=18){
    alert("eligible to vote")
}

else
{
    alert("not eligible to vote")
}

}

age()



// Q.5 

let fun=()=>{
    
    let n = prompt("enter any number")

    for(let i=1; i<=10; i++){
        console.log(n*i);
    }
}
 
fun()

// Q.6 

let n1= prompt("enter any number")
let sum=0

for(let i=1; i<=n1; i++){

sum=sum+i

}
console.log(sum);