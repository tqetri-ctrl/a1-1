const FORM_ENDPOINT = 'https://formspree.io/f/xjyroyby';

const contactForm = document.querySelector('#contact-form');
const statusLine = document.querySelector('#form-status');
const submitButton = contactForm.querySelector('[type="submit"]');
const fields = [...contactForm.querySelectorAll('input, textarea')];
// status: idle | sending | success | error
const formState = { errors: {}, touched: new Set(), status: 'idle' };
const STATUS_TEXT = {
  idle: '',
  sending: '보내는 중입니다...',
  success: '메시지가 전송되었습니다.',
  error: '전송하지 못했습니다. 잠시 후 다시 보내 주세요.',
};

const readValues = () => Object.fromEntries(fields.map(({ name, value }) => [name, value]));

const renderForm = () => {
  const { errors, touched, status } = formState;
  const isSending = status === 'sending';
  fields.forEach((field) => {
    field.readOnly = isSending;
    const message = touched.has(field.name) ? errors[field.name] : undefined;
    field.classList.toggle('input-invalid', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.querySelector(`#${field.id}-error`).textContent = message ?? '';
  });
  submitButton.disabled = isSending;
  statusLine.textContent = STATUS_TEXT[status];
  statusLine.classList.toggle('failed', status === 'error');
};

const sendMessage = async () => {
  const body = new FormData(contactForm);
  formState.status = 'sending';
  renderForm();

  try {
    const response = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body });
    if (!response.ok) throw new Error(`Formspree ${response.status}`);
    contactForm.reset();
    formState.touched.clear();
    formState.status = 'success';
  } catch (error) {
    console.warn(error);
    formState.status = 'error'; // 입력한 내용은 남겨 두어 다시 보낼 수 있게 한다
  }
  renderForm();
};

contactForm.addEventListener('input', ({ target }) => {
  formState.touched.add(target.name);
  formState.errors = validateContact(readValues());
  formState.status = 'idle';
  renderForm();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (formState.status === 'sending') return;
  formState.errors = validateContact(readValues());
  const invalid = fields.find(({ name }) => formState.errors[name]);
  if (invalid) {
    fields.forEach(({ name }) => formState.touched.add(name));
    formState.status = 'idle';
    renderForm();
    invalid.focus();
    return;
  }
  sendMessage();
});
