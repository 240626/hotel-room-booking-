const rooms = [
    { number: 101, type: "Standard", price: 50, status: "available" },
    { number: 102, type: "Standard", price: 50, status: "occupied" },
    { number: 103, type: "Deluxe", price: 90, status: "available" },
    { number: 104, type: "Deluxe", price: 90, status: "available" },
    { number: 201, type: "Suite", price: 150, status: "occupied" },
    { number: 202, type: "Suite", price: 150, status: "available" },
    { number: 203, type: "Presidential", price: 300, status: "available" },
    { number: 204, type: "Presidential", price: 300, status: "occupied" }
];

const roomsLayout = document.getElementById('rooms-layout');
const summaryText = document.getElementById('summary-text');
const confirmBtn = document.getElementById('confirm-btn');

let selectedRoom = null;

rooms.forEach(room => {
    const card = document.createElement('div');
    card.classList.add('room-card');
    card.textContent = `R-${room.number}`;

    if (room.status === 'occupied') {
        card.classList.add('occupied');
    }

    card.addEventListener('click', () => {
        document.querySelectorAll('.room-card').forEach(c => c.classList.remove('selected'));
        
        card.classList.add('selected');
        selectedRoom = room;
        
        summaryText.innerHTML = `
            <strong>Room:</strong> ${room.number} (${room.type})<br>
            <strong>Price:</strong> $${room.price} / night
        `;
        confirmBtn.disabled = false;
    });

    roomsLayout.appendChild(card);
});

confirmBtn.addEventListener('click', () => {
    if (selectedRoom) {
        alert(`Successfully booked Room ${selectedRoom.number}!`);
        location.reload(); 
    }
});