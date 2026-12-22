class TodoService { constructor(url) { this.url = url; } async getTodo() { const response = await fetch(this.url); if (!response.ok) { throw new Error('Request failed with status ' + response.status); } return response.json(); } }
class UserService { constructor(url) { this.url = url; } async getUser() { const response = await fetch(this.url); if (!response.ok) { throw new Error('Request failed with status ' + response.status); } return response.json(); } }
const todoService = new TodoService('https://jsonplaceholder.typicode.com/todos/1');
const userService = new UserService('https://jsonplaceholder.typicode.com/users/1');
async function main() { try { const allResult = await Promise.all([todoService.getTodo(), userService.getUser()]); console.log('Promise.all:', allResult); const raceResult = await Promise.race([todoService.getTodo(), userService.getUser()]); console.log('Promise.race:', raceResult); } catch (error) { console.log('Error:', error.message); } }
main();
