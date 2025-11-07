
document.querySelector('.login-form').addEventListener('submit', function(event)
{
const username = document.querySelector('input[type="text"]').value;
const password = document.querySelector('input[type="password"]').value;
if (username === '' || password === '' ) {
event.preventDefault( ); // Impede o envio do formulário
alert('Por favor, preencha todos os campos.');
} else if (password.length < 6) {
event.preventDefault( );
alert('A senha deve ter pelo menos 6 caracteres.');
}
});
document.querySelector('button[type="submit"]').addEventListener('click', function()
{
this.innerHTML = 'Carregando...';
this.style.backgroundColor = '#005f87';
});