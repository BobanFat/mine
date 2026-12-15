// ================== ВАЛИДАЦИЯ ФОРМЫ ==================
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

// Наборы правил для каждого поля
const rules = {
    name:    v => /^[А-Яа-яЁёA-Za-z\- ]{2,}$/.test(v.trim()) || 'Имя: только буквы, минимум 2 символа',
    surname: v => /^[А-Яа-яЁёA-Za-z\- ]{2,}$/.test(v.trim()) || 'Фамилия: только буквы, минимум 2 символа',
    phone:   v => /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(v.trim()) || 'Формат: +7 (900) 123-45-67',
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Введите корректный e-mail',
    message: v => v.trim().length >= 10 || 'Сообщение: минимум 10 символов'
};

function checkField(input) {
    const rule = rules[input.id];
    if (!rule) return true;
    const result = rule(input.value);
    const field = input.closest('.form__field');
    const errorEl = field.querySelector('.form__error');

    if (result === true) {
        input.classList.remove('invalid');
        errorEl.textContent = '';
        return true;
    } else {
        input.classList.add('invalid');
        errorEl.textContent = result;
        return false;
    }
}

form.addEventListener('submit', e => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input, textarea');
    let allValid = true;

    inputs.forEach(input => {
        if (!checkField(input)) allValid = false;
    });

    if (allValid) {
        successMsg.textContent = 'Заявка отправлена! Спасибо, скоро свяжусь с вами.';
        form.reset();
    } else {
        successMsg.textContent = '';
    }
});

// Проверка по мере ввода
form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) checkField(input);
    });
});

// ================== БУРГЕР-МЕНЮ ==================
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
});

// Закрываем меню после клика по ссылке
nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('open');
        nav.classList.remove('open');
    });
});

// ================== ПРОСМОТР КАРТИНОК ==================
document.querySelectorAll('.work img').forEach(img => {
    img.addEventListener('click', () => {
        const box = document.createElement('div');
        box.className = 'lightbox';
        box.innerHTML = '<span class="lb-close">&times;</span>';
        const full = document.createElement('img');
        full.src = img.dataset.full;
        box.appendChild(full);
        document.body.appendChild(box);
        box.addEventListener('click', () => box.remove());
    });
});
