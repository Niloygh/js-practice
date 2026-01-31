const myNum = 40;
const friendNum = 80;

if(myNum >= 90){
    if(friendNum >= 90){
        console.log('go for a trip')
    }
    else if(friendNum >= 70){
        console.log('gp for a lunch')
    }
    else{
        console.log('Better luck next time')
    }
}
else if(myNum >= 70){
    if(friendNum >= 80){
        console.log('watch a movie')
    }
    else if(friendNum >= 50){
        console.log('chat for some time')
    }
}
else if(myNum >= 50){
    if(friendNum >= 60){
        console.log('play a game')
    }
    else{
        console.log('stay silent')
    }
}
else{
    console.log('Go home, sleep, and act sad')
}