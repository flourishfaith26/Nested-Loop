



// for (let i = 1; i <= 10; i++) {
//     // console.log(i)
//     for (j = 1; j <= 24; j++) {
//         for(k = 1; k <= 4; k++) {
//         console.log(`carton: ${i}, number ${k} of biscuit, biscuit: ${j}`);
    
    
//         }   
//     }
// }


// for (i=1; i<=12;i++){
//     for (j=1; j<=12;j++){
//         console.log(`${i} X ${j} = ${i*j}`)
        
//     }
// }

function createTable() {
    const rows = parseInt(firstNumber.value);
    const columns = parseInt(secondNumber.value);
    const selectOne = selectOption.value;

    for(let i=1; i<=rows; i++) {
        for(j=1; j<=columns; j++) {
            if(selectOne == "add") {
                // console.log(`${i} + ${j} = ${i=j}`);
                show.innerHTML += `<p>${i} + ${j} = ${i=j}</p>`
            } else if(selectOne == "subtract") {
                // console.log(`${i} - ${j} = ${i-j}`)
                show.innerHTML += `<p>${i} - ${j} = ${i-j}</p>`
                } else if(selectOne == "multiply") {
                // console.log(`${i} X ${j} = ${i*j}`)
                show.innerHTML += `<p>${i} X ${j} = ${i*j}</p>`
                } else {
                    // console.log(`${i} / ${j} = ${i/j}`)
                    show.innerHTML += `<p>${i} / ${j} = ${i/    j}</p>`
                }
        }
    }
}
