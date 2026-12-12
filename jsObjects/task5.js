const users = [
    { name: 'Anna', email: 'anna@example.com', age: 30 },
    { name: 'Max', email: 'max@example.com', age: 25 },
    { name: 'Olga', email: 'olga@example.com', age: 28 },
];

for (const { name, email, age } of users) {
    console.log(`name: ${name}, email: ${email}, age: ${age}`);
}
