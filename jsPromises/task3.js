const TODO_URL = 'https://jsonplaceholder.typicode.com/todos/1';
const USER_URL = 'https://jsonplaceholder.typicode.com/users/1';

async function getTodo() {
    const response = await fetch(TODO_URL);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

async function getUser() {
    const response = await fetch(USER_URL);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

async function main() {
    try {
        const allResult = await Promise.all([getTodo(), getUser()]);
        console.log('Promise.all:', allResult);

        const raceResult = await Promise.race([getTodo(), getUser()]);
        console.log('Promise.race:', raceResult);
    } catch (error) {
        console.log('Error:', error.message);
    }
}

main();
