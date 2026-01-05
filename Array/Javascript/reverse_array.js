const reverseArray = (arr) => {
    for (let i = 0; i < arr.length / 2; i++) {
        let currentElement = arr[i]
        arr[i] = arr[arr.length - 1 - i]
        arr[arr.length - 1 - i] = currentElement
    }
    return arr
}

const array = [1, 2, 3, 4, 5, 7,9]
console.log(reverseArray(array))