const typerElements = document.querySelectorAll('.typer');

function typeText(el, text, speed = 100) {
  return new Promise(resolve => {
    let index = 0;
    el.textContent = "";

    function step() {
      if (index < text.length) {
        el.textContent = text.slice(0, index + 1) + "_";
        index++;
        setTimeout(step, speed);
      } else {
        el.textContent = text;
        resolve();
      }
    }
    step();
  });
}

async function runSequence() {
  for (const el of typerElements) {
    const msg = el.getAttribute('data-message');
    await typeText(el, msg, el.getAttribute('data-speed') || 100);
  }
}

window.addEventListener('DOMContentLoaded', runSequence);
