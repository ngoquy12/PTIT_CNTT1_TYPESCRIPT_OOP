"use strict";
class Animal {
    constructor(name, age, category, footType) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.foodType = footType;
    }
    getDetails() {
        return `Name: ${this.name} - Age: ${this.age} - Category: ${this.category} - FootType: ${this.foodType}`;
    }
}
class Mammal extends Animal {
    get getFurColor() {
        return this.furColor;
    }
    set setFurColor(furColor) {
        this.furColor = furColor;
    }
    constructor(name, age, furColor) {
        super(name, age, "Mammal", "Mammal FoodType");
        this.furColor = furColor;
    }
    feed() {
        throw new Error("Method not implemented.");
    }
    sound() {
        return `Mammal sounding...`;
    }
    move() {
        console.log("Phạch phạch");
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, "Bird", "Bird FoodType");
        this.wingSpan = wingSpan;
    }
    feed() {
        throw new Error("Method not implemented.");
    }
    sound() {
        return `Bird sounding...`;
    }
    move() {
        console.log("Flying...");
    }
}
class RepTile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, "Reptile", "RepTile FoodType");
        this.venomous = venomous;
    }
    feed() {
        throw new Error("Method not implemented.");
    }
    sound() {
        return `RepTile sounding...`;
    }
    move() {
        console.log("Đang bò");
    }
}
const animals = [
    new Mammal("Lion", 10, "White"),
    new Bird("Chicken", 1, 100),
    new RepTile("Snake", 1, true),
];
animals.forEach((animal) => {
    console.log(animal.getDetails());
    console.log(animal.move());
    console.log(animal.sound());
});
