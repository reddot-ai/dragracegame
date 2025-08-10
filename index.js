let hpCar = 0;
let nmCar = 0;
let xpCar = 0;
const horsePower = document.querySelector('#hpstat');
const newTon = document.querySelector('#nmstat');
const textModify = document.querySelector('#textmodifier');
const xpLevel = document.querySelector('#xplevel');
const myCar = document.querySelector('#mycar');

const buttonOne = document.querySelector('#button1');
const buttonTwo = document.querySelector('#button2');
const buttonThree = document.querySelector('#button3');
const buttonFourth = document.querySelector('#button4');

buttonOne.onclick = raceAudi;
buttonTwo.onclick = raceBmw;
buttonThree.onclick = raceMerc;
buttonFourth.onclick = carTuner;

function raceAudi(){
    hpCar = 600;
    nmCar = 750;
    horsePower.innerHTML = hpCar + ' HP';
    newTon.innerHTML = nmCar + ' Nm';
    myCar.innerHTML = 'Audi';
    textModify.innerHTML = 'Race the following car:';
    setupRaceOpponents();
}
function raceBmw(){
    hpCar = 610;
    nmCar = 600;
    horsePower.innerHTML = hpCar + ' HP';
    newTon.innerHTML = nmCar + ' Nm';
    textModify.innerHTML = 'Race the following car:';
    setupRaceOpponents();
}
function raceMerc(){
    hpCar = 710;
    nmCar = 800;
    horsePower.innerHTML = hpCar + ' HP';
    newTon.innerHTML = nmCar + ' Nm';
    textModify.innerHTML = 'Race the following car:';
    setupRaceOpponents();
}
function resetGame() {
    hpCar = 0;
    nmCar = 0;
    horsePower.innerHTML = '0 HP';
    newTon.innerHTML = '0 Nm';
    textModify.innerHTML = 'Choose your car:';
    const buttonLabels = ['Audi', 'BMW', 'Mercedes'];
    const buttonFunctions = [raceAudi, raceBmw, raceMerc];
    const buttons = [buttonOne, buttonTwo, buttonThree];
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerHTML = buttonLabels[i];
        buttons[i].onclick = buttonFunctions[i];
    }
    xpLevel.innerHTML = xpCar;
    myCar.innerHTML = 'N/A';
    }
function raceLambo(){
    if(hpCar >= 610 && nmCar >= 600){
        textModify.innerHTML = 'You won';
        xpCar += 50;
        xpLevel.innerHTML =  xpCar;
        setTimeout(resetGame, 1500); 
    }else{
        textModify.innerHTML = 'You lost!';
        setTimeout(resetGame, 1500); 
    }
}
function raceAudis(){
    if(hpCar >= 710 && nmCar >= 800){
        textModify.innerHTML = 'You won';
        xpCar += 50;
        xpLevel.innerHTML =  xpCar;
        setTimeout(resetGame, 1500); 
    }else{
        textModify.innerHTML = 'You lost!';
        setTimeout(resetGame, 1500); 
    }
}
function racePorsche(){
    if(hpCar >= 750 && nmCar >= 850){
        textModify.innerHTML = 'You won';
        xpCar += 50;
        xpLevel.innerHTML =  xpCar;
        setTimeout(resetGame, 1500); 
    }else{
        textModify.innerHTML = 'You lost!';
        xpCar -= 30;
        xpLevel.innerHTML =  xpCar;
        setTimeout(resetGame, 1500); 
    }
}
function carTuner(){
    if(hpCar >= 100){
        
        hpCar += 50;
        nmCar += 50;
        horsePower.innerHTML = hpCar;
        newTon.innerHTML = nmCar;
        
        
    }else{
        textModify.innerHTML = 'Select a car first!';
        setTimeout(resetGame, 1500); 
    }
}
function setupRaceOpponents() {
    const opponents = [
        { name: 'Lamborghini Huracan', func: raceLambo },
        { name: 'Audi R8', func: raceAudis },
        { name: 'Porsche 911', func: racePorsche }
    ];
    const buttons = [buttonOne, buttonTwo, buttonThree];
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerHTML = opponents[i].name;
        buttons[i].onclick = opponents[i].func;
        }
    }
