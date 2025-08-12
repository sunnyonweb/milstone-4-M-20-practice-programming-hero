function oddAvvarage (numbers){
    const odd = [];
    let sum = 0;
    for(const num of numbers){
        if (num % 2 === 1){
            odd.push(num);
            sum += num ;
        }
    }
    const count = odd.length;
    const avvarage = sum / count ;
    // console.log(count,avvarage);
    return(avvarage);
    
}

const numbers = [28, 73, 58, 94, 75, 69, 51]
const avg = oddAvvarage(numbers);
console.log(avg);