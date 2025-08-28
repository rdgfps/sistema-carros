const fs = require('fs');
const readline = require('readline-sync');

let carros = [];
const ARQUIVO = 'carros.txt';

function salvar() {
    fs.writeFileSync(ARQUIVO, JSON.stringify(carros));
}

function carregar() {
    if (fs.existsSync(ARQUIVO)) {
        carros = JSON.parse(fs.readFileSync(ARQUIVO));
    }
}

function incluir() {
    const marca = readline.question('Marca: ');
    const modelo = readline.question('Modelo: ');
    const ano = parseInt(readline.question('Ano: '));
    const cor = readline.question('Cor: ');
    const preco = parseFloat(readline.question('Preco: '));
    const foto = readline.question('URL da Foto (ou caminho do arquivo, ex: "imagens/carro1.jpg"): '); 
    const id = carros.length ? carros[carros.length - 1].id + 1 : 1;
    carros.push({ id, marca, modelo, ano, cor, preco, foto });
    console.log('Carro incluído com sucesso!');
}

function listar() {
    console.table(carros);
}

function pesquisarPorModelo() {
    const modelo = readline.question('Digite o modelo para pesquisar: ').toLowerCase();
    const encontrados = carros.filter(c => c.modelo.toLowerCase().includes(modelo));
    console.table(encontrados);
}

function pesquisarPorIntervaloAno() {
    const inicio = parseInt(readline.question('Ano inicial: '));
    const fim = parseInt(readline.question('Ano final: '));
    const filtrados = carros.filter(c => c.ano >= inicio && c.ano <= fim);
    console.table(filtrados);
}

function gerarPagina(carrosParaMostrar, nomeArquivo, tituloSecao = 'Carros Disponíveis') {
    const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Catálogo de Carros</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 20px;
            color: #333;
        }
        .container {
            max-width: 900px;
            margin: 20px auto;
            background-color: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        h1 {
            text-align: center;
            color: #2c3e50;
            margin-bottom: 30px;
            font-size: 2.5em;
            padding-bottom: 10px;
        }
        h2 {
            color:rgb(77, 52, 219);
            font-size: 1.8em;
            margin-top: 30px;
            margin-bottom: 20px;
            text-align: center;
        }
        .carro-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
        }
        .carro-item {
            background-color: #ffffff;
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
            padding: 20px;
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .carro-item:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
        }
        .carro-item h3 {
            color: #2c3e50;
            font-size: 1.5em;
            margin-top: 0;
            margin-bottom: 10px;
            border-bottom: 1px dashed #cccccc;
            padding-bottom: 8px;
        }
        .carro-item p {
            margin: 5px 0;
            font-size: 0.95em;
            line-height: 1.4;
        }
        .carro-item strong {
            color: #34495e;
        }
        .carro-item .preco {
            font-size: 1.4em;
            color:rgb(60, 231, 69);
            font-weight: bold;
            text-align: right;
            margin-top: 15px;
            padding-top: 10px;
            border-top: 1px solid #eee;
        }
        .carro-item img {
            max-width: 100%;
            height: auto;
            border-radius: 4px;
            margin-bottom: 15px;
            object-fit: cover;
            max-height: 200px;
        }
        .no-results {
            text-align: center;
            font-size: 1.2em;
            color: #777;
            padding: 40px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Catálogo de Veículos</h1>
        <h2>${tituloSecao}</h2>
        ${carrosParaMostrar.length > 0 ? `
            <div class="carro-grid">
                ${carrosParaMostrar.map(c => `
                    <div class="carro-item">
                        <div>
                            ${c.foto ? `<img src="${c.foto}" alt="${c.marca} ${c.modelo}">` : ''} 
                            <h3>${c.marca} ${c.modelo}</h3>
                            <p><strong>ID:</strong> ${c.id}</p>
                            <p><strong>Ano:</strong> ${c.ano}</p>
                            <p><strong>Cor:</strong> ${c.cor}</p>
                        </div>
                        <div class="preco">R$ ${c.preco.toFixed(2)}</div>
                    </div>
                `).join('\n')}
            </div>
        ` : `
            <p class="no-results">Nenhum carro encontrado para esta seleção.</p>
        `}
    </div>
</body>
</html>`;
    fs.writeFileSync(nomeArquivo, html);
    console.log(`Página gerada: ${nomeArquivo}`);
}

function gerarPaginaTodos() {
    gerarPagina(carros, 'todos.html', 'Todos os Carros');
}

function gerarPaginaFiltroPrecoMaximo() {
    const precoMax = parseFloat(readline.question('Digite o preco maximo: '));
    const filtrados = carros.filter(c => c.preco <= precoMax);
    gerarPagina(filtrados, 'filtro_preco.html', `Carros até R$ ${precoMax.toFixed(2)}`);
}

function alterar() {
    const id = parseInt(readline.question('ID do carro a alterar: '));
    const carro = carros.find(c => c.id === id);
    if (carro) {
        carro.marca = readline.question(`Nova marca (${carro.marca}): `) || carro.marca;
        carro.modelo = readline.question(`Novo modelo (${carro.modelo}): `) || carro.modelo;
        carro.ano = parseInt(readline.question(`Novo ano (${carro.ano}): `)) || carro.ano;
        carro.cor = readline.question(`Nova cor (${carro.cor}): `) || carro.cor;
        carro.preco = parseFloat(readline.question(`Novo preco (${carro.preco}): `)) || carro.preco;
        carro.foto = readline.question(`Nova URL da Foto (${carro.foto || 'N/A'}): `) || carro.foto; 
        console.log('Carro alterado com sucesso.');
    } else {
        console.log('Carro não encontrado.');
    }
}

function excluir() {
    const id = parseInt(readline.question('ID do carro a excluir: '));
    const index = carros.findIndex(c => c.id === id);
    if (index >= 0) {
        carros.splice(index, 1);
        console.log('Carro excluído com sucesso.');
    } else {
        console.log('Carro não encontrado.');
    }
}

function menu() {
    carregar();
    let opcao;
    do {
        console.log('\n--- MENU DO SISTEMA DE CARROS ---');
        console.log('1. Incluir carro');
        console.log('2. Listar carros');
        console.log('3. Pesquisar por modelo');
        console.log('4. Pesquisar por intervalo de ano');
        console.log('5. Gerar Página Web de todos os carros');
        console.log('6. Gerar Página Web com filtro por preço máximo');
        console.log('7. Alterar carro');
        console.log('8. Excluir carro');
        console.log('9. Finalizar');
        opcao = parseInt(readline.question('Escolha uma opcao: '));
        switch (opcao) {
            case 1: incluir(); break;
            case 2: listar(); break;
            case 3: pesquisarPorModelo(); break;
            case 4: pesquisarPorIntervaloAno(); break;
            case 5: gerarPaginaTodos(); break;
            case 6: gerarPaginaFiltroPrecoMaximo(); break;
            case 7: alterar(); break;
            case 8: excluir(); break;
            case 9: salvar(); console.log('Saindo...'); break;
            default: console.log('Opção inválida. Tente novamente.');
        }
    } while (opcao !== 9);
}

menu();
