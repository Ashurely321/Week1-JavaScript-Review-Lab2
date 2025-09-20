//Learning to create the function for FortuneTeller

function fortuneTeller(name, age){
    let nameFortune = '';
    let ageFortune = '';

    //fortunes based on name parameters
    if(name.length > 7) {
        nameFortune = `${name} will marry late in life.`;
    } 
    if(name.length < 5) {
        nameFortune = `${name} will marry within the year.`;
    } 
    if(name.length >= 5 && name.length <= 7) {
        nameFortune = `${name} will encounter a once-in-a-lifetime opportunity!`;
    }  
    if(name[0].toUpperCase() === 'R') {
       nameFortune = `${name} will be rich!`; 
    }  
    if(name.includes('i')) {
       nameFortune = `${name} will fall in love this week.`; 
    }
    //fortunes based on age parameters
    if(age < 18) {
        ageFortune = `${name} will excel in the job you are passionate about.`;
    } 
    if(age >= 19 && age <= 30) {
        ageFortune = `${name} will discover a new and unexpected path to happiness.`;
    } 
    if(age > 30) {
        ageFortune = `${name} will come into untold riches within the next 5 years.`;
    }
    
    return `${nameFortune} ${ageFortune}`;
}



let userName = prompt("Tell Cassandra your name");
let userAge = prompt("How young are you?");
//combine both fortune predictions
let fullFortune = fortuneTeller(userName, userAge);

console.log(fullFortune);