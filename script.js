document.addEventListener("DOMContentLoaded", function() {
  const btnaboutme = document.getElementById("btn-aboutme");
  const info = document.getElementById("info");

  btnaboutme.addEventListener('click', function() {
    if (info.classList.contains('show')) {
      info.classList.remove('show');
      btnaboutme.textContent = "ABOUT ME";
    } else {
      info.classList.add('show');
      btnaboutme.textContent = "SHOW LESS";
    }
  });
});
