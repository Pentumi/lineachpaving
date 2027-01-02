(function () {
  var OWN = '0879199059';
  function normalise(v) {
    var d = v.replace(/[\s().\-]/g, '');
    if (d.indexOf('+353') === 0) d = '0' + d.slice(4);
    else if (d.indexOf('00353') === 0) d = '0' + d.slice(5);
    d = d.replace(/^0+(?=0)/, '');
    return d;
  }
  function check(input) {
    var v = input.value.trim();
    var n = normalise(v);
    var msg = '';
    if (!v) msg = '';
    else if (!/^0\d{8,9}$/.test(n)) msg = 'Please enter a valid Irish phone number, for example 087 123 4567 or 01 234 5678.';
    else if (n === OWN) msg = 'Please enter your own phone number so we can call you back.';
    input.setCustomValidity(msg);
    return msg;
  }
  document.querySelectorAll('input[type="tel"][name="phone"]').forEach(function (input) {
    input.setAttribute('inputmode', 'tel');
    input.setAttribute('autocomplete', 'tel');
    input.addEventListener('input', function () { check(input); });
    input.addEventListener('blur', function () { if (check(input)) input.reportValidity(); });
    if (input.form) input.form.addEventListener('submit', function (e) {
      if (check(input)) { e.preventDefault(); input.reportValidity(); }
    });
  });
})();
