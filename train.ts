// So'zlarni ketma-ketligini buzmasdan har bir so'zni alohida teskarisiga o'girib beradigan function tuzing.

function reverseSentence(sentence: string) {
    let words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let reversedWord = "";

        for (let j = words[i].length - 1; j >= 0; j--) {
            reversedWord += words[i][j];
        }

        result.push(reversedWord);
    }

    return result.join(" ");
}

console.log(reverseSentence("we like coding!"));