import { Resend } from 'resend';

export default const resend = new Resend('re_d2hx7qUd_CsUXnUA1J6S7vjuZt5od6dcu');

resend.emails.send({
  from: 'onboarding@resend.dev',
  to: 'richardlg231@gmail.com',
  subject: 'Hello World',
  html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
});
