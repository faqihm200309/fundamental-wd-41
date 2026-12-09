class Product {
    constructor(name,price,discount,category){
        this.name = name;
        this.price = price;
        this.discount = discount;
        this.category = category;
    }
}

class FoodBeverage extends Product {
    constructor(name,price,discount,expiryDate, weight, calories, flavour, category){
        super(name,price,discount,category);
        this.expiryDate = expiryDate;
        this.weight = weight;
        this.calories = calories;
        this.flavour = flavour;
    }
}

class Fashion extends Product {
    constructor(name,price,discount,size,color,material,brand,category,gender){
        super(name,price,discount,category);
        this.size = size;
        this.category = category;
        this.color = color,
        this.material = material,
        this.brand = brand,
        this.gender = gender
    }
}
const fashion01 = new Fashion('uniqlo',20000,0.05,'xl','...')