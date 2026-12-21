
const panels = document.querySelectorAll('.panel');

panels.forEach(panel => {
    panel.addEventListener('click', () => {

        // Remove active class from all panels
        removeActiveClasses();

        // Expand the clicked panel
        panel.classList.add('active');

    });
});

// Function to remove active class
function removeActiveClasses() {
    panels.forEach(panel => {
        panel.classList.remove('active');
    });
}
