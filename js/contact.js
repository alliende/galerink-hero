const form = document.getElementById('contact');
const statusLine = document.getElementById('status');
const {email, subject, message} = form.elements;

form.addEventListener('input', ({target}) => {
  target.setCustomValidity('');
  statusLine.textContent = '';
});
form.addEventListener('invalid', () => {
  statusLine.textContent = 'Revisa los campos antes de continuar.';
}, true);
form.addEventListener('submit', event => {
  event.preventDefault();
  for (const field of [subject, message]) {
    if (!field.value.trim()) {
      field.setCustomValidity('Escribe un texto en este campo.');
      field.reportValidity();
      return;
    }
  }
  const body = 'Correo de contacto: ' + email.value + '\r\n\r\n' + message.value.trim().replace(/\n/g, '\r\n');
  const uri = 'mailto:hola@galerink.com?subject=' + encodeURIComponent(subject.value.trim())
    + '&body=' + encodeURIComponent(body);
  if (uri.length > 2000) {
    statusLine.textContent = 'El mensaje es muy largo para abrirlo como enlace. Acórtalo o cópialo y envíalo a hola@galerink.com.';
    return;
  }
  statusLine.textContent = 'Borrador preparado. Confirma el envío en tu aplicación de correo. Si no se abre, copia el mensaje y escríbenos a hola@galerink.com.';
  window.location.href = uri;
});
form.hidden = false;
