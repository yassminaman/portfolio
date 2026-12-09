
// Project Image Galleries

document.querySelectorAll('.project-gallery').forEach(gallery => {

    const track = gallery.querySelector('.gallery-track');
    const nextBtn = gallery.querySelector('.next-btn');
    const prevBtn = gallery.querySelector('.prev-btn');

    nextBtn.addEventListener('click', () => {
        track.scrollBy({
            left: track.clientWidth * 0.75,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({
            left: -track.clientWidth * 0.75,
            behavior: 'smooth'
        });
    });

    // Mouse Drag
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX;
        scrollLeft = track.scrollLeft;
        track.style.cursor = 'grabbing';
    });

    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });

    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });

    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;

        e.preventDefault();

        const distance = e.pageX - startX;
        track.scrollLeft = scrollLeft - distance;
    });

});
