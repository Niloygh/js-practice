const myNum = 70;
const friendNum = 30;

if(myNum >= 80){
    if(friendNum >= 80){
        console.log('go for a lunch')
    }
    else if(friendNum >= 60){
        console.log('good luck next time')
    }
    else if(friendNum >= 40){
        console.log('message unseen')
    }
    else {
        console.log('block this friend')
    }
}
else{
    console.log('go to home and sleep and act sad')
}