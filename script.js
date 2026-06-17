// Formulário de contato
document.getElementById('formContato').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    
    if (nome && email && mensagem) {
        document.getElementById('mensagemSucesso').style.display = 'block';
        this.reset();
        
        setTimeout(function() {
            document.getElementById('mensagemSucesso').style.display = 'none';
        }, 3000);
    }
});

// Scroll suave para os links do menu
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});