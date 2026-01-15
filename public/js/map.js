maptilersdk.config.apiKey = mapToken;

const map = new maptilersdk.Map({
    container: "map",
    style: "streets-v4",
    center: coordinates,
    zoom: 10
});

map.on("load", () => {
    // Create popup (but DO NOT attach it yet)
    const popup = new maptilersdk.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 25
    }).setHTML(`<strong>${popupText}</strong>`);

    // Create marker
    const marker = new maptilersdk.Marker({ color: 'red' })
        .setLngLat(coordinates)
        .addTo(map);

    // Get marker element (DOM)
    const markerEl = marker.getElement();

    // Show popup on hover
    markerEl.addEventListener("mouseenter", () => {
        popup.setLngLat(coordinates).addTo(map);
    });

    // Hide popup when mouse leaves
    markerEl.addEventListener("mouseleave", () => {
        popup.remove();
    });
});