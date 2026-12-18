async function getDadosEstados() {
    const res = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome");
    const estados = await res.json();

    const lista = document.querySelector("#ul-estados")

    for (const estado of estados) {
        const link = document.createElement("a");
        link.textContent = estado.nome;
        lista.appendChild(link);
    }
}

document.querySelector("#btn-estados").addEventListener("click", getDadosEstados);