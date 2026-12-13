document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Скасовуємо стандартну відправку

        let isValid = true;
        let firstInvalidField = null;

        // Поля для перевірки
        const fields = form.querySelectorAll('input[required], textarea[required]');

        fields.forEach((field) => {
            const errorElement = document.getElementById(`${field.id}-error`);
            
            if (!field.checkValidity()) {
                isValid = false;
                field.setAttribute('aria-invalid', 'true');
                
                if (errorElement) {
                    errorElement.textContent = `Помилка: ${field.validationMessage}`;
                    errorElement.style.color = '#c0392b';
                }

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            } else {
                field.removeAttribute('aria-invalid');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }
        });

        if (!isValid) {
            if (firstInvalidField) {
                firstInvalidField.focus(); // Встановлюємо фокус на перше поле з помилкою
            }
            if (formStatus) {
                formStatus.textContent = '';
            }
        } else {
            if (formStatus) {
                formStatus.textContent = 'Дякуємо! Ваше повідомлення успішно прийнято командою SeoulMate.';
                formStatus.style.color = '#27ae60';
            }
            form.reset(); // Очищаємо форму після успіху
        }
    });
});