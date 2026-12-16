const contactForm = document.querySelector('#contact-form');
const successBox = document.querySelector('#form-success');
const fields = [...contactForm.querySelectorAll('input, textarea')];
const formState = { errors: {}, touched: new Set(), sent: false };

const readValues = () => Object.fromEntries(fields.map(({ name, value }) => [name, value]));

const renderForm = () => {
  const { errors, touched, sent } = formState;
  fields.forEach((field) => {
    const message = touched.has(field.name) ? errors[field.name] : undefined;
    field.classList.toggle('input-invalid', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.querySelector(`#${field.id}-error`).textContent = message ?? '';
  });
  successBox.textContent = sent ? '메시지가 전송되었습니다. (데모: 실제 메일은 발송되지 않습니다)' : '';
};

contactForm.addEventListener('input', ({ target }) => {
  formState.touched.add(target.name);
  formState.errors = validateContact(readValues());
  formState.sent = false;
  renderForm();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formState.errors = validateContact(readValues());
  const invalid = fields.find(({ name }) => formState.errors[name]);
  formState.sent = !invalid;
  if (invalid) {
    fields.forEach(({ name }) => formState.touched.add(name));
    invalid.focus();
  } else {
    contactForm.reset();
    formState.touched.clear();
  }
  renderForm();
});
