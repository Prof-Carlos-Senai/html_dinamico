
const relatorio = document.getElementById('relatorio')
const gerar = document.getElementById('gerar')
const resRelat = document.getElementById('resRelat')

console.log(relatorio)
console.log(gerar)
console.log(resRelat)

gerar.addEventListener('click', (e) => {

    const saldo = Number(document.getElementById('saldo').value)
    console.log(saldo   )
    const relatorioTabela = `

    <h3> Injeção de HTML</h3>
    <table border="1">
        <thead>
            <tr><th>Título</th></tr>
        </thead>
        <tbody>
            <tr><td>Título</td></tr>
        </tbody>
    </table>
    `

    const relatorioTexto = `
    <h3> Injeção de HTML</h3>
    <p> Inserindo HTML
    `

    if(relatorio.value == 'tab'){
        resRelat.innerHTML = relatorioTabela
    }else if(relatorio.value == 'text'){
        resRelat.innerHTML = relatorioTexto
    }

    
})

