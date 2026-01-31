//              [7, 6, 5, 4, 3, 2, 1]
const numbers = [1, 2, 3, 4, 5, 6, 7]


// shortcut 

// console.log(numbers)
// numbers.reverse();  // const reversed = numbers.reverse();
// console.log(numbers);  //console.log(reversed);


// manual / for of loop
const rev_numbers = [];
for(const num of numbers){
    // console.log(num)
    // rev_numbers.unshift(num);
}
// console.log(rev_numbers)

// for loop
// const reversed_number = [];
for (let i = 0; i <numbers.length; i++){
    const num = numbers[i];
    rev_numbers.unshift(num);
}
console.log(rev_numbers);


// decremental for loop 

// for(let i = numbers.length - 1; i >= 0; i--){
//     const num = numbers[i];
//     console.log(num)
// }
