1) Small order, far away (orderTotal = 45, distanceKm = 7, isMember = false)
text
Order: 45 GEL | Distance: 7 Km
Delivery Fee: 7 GEL | Total to pay: 52 GEL

2) Small order, Is Member  (orderTotal = 30, distanceKm = 7, isMember = true)
Order: 30 GEL | Distance: 7 Km
Delivery Fee: 0 GEL | Total to pay: 30 GEL

3) Big order (orderTotal = 63, distanceKm = 7, isMember = false)
Order: 63 GEL | Distance: 7 Km
Delivery Fee: 0 GEL | Total to pay: 63 GEL

Error type: SyntaxError
I got a syntaxerror on line 27 because of the "Member" part inside the template literal(console.log(`Order: ${orderTotal} GEL | Distance: ${distanceKm} km | Member: ${isMember}`))
I removed it, saved the file and the code worked.
