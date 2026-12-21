
const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {

    // Main card image
    header.innerHTML = '<img src="https://media.timeout.com/images/106041640/750/562/image.jpg" alt="Main landscape image">';

    // Card title
    title.innerHTML = 'Beautiful Places to Explore';

    // Card description
    excerpt.innerHTML = 'Discover amazing destinations around the world. Explore beautiful places, nature and unforgettable landscapes.';

    // Author profile image
    profile_img.innerHTML = '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBJIQ5_zJiv2QiGDcjRQBsz-UKjzaUFUEvIoZkKSkeOypVX9tGAu40gWeA&s=10" alt="Author profile">';

    // Author name
    name.innerHTML = 'Sameer Yadav';

    // Date
    date.innerHTML = 'December 21, 2026';

    // Remove loading background animation
    animated_bgs.forEach((bg) => {
        bg.classList.remove('animated-bg');
    });

    animated_bg_texts.forEach((bg) => {
        bg.classList.remove('animated-bg-text');
    });
}
