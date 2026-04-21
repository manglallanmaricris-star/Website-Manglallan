// Simple script to handle navigation highlights or interactions
document.addEventListener("DOMContentLoaded", function() {
    console.log("Maricris Portfolio: System Online.");
});

function celebrate() {
    Swal.fire({
        title: 'August 18, 2005',
        text: 'Happy Birthday, Maricris Manglallan!',
        iconHtml: '🎉', // You can use an image URL here or an emoji
        confirmButtonText: 'Close',
        confirmButtonColor: '#212529', // Dark color like the screenshot
        customClass: {
            popup: 'rounded-4 shadow-lg',
            title: 'fw-bold',
            confirmButton: 'rounded-pill px-5'
        },
        buttonsStyling: true,
        showClass: {
            popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
        }
    });
}