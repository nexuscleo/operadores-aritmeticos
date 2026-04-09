const operadores = [
    {
        nome: 'Subtração',
        simbolo: '-',
        desc: 'Subtrai o segundo valor do primeiro.',
        exemplo: '10 - 5',
        res: 5
    },
    {
        nome: 'Multiplicação',
        simbolo: '*',
        desc: 'Multiplica dois valores.',
        exemplo: '7 * 6',
        res: 42
    },
    {
        nome: 'Divisão',
        simbolo: '/',
        desc: 'Divide dois valores.',
        exemplo: '100 / 4',
        res: 25
    },
    {
        nome: 'Exponenciação',
        simbolo: '**',
        desc: 'Eleva a base ao expoente.',
        exemplo: '2 ** 3',
        res: 8
    },
    {
        nome: 'Resto',
        simbolo: '%',
        desc: 'Retorna o resto da divisão entre dois valores.',
        exemplo: '10 % 3',
        res: 1
    },
    {
        nome: 'Soma',
        simbolo: '+',
        desc: 'Soma dois valores.',
        exemplo: '5 + 5',
        res: 10 
    },
    {
        nome: 'Incremento',
        simbolo: '++',
        desc: 'Incrementa o valor em 1.',
        exemplo: 'let x = 10; x++',
        res: 11
    },
    {
        nome: 'Decremento',
        simbolo: '--',
        desc: 'Decrementa o valor em 1.',
        exemplo: 'let x = 10; x--',
        res: 9
    },
    {
        nome: 'Atribuição',
        simbolo: '=',
        desc: 'Atribui um valor à variável.',
        exemplo: 'let x = 10',
        res: 10
    },
    {
        nome: 'Atribuição de Soma',
        simbolo: '+=',
        desc: 'Soma um valor à variável.',
        exemplo: 'let x = 5; x += 5',
        res: 10
    },
    {
        nome: 'Atribuição de Subtração',
        simbolo: '-=',
        desc: 'Subtrai um valor da variável.',
        exemplo: 'let x = 10; x -= 5',
        res: 5
    },
    {
        nome: 'Atribuição de Multiplicação',
        simbolo: '*=',
        desc: 'Multiplica a variável por um valor.',
        exemplo: 'let x = 7; x *= 6',
        res: 42
    },
    {
        nome: 'Atribuição de Divisão',
        simbolo: '/=',
        desc: 'Divide a variável por um valor.',
        exemplo: 'let x = 100; x /= 4',
        res: 25
    },
    {
        nome: 'Atribuição de Resto',
        simbolo: '%=',
        desc: 'Atribui o resto da divisão à variável.',
        exemplo: 'let x = 10; x %= 3',
        res: 1
    },
    {
        nome: 'Atribuição de Exponenciação',
        simbolo: '**=',
        desc: 'Eleva a variável à potência.',
        exemplo: 'let x = 2; x **= 3',
        res: 8
    }
];

const grid = document.getElementById('operator-grid');

// Função para renderizar os cards restantes dinamicamente
operadores.forEach(op => {
    const card = document.createElement('div');
    card.className = 'card-glass';
    card.innerHTML = `
        <div class="icon">${op.simbolo}</div>
        <h3>${op.nome}</h3>
        <p>${op.desc}</p>
        <code>Ex: ${op.exemplo} = ${op.res}</code>
    `;
    card.onclick = () => animarClick(card);
    grid.appendChild(card);
});

// Função para animar o clique nos cards
function animarClick(elemento) {
    elemento.style.transform = 'scale(0.95)';
    setTimeout(() => {
        elemento.style.transform = 'translateY(-5px) scale(1)';
    }, 150);
    console.log("Operador selecionado!");
}

console.log("Interface Neon carregada com sucesso.");