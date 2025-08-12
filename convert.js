// function inchFoot(inch){
//     const feet = inch/12 ;
//     return feet ;
// }
// const sunnyHight = inchFoot(76);
// console.log(sunnyHight);



function inchFoot(inch){
    const feet = inch/12 ;
    const feetNumber = parseInt(feet) ;
    const inchnumber = inch % 12;
    const footInch = feetNumber + ' foot ' + inchnumber + ' inch';
    return footInch;
}

const sunnyHight = inchFoot(76);

console.log(sunnyHight);