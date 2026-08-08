const socket = io();

socket.on("servicesUpdated", (service) => {
    const servicesList = document.querySelector("#services-list");

    if (!servicesList) return;

    const emptyMessage = document.querySelector("#empty-message");
    if (emptyMessage) emptyMessage.remove();

    const serviceCard = document.createElement("article");
    serviceCard.className = "service-card";
    serviceCard.dataset.serviceId = service._id;

    const details = [
        ["h2", service.name],
        ["p", service.description],
        ["p", `Duración: ${service.duration} minutos`],
        ["p", `Precio: $${service.price}`],
        ["p", `Categoría: ${service.category}`],
        ["p", `Disponibilidad: ${service.available ? "Disponible" : "No disponible"}`]
    ];

    details.forEach(([tag, text]) => {
        const element = document.createElement(tag);
        element.textContent = text;
        serviceCard.appendChild(element);
    });

    servicesList.appendChild(serviceCard);
});
