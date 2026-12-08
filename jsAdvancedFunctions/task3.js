function divide(numerator, denominator) {
    if (typeof numerator !== 'number' || typeof denominator !== 'number' || Number.isNaN(numerator) || Number.isNaN(denominator)) {
        throw new Error('Both arguments must be numbers');
    }
    if (denominator === 0) {
        throw new Error('Denominator cannot be zero');
    }
    return numerator / denominator;
}

try {
    console.log(divide(10, 2));
} catch (error) {
    console.log(error.message);
} finally {
    console.log('Робота завершена');
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
} finally {
    console.log('Робота завершена');
}

try {
    console.log(divide('abc', 5));
} catch (error) {
    console.log(error.message);
} finally {
    console.log('Робота завершена');
}

try {
    console.log(divide(8, undefined));
} catch (error) {
    console.log(error.message);
} finally {
    console.log('Робота завершена');
}
