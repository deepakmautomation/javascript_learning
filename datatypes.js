let n = 10; //Number
let num = 12345n; //BigInt
let text = 'This is String datatype' //String
let status =  true; //Boolean
let nul = null; //Null
let undef =undefined;

let obj = new Object(); //Object in java Style
obj.name = 'John';
obj.city = 'Horsham';

let address = { // Object Literal
    doornum:4,
    street:'2nd',
    city:'Horsham',
    State: 'PA'
};


console.log(n + ' This is Number datatype');
console.log(num + ' This is BigInt');
console.log(text);
console.log(status);
console.log(nul);
console.log(undef);
console.log(obj);
console.log(address);
console.log(address.city);
console.log(address['State']); // Dot notation and Bracket notation
console.log(address.State); 
console.log(address['doornum']);
console.log(address.doornum);
