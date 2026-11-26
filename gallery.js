const picker = document.querySelector('.clip-picker');
const player = document.querySelector('#excerpt-player');
const title = document.querySelector('#excerpt-title');
const caption = document.querySelector('#excerpt-caption');
const track = player.querySelector('track');
let selected = picker.querySelector('[aria-pressed="true"]');

picker.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-clip]');
    if (!button || button === selected) return;

    const source = `media/referential/${button.dataset.clip}`;
    player.pause();
    player.poster = `${source}-poster.jpg`;
    track.src = `${source}.vtt`;
    player.src = `${source}.mp4`;
    title.textContent = button.querySelector('span').textContent;
    caption.textContent = button.dataset.caption;
    selected.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    selected = button;
});

picker.hidden = false;
