//      *
//     **
//    ***
//   ****
//  ***** 

for(let i = 1; i<=5; i++) {
    let row = ""
    for(let j = 1; j <= (5-i); j++)  {
        row += " "
    }
    
    for(let k = 1; k < i + 1; k++)  {
        row += "*"
    }
    console.log(row)
}

// 12345
// 1234
// 123
// 12
// 1

for(let i = 5; i>=1; i--) {
    let row = ""
    for(let j = 1; j <= i; j++)  {
        row += j
    }
    console.log(row)
}

// 1
// 22
// 333
// 4444
// 55555

for(let i = 1; i<=5; i++) {
    let row = ""
    for(let j = 1; j < i + 1; j++)  {
        row += i
    }
    console.log(row)
}