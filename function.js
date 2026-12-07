function namaOrang(nama){
    console.log(nama)
}
namaOrang("hilal");

const namaJurusan = function (jurusan) {
    console.log(jurusan);
}

namaJurusan("webdev")

const alamatSekolah = (alamat) => {
    console.log(alamat)
}
alamatSekolah("bsd")


function tesSatu(){
    const address = "aaaa";
    const name = 'aaaaaaa'

    return {address,name}
}

const tesDua = tesSatu()
const newName = tesDua.name;
const newAddress = tesDua.address;

console.log(newName,newAddress)