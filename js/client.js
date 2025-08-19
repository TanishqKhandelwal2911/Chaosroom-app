// Connect to Socket.io server
const socket = io("http://127.0.0.1:8000");

// Audio notification for incoming messages
const audio = new Audio('sounds/ting.mp3');

// DOM elements
const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.getElementById('message-container'); // updated to match index.html

// Function to append messages to chat container
const append = (message, position) => {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message', position);
    messageContainer.append(messageElement);
    messageContainer.scrollTop = messageContainer.scrollHeight; // auto-scroll to latest message
    console.log("Appended:", message, "at", position);
};

// Prompt user for name until they provide one
let name = '';
while(!name){
    name = prompt("Enter Your Name to Join ChaosRoom :)").trim();
}
socket.emit('new-user-joined', name);
console.log("Joining as:", name);

// Socket.io Event Listeners
socket.on('connect', () => console.log("Connected to server"));

socket.on('user-joined', name => {
    console.log("User joined:", name);
    append(`${name} joined the chat`, 'center');
});

socket.on('receive', data => {
    console.log("Received message:", data);
    append(`${data.name}: ${data.message}`, 'left');
    audio.play();
});

socket.on('user-left', name => {
    console.log("User left:", name);
    append(`${name} left the chat`, 'center');
});

// Send message on form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = messageInput.value.trim();
    if(message === '') return; // prevent sending empty messages
    append(`You: ${message}`, 'right');
    socket.emit('send', message);
    messageInput.value = '';
});
