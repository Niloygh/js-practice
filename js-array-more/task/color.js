const colors = ['red', 'blue', 'green', 'yellow', 'orange']

// colors.reverse()
// console.log(colors)




// for of loop 
// const reverse = [];
// for (color of colors){
//     reverse.unshift(color)
// }
// console.log(reverse)


// const rev_numbers = [];
// for(i =0; i < colors.length; i++){
//     const color = colors[i];
//     rev_numbers.unshift(color)
// }
// console.log(rev_numbers)


// while loop 

let i = 0;
let rev_numbers = []
while(i < colors.length){
    const color = colors[i]
    rev_numbers.unshift(color);
    i++;
}
console.log(rev_numbers)
