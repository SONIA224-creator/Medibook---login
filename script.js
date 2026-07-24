function togglePassword(){
  const input = document.getElementById('password');
  const link = document.querySelector('.show-link');
  if(input.type === 'password'){
    input.type = 'text';
    link.textContent = 'Hide';
  } else {
    input.type = 'password';
    link.textContent = 'Show';
  }
}