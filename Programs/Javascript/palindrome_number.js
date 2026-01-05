const palindromeNumber = (numbers) => {
    numbers = Math.abs(numbers)
    let numbersCopy = Math.abs(numbers)
    let rev = 0
    while(numbers > 0) {
        let reminder = numbers % 10
        rev = (10 * rev) + reminder
        numbers =  Math.floor(numbers / 10)
    }
    return numbersCopy === rev
    
    // len = String(numbers).length
    // let numString = String(numbers)
    // for(let i = 0; i < len; i++) {
    //     if(numString[i] != numString[len - i - 1]) return false
    // }

    // return true
}

console.log(palindromeNumber(1212))