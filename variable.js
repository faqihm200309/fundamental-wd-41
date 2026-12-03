var tesVariable = "first variable";
var tes_variable = "first variable";
var TesVariable = "first variable"
// rules
// camelCase snake_case PascalCase
// gaboleh angka atau karakter unik diawal kecuali $ dan _
var scoreStudentModule01 = 100;
var ScoreStudentModule01 = 200;
var score_student_module01 = 300;
console.log(scoreStudentModule01)
// gaboleh ambigu
var nama_jalan = "Bung Karnsssdsdsdso"
console.log(nama_jalan)


// nama variable boleh di duplikat ?
// var = boleh let gaboleh const gaboleh

// isi variable bisa di ubah ? 
// var = boleh let = boleh const = gaboleh

// aturan scope?
// var = gaada let = ada const = ada

// const footballName = 'Timnas';
// {
//     const footballName = "Malaysia";
//     console.log(footballName)
// }
// console.log(footballName)

let footballName = 'Timnas';
{
    let footballName = "Malaysia";
    console.log(footballName)
}
console.log(footballName)