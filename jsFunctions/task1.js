// Function declaration
function getAreaDeclaration(width, height) {
    return width * height;
}

// Function expression
const getAreaExpression = function (width, height) {
    return width * height;
};

// Arrow function
const getAreaArrow = (width, height) => width * height;

console.log(getAreaDeclaration(5, 10));
console.log(getAreaExpression(5, 10));
console.log(getAreaArrow(5, 10));
