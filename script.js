//Learning to create the function for FortuneTeller
function FortuneTeller(name, age){
    let nameWithAge = '';

    if(name.length > 7) {
    nameWithAge = `${name} will marry late in life.`;
    }

    if(name.length < 5) {
        nameWithAge = `${name}will marry within the year.`;
    }
    
    if(name.length >= 5 && name.length <= 7) {
        nameWithAge = `${name}will encounter a once-in-a-lifetime opportunity!`;
    }

    if(name[0].toUpperCase() === 'R') {
       nameWithAge = `${name}will be rich!`; 
    }

    if(name.includes('i')) {
       nameWithAge = `${name}will fall in love this week.`; 
    }



    return nameWithAge;
}



let userName = prompt("Tell Cassandra your name");
let userAge = prompt("How young are you?");

console.log(fortuneTeller(userName, userAge));