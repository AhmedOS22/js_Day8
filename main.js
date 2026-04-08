/*
  Loop Control
  - Break
  - Continue
  - Label
*/

// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];

// let colors = ["Red", "Green", "Black"];

// for (let i = 0 ; i < products.length ; i++){
//     if (products[i]=="Pen"){
//         continue;
//     }
//     console.log(products[i])
// }

// mainLoop : for (let i = 0 ; i < products.length ; i++){
//     if (products[i]=="Pen")
//         break;
//     console.log(products[i])
// nestedLoop :    for (let j = 0 ; j < colors.length ; j++){
//         console.log(`- ${colors[j]}`)
//         if(colors[j]=="Black"){
//             break mainLoop;
//         }
//     }
// }

/*
  Loop For Advanced Example
*/

// let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor", "iPhone"];

// let i = 0;
// for(;;){
//     console.log(products[i]);
//     i++;
//     if(i < products.length) break;
// }