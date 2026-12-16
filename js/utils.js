// DOM 없이 동작하는 순수 함수. 브라우저에서는 전역, Node 테스트에서는 module.exports로 사용한다.
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

const resolveTheme = (stored, prefersDark) =>
  stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';

const filterCases = (cases, category) => (category === 'all' ? cases : cases.filter((item) => item.category === category));

const wrapIndex = (index, length) => ((index % length) + length) % length;

const validateContact = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = '이름을 입력해 주세요.';
  if (!email.trim()) errors.email = '이메일을 입력해 주세요.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = '이메일 형식이 올바르지 않습니다.';
  if (!message.trim()) errors.message = '메시지를 입력해 주세요.';
  return errors;
};

if (typeof module !== 'undefined') {
  module.exports = { escapeHtml, resolveTheme, validateContact, filterCases, wrapIndex };
}
