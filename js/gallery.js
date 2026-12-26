const galleryTrack = document.querySelector('.gallery-track');

const prevButton = document.querySelector('.gallery-button.prev');
const nextButton = document.querySelector('.gallery-button.next');

const midIndex = Math.floor(galleryTrack.children.length / 2);

let coolDown = false;
let coolTime = 500; // Cooldown time in milliseconds

function onPrevButtonClick(){
    if (coolDown) return;

    const offset = galleryTrack.children[midIndex].offsetWidth + 20;
    galleryTrack.style.transition = 'transform 0.5s ease';
    galleryTrack.style.transform = `translateX(${offset}px)`;

    for (const item of galleryTrack.children) {
        item.classList.remove('gallery-item-center');
        if (item === galleryTrack.children[midIndex-1]) {
            item.classList.add('gallery-item-center');
        }
    }

    coolDown = true;
    setTimeout(onEndTransition, coolTime);

    function onEndTransition() {

        galleryTrack.style.transition = 'none';
        galleryTrack.style.transform = 'translateX(0)';

        const last = galleryTrack.lastElementChild;
        if (last) {
            galleryTrack.prepend(last);
        }
        else {
            return;
        }
        
        coolDown = false;
    }
}

function onNextButtonClick(){
    if (coolDown) return;

    const offset = -(galleryTrack.children[midIndex].offsetWidth + 20);
    galleryTrack.style.transition = 'transform 0.5s ease';
    galleryTrack.style.transform = `translateX(${offset}px)`;

    for (const item of galleryTrack.children) {
        item.classList.remove('gallery-item-center');
        if (item === galleryTrack.children[midIndex+1]) {
            item.classList.add('gallery-item-center');
        }
    }

    coolDown = true;
    setTimeout(onEndTransition, coolTime);

    function onEndTransition() {

        galleryTrack.style.transition = 'none';
        galleryTrack.style.transform = 'translateX(0)';

        const first = galleryTrack.firstElementChild;
        if (first) {
            galleryTrack.append(first);
        }
        else {
            return;
        }

        coolDown = false;
    }
}

nextButton.addEventListener('click', onNextButtonClick);
prevButton.addEventListener('click', onPrevButtonClick);