let words = 'Capitalize Every first Letter of each word in a String'

let word = words.split(' ')
// .map(word => word.charAt(0).toUpperCase() + word.slice(1) )
// .join(" ")
let newArray = []

for (w of word){
    // if()
    // console.log(w)
    let newWord = w[0].toUpperCase() + w.slice(1)
    newArray.push(newWord)
    console.log(newArray)
}


console.log(newArray.join(' '))








// // let result = text
//   .split(' ')
//   .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(' ');

// console.log(text);