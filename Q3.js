function arrayValues(arr) {
    if (arr.length < 4) {
        return "array must have at least 4 elements";
    }
    let sumOfFirstandFourth = arr[0] + arr[3];
    let productOfFirstandSecond = arr[0] * arr[1];

    return {
        sum: sumOfFirstandFourth,
    
        product: productOfFirstandSecond
    };

}
let array = [6,3,8,2,9];
let result = arrayValues(array);
console.log("sum of first and Fourth:", result.sum);
console.log("products of first and second:", result.product);