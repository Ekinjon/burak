// // So'zlarni ketma-ketligini buzmasdan har bir so'zni alohida teskarisiga o'girib beradigan function tuzing.

// function reverseSentence(sentence: string) {
//     let words = sentence.split(" ");
//     let result = [];

//     for (let i = 0; i < words.length; i++) {
//         let reversedWord = "";

//         for (let j = words[i].length - 1; j >= 0; j--) {
//             reversedWord += words[i][j];
//         }

//         result.push(reversedWord);
//     }

//     return result.join(" ");
// }

// console.log(reverseSentence("we like coding!"));




// TASK M

// Array ichidagi har bir raqam uchun raqamning o'zi va 
// uning kvadratidan tashkil topgan object hosil qilib qaytarsin.
// Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]

// function getSquareNumbers(arr: number[]) {
//     return arr.map((num) => ({
//         number: num,
//         square: num ** 2
//     }));
// }

// console.log(getSquareNumbers([1, 2, 3]));

// function palindromCheck(str: string): boolean {
//     return str === str.split("").reverse().join("");
// }

// console.log(palindromCheck("dad"));
// console.log(palindromCheck("hello"));


// function calculateSumOfNumbers(arr: unknown[]): number {
//     let sum = 0;

//     for (let i = 0; i < arr.length; i++) {
//         const value = arr[i];

//         if (typeof value === "number") {
//             sum += value;
//         }
//     }

//     return sum;
// }

// console.log(
//     calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])
// );




// function objectToArray(obj: Record<string, number>) {
//     const result = [];

//     for (const key in obj) {
//         result.push([key, obj[key]]);
//     }

//     return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));


function hasProperty(obj: object, key: string): boolean {
    return obj.hasOwnProperty(key);
}

console.log(hasProperty({ name: "BMW" }, "name"));