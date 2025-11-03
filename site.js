//Переключатели слайдера
const slides = document.querySelector('.slides');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let slideIndex = 0;
const slideWidth = 400; 
const slideCount = slides.children.length; 

function showSlide(index) {
    slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

prevBtn.addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    showSlide(slideIndex);
});

nextBtn.addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % slideCount;
    showSlide(slideIndex);
});

//слайдеры
var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var panel = this.nextElementSibling;
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
}

function navigateTo(blockId) {
    const block = document.getElementById(blockId + '-block');
    if (block) {
      block.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  // Привязка событий к кнопкам
  document.querySelectorAll('.buttons button').forEach(button => {
    button.addEventListener('click', function() {
      const blockId = this.getAttribute('onclick').match(/navigateTo\('(\w+)'\)/)[1];
      navigateTo(blockId);
    });
  });

  // Работа с формой
  document.getElementById('training-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Предотвращаем отправку формы
  
    // Получаем данные из формы
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
  
    // Выводим данные в консоль (для тестирования)
    console.log('Имя:', name);
    console.log('Email:', email);
  
    // Показываем модальное окно
    var modal = document.getElementById('modal');
    modal.style.display = "block";
  
    // Очищаем поля формы
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
  
    // Когда пользователь нажимает на крестик, закрываем модальное окно
    var span = document.getElementsByClassName("close")[0];
    span.onclick = function() {
      modal.style.display = "none";
    }
  
    // Когда пользователь нажимает за пределами модального окна, закрываем его
    window.onclick = function(event) {
      if (event.target == modal) {
        modal.style.display = "none";
      }
    }
  });



// Кнопка "Наверх"

var scrollToTopBtn = document.getElementById("scrollToTopBtn");

// Когда пользователь прокручивает страницу, проверяем положение
window.onscroll = function() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    scrollToTopBtn.style.display = "block"; // Показываем кнопку
  } else {
    scrollToTopBtn.style.display = "none"; // Скрываем кнопку
  }
};

// Когда пользователь нажимает на кнопку, прокручиваем страницу вверх
scrollToTopBtn.onclick = function() {
  document.body.scrollTop = 0; // Для Safari
  document.documentElement.scrollTop = 0; // Для Chrome, Firefox, IE и Opera
};