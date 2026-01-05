const maxProfit = (arr) => {
    let min = arr[0];
    let maxMargin = 0;
    for (let i = 0; i < arr.length; i++) {

        if (arr[i] - min > maxMargin) {
            maxMargin = arr[i] - min
        }

        if (arr[i] < min) {
            min = arr[i]
        }

    }

    return maxMargin
}

console.log(maxProfit([7, 1, 5, 3, 8, 4]))