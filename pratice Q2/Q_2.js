// Q7
let length =()=>{
    let str = "Sharvan";
    let count = 0;

    for (let ch of str) {
        count++;
    }

    console.log(count);
}

length()



// Q8
let vowel=()=>{
    let str = "sharvan";
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let ch of str) {
        if (vowels.includes(ch)) {
            count++;
        }
    }

    console.log(count);
}

vowel()


// Q9
let reverse =()=>{
    let str = "sharvan";
    let rev = "";

    for (let i = str.length - 1; i >= 0; i--) {
       rev += str[i];
       //rev.push(arr[i])
    }

    console.log(rev);
}

reverse()


// Q10
let uppercase=()=>{
    let str = "hello world";
    let upperStr = str.toUpperCase();

    console.log(upperStr);
}

uppercase()

// Q11

let apper=()=>{
    let str = "javascript and java";
    let count = 0;

    for (let ch of str) {
        if (ch === 'a') {
            count++;
        }
    }

    console.log(count);
}


apper()







