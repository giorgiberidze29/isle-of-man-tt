const bikeCards = document.querySelectorAll('.motorcycle-card');
const overlay = document.getElementById('bike-stats');
const closeBtn = document.getElementById('close-stats');

const riderName = document.getElementById('rider-name');
const bikeName = document.getElementById('bike-name');
const bikePower = document.getElementById('bike-power');
const bikeSpeed = document.getElementById('bike-speed');
const bikeTorque = document.getElementById('bike-torque');
const bikeDiagram = document.getElementById('bike-diagram');

bikeCards.forEach(card => {
    card.addEventListener('click', () => {
        riderName.textContent = card.dataset.rider;
        bikeName.textContent = card.dataset.bike;
        bikePower.textContent = card.dataset.power;
        bikeSpeed.textContent = card.dataset.topSpeed;
        bikeTorque.textContent = card.dataset.torque;
        bikeDiagram.src = `img/diagram-${card.dataset.rider.replace(/\s+/g,'').toLowerCase()}.jpg`;

        overlay.style.display = 'block';
    });
});

closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
});