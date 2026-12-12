const person = {
    firstName: 'Anna',
    lastName: 'Kovalenko',
    age: 30,
};

person.email = 'anna@example.com';
delete person.age;

console.log(person);
