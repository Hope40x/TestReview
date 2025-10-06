function testNumber(value) {
    if (value > 0) {
        return "positive";
        } 
        else if (value < 0) {
            return "negative";
        } 
        else {
            return "zero";
        }
}
console.log(testNumber(7));
console.log(testNumber(-9));
console.log(testNumber(0));