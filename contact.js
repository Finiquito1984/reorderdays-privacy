(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('contact-status');
  var ACCESS_KEY = '81f03815-9325-4cdf-a733-22824060ea69';

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var email = String(data.get('email') || '').trim();
    var message = String(data.get('message') || '').trim();
    if (!name || !message || !validEmail(email)) {
      status.textContent = 'Enter a name, a valid email, and a message.';
      return;
    }
    status.textContent = 'Sending…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: 'Contact — ReorderDays',
        name: name,
        email: email,
        message: message
      })
    }).then(function (res) { return res.json(); }).then(function (body) {
      if (body && body.success) {
        status.textContent = 'Message sent. The reply will come to the address you entered.';
        form.reset();
      } else {
        status.textContent = 'The message could not be sent. Check the connection and try again.';
      }
    }).catch(function () {
      status.textContent = 'The message could not be sent. Check the connection and try again.';
    });
  });
})();
