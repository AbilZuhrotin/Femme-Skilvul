// Tambahkan kode JavaScript kalian di file ini

function handleGetFormData() {
    return {
        name: document.getElementById("name").value,
        city: document.getElementById("city").value,
        email: document.getElementById("email").value,
        zipCode: document.getElementById("zip-code").value,
        status: document.getElementById("status").checked
    };
}

function isNumber(str) {
    if (str === "") return false; // tambah pengecekan string kosong
    return !isNaN(str);
}

function checkboxIsChecked() {
    return document.getElementById("status").checked;
}

function validateFormData(formData) {
    if (!formData) return false; // pastikan formData tidak null
    return isNumber(formData.zipCode) && checkboxIsChecked();
}

function submit(event) {
  const warning = document.getElementById('warning');
  const formData = handleGetFormData();
 
  if (!validateFormData(formData)) {
    warning.innerHTML = "Periksa form anda sekali lagi";
    console.log('Form validation failed');
  } else {
    warning.innerHTML = "";
  }
}

document.getElementById('submit-form').addEventListener('click', (event) => {
  event.preventDefault();
  submit(event);
  console.log('semua di eksekusi')
});
