(function(){
  var el = document.querySelector('.nav-logo-icon');
  if (!el) return;
  anime({
    targets: el,
    keyframes: [
      { boxShadow: '0 0 6px rgba(77,217,246,0)' },
      { boxShadow: '0 0 16px rgba(77,217,246,0.3)' },
      { boxShadow: '0 0 6px rgba(77,217,246,0)' }
    ],
    duration: 2400,
    loop: true,
    easing: 'easeInOutSine',
    delay: 600
  });
  anime({
    targets: el,
    scale: [1, 1.05, 1],
    duration: 2400,
    loop: true,
    easing: 'easeInOutSine',
    delay: 600
  });
  el.addEventListener('mouseenter', function(){
    anime({ targets: this, rotate: [0, 360], scale: [1, 1.18], duration: 550, easing: 'easeOutExpo' });
  });
  el.addEventListener('mouseleave', function(){
    anime({ targets: this, rotate: [360, 720], scale: [1.18, 1], duration: 550, easing: 'easeOutExpo' });
  });
})();
