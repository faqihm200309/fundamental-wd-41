// logical operator

/*
AND (&&)

-apabila salah 1 kondisi bernilai false, hasil akhir akan false
-apabila ingin output akhir bernilai true, semua kondisi haus bernilai true

or(||)
-Apabila salah 1 kondisi bernilai true, maka hasil akhir akan true
-Apabila ingin output akhir bernilai false, semua kondisi harus bernilai false

not (!)
-Negasi/Kebalikan

*/

// AND
console.log(10 === 10 && 1 === '1'); //true and false -> false
console.log(String(123) == '123' && 10 === '10' && Number('1') === '1') //true and false and false -> false
console.log(1 === 1 && 2 === 2 && 'abc' === 'abc'); // true and true and true -> true

//or 
console.log('abc' == 'ABC' || 1 === 1); //false or true -> true
console.log(parseInt("123abc") === Number('123abc') || 100 !== '100'); //false or true -> true
console.log(NaN === NaN);
const randomStr = 'z123abc1';
console.log(parseInt(randomStr));
console.log(Number(randomStr));
console.log("abc" === "ABC" || (1 === 1 && 10 === '10')) //false or true -> true and false =  false

//not
console.log(!(1 === 1 && 2 == '2'))  // !true = kg true = false