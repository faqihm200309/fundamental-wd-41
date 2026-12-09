class User {
    username = '';
    email = '';
    address = '';
    constructor(username,email){
        this.username = username,
        this.email = email
    }
    addAddress(newAddress){
        this.address = newAddress
    }
    greetings(){
        console.log('Hello User!');
    }
}
const user1 = new User('hilal', 'hilal200309@gmail.com');
const user2 = new User('hilal2', 'hilal200309@gmail.com2');
user1.addAddress('bandung')
user2.addAddress('cikarang')
console.log(user1)
console.log(user2)

// encaptulation

class BankAccount {
    fullname = '';
    #balance = 0;

    constructor(fullname,initbalance){
        this.fullname = fullname,
        this.#balance = initbalance;
    }
    set updateBalance(newBalance){
        if(newBalance <= 0) return;
        this.#balance += newBalance;
    }
    get readBalance(){
        return this.#balance;
    }
}

const user01 = new BankAccount('hilal faqih', 10000);

user01.updateBalance = 400000;
console.log(user01.readBalance);
console.log(user01);
