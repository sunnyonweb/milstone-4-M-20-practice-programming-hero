const biryanikhor = ['abul', 'babul','ifty','shorif','abul','shorif']
const numbers = [4, 92, 9, 4,56, 42, 9]

// function noduplicate(array){
//     const uniq = [];
//     for(const item of array){
//         if(uniq.includes(item)=== false){
//             uniq.push(item);
//         }
//     }
//     return uniq;
// }

// const uniqarr = noduplicate(biryanikhor);
// console.log(uniqarr);



function noduplicate(array){
    const uniq = [];
    for(const item of array){
        if(uniq.includes(item)=== false){
            uniq.push(item);
        }
    }
    return uniq;
}

const uniqarr = noduplicate(numbers);
console.log(uniqarr);