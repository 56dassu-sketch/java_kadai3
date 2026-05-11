const hamburger = document.getElementById("hamburger");
const navigation = document.getElementById("hamburger-navigation");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navigation.classList.toggle("active");
});

// メニュー内リンクを押したらメニューを閉じる
const navLinks = document.querySelectorAll('#hamburger-navigation a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navigation.classList.remove('active');
  });
});