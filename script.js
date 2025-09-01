
document.addEventListener('DOMContentLoaded', () => {
    const formEmpresa = document.getElementById('formEmpresa');
    const formCliente = document.getElementById('formCliente');
    const formBusca = document.getElementById('formBusca');

    if (formEmpresa) {
        formEmpresa.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Empresa cadastrada com sucesso!');
        });
    }

    if (formCliente) {
        formCliente.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Cliente cadastrado com sucesso!');
        });
    }

    if (formBusca) {
        formBusca.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('resultados').innerText = 'Resultados da busca aparecerão aqui.';
        });
    }
});
