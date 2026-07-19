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
  el.addEventListener('mouseenter', function(){
    anime({ targets: this, scale: [1, 1.12], duration: 400, easing: 'easeOutExpo' });
  });
  el.addEventListener('mouseleave', function(){
    anime({ targets: this, scale: [1.12, 1], duration: 400, easing: 'easeOutExpo' });
  });
})();
