// delivery.js - Calculates the delivery fee based on order total, distance, and membership status.
// Rules:
// - Free delivery if the customer is a member OR order total is 50 or more.
// - Otherwise, base fee is 5 GEL + 1 GEL per km if distance is more than 5 km.

// data
const orderTotal = 45;
const distanceKm = 7;
const isMember = false;

// calculation
const baseFee = 5;
const extraKm = distanceKm - 5;
let deliveryFee = baseFee;

// desicion
if (isMember === true || orderTotal >= 50) {
    deliveryFee = 0;
} else if (distanceKm > 5) {
    deliveryFee = baseFee + extraKm;
} else {
    deliveryFee = baseFee;
}

// result
const finalTotal = orderTotal + deliveryFee;
console.log(`Order: ${orderTotal} GEL | Distance: ${distanceKm} Km`);
console.log(`Delivery Fee: ${deliveryFee} GEL | Total to pay: ${finalTotal} GEL`);