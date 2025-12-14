// Простая обработка клика по кнопке CTA
// Можно расширить функционал позже

document.addEventListener("DOMContentLoaded", function () {
  const ctaButton = document.querySelector(".cta-button");

  // Обработчик клика на кнопку "Мои навыки"
  if (ctaButton) {
    ctaButton.addEventListener("click", function () {
      // Здесь можно добавить логику перехода к секции навыков
      // Например: scroll к секции или открытие модального окна
      console.log("Переход к секции навыков");

      // Пример: плавная прокрутка (если есть секция с id="skills")
      // const skillsSection = document.getElementById('skills');
      // if (skillsSection) {
      //     skillsSection.scrollIntoView({ behavior: 'smooth' });
      // }
    });
  }

  // Интерактивный курсор (без анимации)
  const cursorTrail = document.querySelector(".cursor-trail");

  // Отслеживание движения мыши
  document.addEventListener("mousemove", function (e) {
    if (cursorTrail) {
      cursorTrail.style.left = e.clientX + "px";
      cursorTrail.style.top = e.clientY + "px";
      cursorTrail.style.opacity = "0.6";
    }
  });

  // Скрываем курсор когда мышь покидает страницу
  document.addEventListener("mouseleave", function () {
    if (cursorTrail) {
      cursorTrail.style.opacity = "0";
    }
  });

  // Показываем курсор когда мышь возвращается
  document.addEventListener("mouseenter", function () {
    if (cursorTrail) {
      cursorTrail.style.opacity = "0.6";
    }
  });

  // Интерактивный эффект при наведении на элементы
  const interactiveElements = document.querySelectorAll(
    ".cta-button, .hero-name, .hero-subtitle"
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", function () {
      if (cursorTrail) {
        cursorTrail.style.opacity = "0.8";
      }
    });

    element.addEventListener("mouseleave", function () {
      if (cursorTrail) {
        cursorTrail.style.opacity = "0.6";
      }
    });
  });
});
