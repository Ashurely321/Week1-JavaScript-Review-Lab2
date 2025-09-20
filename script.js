//Learning to create the function for FortuneTeller
function FortuneTeller(name, age){
    let namedWithAge = '';

    if(name.length < 7){
        nameWithAge = '${name}Will marry late in life.';
    }

    return nameWithAge;
}

let userName = prompt("Tell Cassandra your name");
let userAge = prompt("How young are you?");

console.log(fortuneTeller(userName, userAge));