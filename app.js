// MCQs - Correct Answers

// Q1: Hello
// Q2: Functions can be treated like values
// Q3: 9
// Q4: function run(fn) { fn(); }
// Q5: Function reference
// Q6: Receive or return a function, or both

// Task: Smart Shopping Discount System

// Higher-Order Function
function calculateFinalPrice(price, discountFunction) {
    return discountFunction(price);
}

// 10% Discount Function
function tenPercentDiscount(price) {
    return price - (price * 10 / 100);
}

// 20% Discount Function
function twentyPercentDiscount(price) {
    return price - (price * 20 / 100);
}

// Product Price
let productPrice = 10000;

// Apply 10% Discount
let finalPrice10 = calculateFinalPrice(
    productPrice,
    tenPercentDiscount
);

// Apply 20% Discount
let finalPrice20 = calculateFinalPrice(
    productPrice,
    twentyPercentDiscount
);

// Display Results
console.log("Original Price:", productPrice);
console.log("Final Price after 10% Discount:", finalPrice10);
console.log("Final Price after 20% Discount:", finalPrice20);
