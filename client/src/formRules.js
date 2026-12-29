export const topics = ['Software', 'AI/Automation', 'Design', 'Growth', 'IT/Systems', 'Cloud/DevOps', 'Other'];
export const budgets = ['', '$100 - $500', '$500 - $1,000', '$1,000 - $2,500', '$2,500 - $5,000', 'Not sure yet'];

export function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 && !value.includes('..') &&
    /^[a-z0-9_%+'-](?:[a-z0-9._%+'-]{0,62}[a-z0-9_%+'-])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value);
}

export function contactError(data) {
  const { name, email, topic, company = '', phone = '', budget = '', message, consent } = data;
  if (typeof name !== 'string' || name.length > 120 || !/\p{L}/u.test(name) || /[\r\n]/.test(name))
    return ['name', 'Enter your name.'];
  if (!validEmail(email)) return ['email', 'Enter a valid work email, such as name@example.com.'];
  if (typeof company !== 'string' || company.length > 160 || /[\r\n]/.test(company))
    return ['company', 'Use up to 160 characters for the company name.'];
  if (!topics.includes(topic)) return ['topic', 'Choose a project type.'];
  if (typeof phone !== 'string' || (phone && (!/^\+?[0-9 ().-]{7,32}$/.test(phone) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))))
    return ['phone', 'Enter a phone number with 7 to 15 digits or leave it blank.'];
  if (!budgets.includes(budget)) return ['budget', 'Choose a budget or select Prefer not to say.'];
  if (typeof message !== 'string' || message.trim().length < 20 || message.length > 5000)
    return ['message', 'Describe your project in 20 to 5,000 characters.'];
  if (consent !== 'yes') return ['consent', 'Please agree to the privacy policy so we can respond.'];
}
