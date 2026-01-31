const myMark = 70;
const friendMark = 60;

if( myMark >= 80){
    if( friendMark >= 80){
        console.log('go for a lunch')
    }
    else if (friendMark >=60){
        console.log('good luck')
    }
    else if(friendMark >=40){
        console.log('message unsend')
    }
    else{
        console.log('block')
    }
}

else{
    console.log('i am sad')
}