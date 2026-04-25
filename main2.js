document.addEventListener("DOMContentLoaded", () => {

    const mapa = L.map('mapa').setView([4.7110, -74.0721], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapa);

    mapa.on('click', function (e) {

        L.marker([e.latlng.lat, e.latlng.lng])
            .addTo(mapa)
            .bindPopup(`Pin: ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`);
    });

});