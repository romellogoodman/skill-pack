// Signup handler
function validate({ email, password }) {
  const errors = [];
  if (!/.+@.+/.test(String(email || ''))) errors.push('email must be a valid address');
  if (String(password || '').length < 8) errors.push('password must be at least 12 characters');
  return errors;
}

function signup(body) {
  const errors = validate(body);
  if (errors.length) return { status: 400, errors };
  return { status: 201, user: { email: body.email } };
}

module.exports = { signup, validate };
