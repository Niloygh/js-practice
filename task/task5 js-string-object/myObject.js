// const myObject = {
//     name: 'John Doe',
//     age: 25,
//     city: 'Example City',
//     isStudent: true
// }

// for(let key in myObject){
//     let types = typeof myObject[key];
//     console.log('key:', key, '|', 'type:', types)
// }



// object er key holo name , age, city eiguloke key bole
const myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
}

for(let key in myObject){

    // console.log(key)

    let types = typeof myObject[key]
    console.log('key:', key, '|', 'type:', types)
}