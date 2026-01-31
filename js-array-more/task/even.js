const numbers = [12, 98, 5, 41, 23, 78, 46];
const num = []
// const num = [];
for(let i = 0; i < numbers.length; i++){
    // const number = numbers[i];
    if(numbers[i] % 2 === 0){
        num.push(numbers[i])
    }
    
}
console.log(num)