// METHOD : code siap pakai untuk memanipulasi data

//STRING METHODS
//SLICE
// .slice(startIndex, endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(0, 5)); //slice index ke 0 sampai ke 4 ---> lorem
console.log(description.slice(3, 6)); //slice ke 3 sampai ke 6 ---> em
console.log(description.slice(8, 4)); //outputnya kosong karena startIndex tidak boleh lebih dari end index
console.log(description.slice(0, 1000));

//Substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0, 5)); //slice index ke 0 sampai index ke 4
console.log(title.substring(5, 0)); //Direverse .substring(0,5)
console.log(title.substring(1000, 0));

//replace
// .replace(findText, newText)
const desc = "Belajar pemrograman Javascript and Javascript";
console.log(desc.replace("Javascript", "Typescript"));

// toUpperCase & toLowerCase
// .toUpperCase --> jadi huruf gede
// .toLowerCase --> jadi huruf kecil

const alphabets = "abcDEF";
console.log(alphabets.toUpperCase);
console.log(alphabets.toLowerCase);

// IndexOf LastIndexOf
// .indexOf -> mencari index suatu data
//.lastIndexOf --> mencari index suatu data

const characters = "purwadhika digital school";
console.log(characters.indexOf("a"));
console.log(characters.lastIndexOf("a"));

//search
//.search(findtext) -> mencari suatu karakter, outputnya berupa boolean
const Description = "belajar mobile web dev";
console.log(Description.search("W"));
