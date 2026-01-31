const sentence = 'Check whether a string contains all the vowels '

let vowel =  ['a', 'e', 'i', 'o', 'u']
let count =0;
for(letter of sentence ){
    if(vowel.includes(letter)){
        console.log(letter)
        count++;
    }
    // console.log(sentences)
}
console.log(count)
