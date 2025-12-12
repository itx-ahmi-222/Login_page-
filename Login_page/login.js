/* ---------------- Bigger Neon Streak Cursor ---------------- */
const streakCount = 12; // number of trail segments
const streaks = [];

for (let i = 0; i < streakCount; i++) {
  const s = document.createElement('div');
  s.classList.add('neon-streak');
  s.style.opacity = (streakCount - i) / streakCount;
  const size = 12 - i*0.6;  // bigger start size
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  document.body.appendChild(s);
  streaks.push({el: s, x: 0, y: 0});
}

let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateStreak() {
  let x = mouseX, y = mouseY;
  streaks.forEach((s, index) => {
    s.x += (x - s.x) * 0.25;
    s.y += (y - s.y) * 0.25;
    s.el.style.transform = `translate(${s.x}px, ${s.y}px)`;
    x = s.x;
    y = s.y;
  });
  requestAnimationFrame(animateStreak);
}
animateStreak();


/* ---------------- Floating Bubbles Background ---------------- */
const bubbleCount = 40; // number of bubbles
const bubbles = [];

for(let i=0;i<bubbleCount;i++){
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  const size = 10 + Math.random()*40;
  bubble.style.width = size+'px';
  bubble.style.height = size+'px';
  bubble.style.left = Math.random()*window.innerWidth + 'px';
  bubble.style.top = Math.random()*window.innerHeight + 'px';
  bubble.speed = 0.2 + Math.random()*1; // movement speed
  document.body.appendChild(bubble);
  bubbles.push(bubble);
}

function animateBubbles(){
  bubbles.forEach(b => {
    let top = parseFloat(b.style.top);
    top -= b.speed;
    if(top < -50) top = window.innerHeight + 50; // reset to bottom
    b.style.top = top + 'px';
  });
  requestAnimationFrame(animateBubbles);
}
animateBubbles();
