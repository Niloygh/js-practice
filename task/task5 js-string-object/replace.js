let text = 'If a given string has either x, replace x by y. if the given string has X, replace it by Y.'

let result = ''

for (const letter of text){
    if(letter === 'x'){
        result += 'y'

    }
    else if(letter === 'y'){
        result += 'x'

    }
    else{
        result += letter;
    }
}
console.log(result)