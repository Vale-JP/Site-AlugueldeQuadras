// Initialize components and functionality
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Initialize any other global functionality here
    console.log('VôleiPro site initialized');
});

// Form submission handler for reservation form
function handleReservationSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate API call
    console.log('Reservation submitted:', data);
    
    // Show success message
    alert('Reserva enviada com sucesso! Entraremos em contato para confirmação.');
    event.target.reset();
    
    return false;
}

// Register form handlers when DOM is loaded
if (document.forms['reservation-form']) {
    document.forms['reservation-form'].addEventListener('submit', handleReservationSubmit);
}
