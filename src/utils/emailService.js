import emailjs from '@emailjs/browser';

// Fill these in after setting up EmailJS (see setup instructions)
const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || '';
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '';
const TEMPLATE_CUSTOMER = import.meta.env.VITE_EMAILJS_TEMPLATE_CUSTOMER || '';
const TEMPLATE_OWNER    = import.meta.env.VITE_EMAILJS_TEMPLATE_OWNER    || '';

const OWNER_EMAIL = 'chhayagunawat@gmail.com';
const OWNER_NAME  = 'Saara';

function toyNames(toyIds, toys) {
  return toyIds
    .map(id => toys.find(t => t.id === id))
    .filter(Boolean)
    .map(t => `${t.emoji} ${t.name} ($${t.price}/wk)`)
    .join(', ');
}

export async function sendBookingEmails(form, toys) {
  if (!SERVICE_ID || !PUBLIC_KEY) {
    console.warn('EmailJS not configured — skipping email send.');
    return;
  }

  const toyList = toyNames(form.toys, toys);
  const baseParams = {
    customer_name:  form.name,
    customer_phone: form.phone,
    customer_email: form.email || '(not provided)',
    toy_list:       toyList,
    pickup_date:    form.from,
    return_date:    form.to,
    notes:          form.notes || '—',
    owner_name:     OWNER_NAME,
    owner_email:    OWNER_EMAIL,
  };

  const sends = [];

  // Confirmation to customer (only if they gave an email)
  if (form.email && TEMPLATE_CUSTOMER) {
    sends.push(
      emailjs.send(SERVICE_ID, TEMPLATE_CUSTOMER, {
        ...baseParams,
        to_name:  form.name,
        to_email: form.email,
      }, PUBLIC_KEY)
    );
  }

  // Notification to owner
  if (TEMPLATE_OWNER) {
    sends.push(
      emailjs.send(SERVICE_ID, TEMPLATE_OWNER, {
        ...baseParams,
        to_name:  OWNER_NAME,
        to_email: OWNER_EMAIL,
      }, PUBLIC_KEY)
    );
  }

  await Promise.all(sends);
}
