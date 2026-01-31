const school = 'RAJ UK Uttara Madel School'

console.log(school);
console.log(school.toLowerCase())
console.log(school.toUpperCase())


// uppercase : ABCD EFG
// lowercase : abcd efg

const subject = 'Chemistry'
const book = 'chemIsTry'

if(subject.toLowerCase() === book.toLowerCase()){
    console.log('I am reading book aibar porikkhay fatai felmu')
} 
else{
    console.log('hudai hudai prista ultai ar vat khawar jonno')
}


const drink = 'water'
const liquid = 'water '

if (drink.trim() === liquid.trim()){
    console.log('pani er opor nam life')
}
else{
    console.log('somudre pani ase khaite pari nah')
}