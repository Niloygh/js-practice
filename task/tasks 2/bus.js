const price = 800;
const age = 62;
const student = false;

if(age <= 12){
    console.log('free')
}
else if(student){
    const discount = price * 50 /100;
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(age >= 60){
    const discount = price * 15 /100;
    const payAmount = price - discount;
    console.log(payAmount);
}

else {
    console.log(price)
}