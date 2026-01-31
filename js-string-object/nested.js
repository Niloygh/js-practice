const college = {
    name:'vnc',
    class: ['11', '12'],
    events: ['science fair', 'bijoy dibos', '21 Feb'],
    unique: {
        color: 'blur',
        result: {
            gpa: 5,
            merit: 'top'
        }
    }
}

// console.log(college.unique.color)
college.unique.result.merit = 'top top top most'


// duitai same 
console.log(college.unique.result.merit)
// console.log(college['unique'].result.merit)

college.events[1] = '16 December'
console.log(college.events[1])


// delete Object
console.log(college);
delete college.class;
console.log(college)