const person = {
    name: 'sodor uddin',
    age: 25,
    profession: 'developer',
    salary: 25000,
    married: true,
    'fav places': ['bandorban', 'saintmartin', 'kuakata']
    
}
// console.log(person)


// একটি মাত্র জিনিস অউট পুট এ দেখতে চছৈলে

// dot notation 
// dot symbol diye object er property er value access kora

// console.log(person.profession)
const income = person.salary;
// console.log(income)



// bracket notation
// third bracket diye access kora
console.log(person['age'])
const boyos = person['age']

// error 
// console.log(person.'fav place)

// right
console.log(person['fav places'])

const keyName = 'profession';
console.log(person[keyName])