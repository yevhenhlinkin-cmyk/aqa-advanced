const TODO_URL = 'https://jsonplaceholder.typicode.com/todos/1';
const USER_URL = 'https://jsonplaceholder.typicode.com/users/1';

function getTodo() {
    return fetch(TODO_URL).then((response) => {
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
    });
}

function getUser() {
    return fetch(USER_URL).then((response) => {
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
    });
}

const allResult = Promise.all([getTodo(), getUser()]);
const raceResult = Promise.race([getTodo(), getUser()]);

allResult
    .then((results) => {
        console.log('Promise.all:', results);
    })
    .catch((error) => {
        console.log('Promise.all error:', error.message);
    });

raceResult
    .then((result) => {
        console.log('Promise.race:', result);
    })
    .catch((error) => {
        console.log('Promise.race error:', error.message);
    });
