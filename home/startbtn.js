const btn = document.getElementById('startBtn');
  btn.addEventListener('click', () => {
    btn.classList.add('lit');
    setTimeout(() => {
      document.getElementById('splash').classList.remove('active');
      document.getElementById('dashboard').classList.add('active');
    }, 700);
  });