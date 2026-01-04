document.addEventListener('DOMContentLoaded', function() {
    console.log('Gulp Exercise Loaded!');
    
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            alert('Você clicou em um card responsivo!');
        });
    });
});
