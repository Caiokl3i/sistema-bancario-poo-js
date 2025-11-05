class BancoCentral {
    static transacoesRegistradas = []

    static registrarTransacao(transacao) {
        this.transacoesRegistradas.push(transacao)
    }

    static gerarRelatorio() {
        console.log('\n------------------------ TRANSAÇÕES ACIMA DE R$1000 ------------------------')
        this.transacoesRegistradas.forEach(transacao => {
            console.log(`Proprietário: ${transacao.dono.nome}`)
            console.log(`valor: ${transacao.valor}`)
            console.log(`tipo: ${transacao.tipo}`)
            if (transacao.destino != '') {
                console.log(`Destinatário: ${transacao.destino}`)
            }
            console.log()
        })
    }
}

class Banco {
    #contadorNumAgencia = 1
    #contadorIdBanco = 0

    constructor(nome) {
        this.id = this.setId
        this.nome = nome
        this.agencias = []
    }

    setId() {
        this.#contadorIdBanco += 1
        return this.#contadorIdBanco
    }

    criarAgencia(nome) {
        const agencia = new Agencia(this.#contadorNumAgencia, nome, this)
        this.#contadorNumAgencia += 1
        this.agencias.push(agencia)
        return agencia
    }

    notificarBancoCentral(transacao) {
        BancoCentral.registrarTransacao(transacao)
    }
}

class Agencia {
    #contadorNumConta = 1

    constructor(cod, nome, banco) {
        this.cod = cod
        this.nome = nome
        this.contas = []
        this.banco = banco
    }

    criarConta(cliente) {
        const conta = new Conta(this.#contadorNumConta, cliente, this)
        this.#contadorNumConta += 1
        this.contas.push(conta)
        cliente.adicionarConta(conta)
    }
}

class Conta {
    constructor(numero, dono, agencia) {
        this.numero = numero
        this.dono = dono
        this.saldo = 0
        this.transacoes = []
        this.agencia = agencia
    }

    depositar(valor) {
        this.saldo += valor
        this.registrarTransacao('deposito', valor)
    }

    sacar(valor) {
        if (valor < this.saldo) {
            this.saldo -= valor
            this.registrarTransacao('saque', valor)
        } else {
            console.log('Saldo insuficiente')
        }
        
    }

    realizarPix(pessoaDestino, valor) {
        if (valor < this.saldo) {
            pessoaDestino.saldo += valor
            this.registrarTransacao('pix', valor, pessoaDestino.dono.nome)
        } else {
            console.log('Saldo insulficiente')
        }
    }

    registrarTransacao(tipo, valor, destino) {
        const transacao = new Transacao(this.dono, tipo, valor, destino)

        this.transacoes.push(transacao)

        if (valor > 1000) {
            this.agencia.banco.notificarBancoCentral(transacao)
        }
    }

    mostrarExtrato() {
        console.log('\n------------------------ EXTRATO DE MOVIMENTAÇÕES ------------------------')
        console.log(`Cliente: ${this.dono.nome}`)
        console.log(`Número da conta: ${this.numero}`)
        console.log(`Código/Nome da agência: ${this.agencia.cod} - ${this.agencia.nome}`)
        console.log(`Banco: ${this.agencia.banco.nome}\n`)

        this.transacoes.forEach(transacao => {
            console.log('------------------------------------------')
            console.log(`\nTipo: ${transacao.tipo}`)
            console.log(`valor: ${transacao.valor}`)
            if (transacao.destino != '') {
                console.log(`Destinatário: ${transacao.destino}`)
            }
            console.log()
        });
    }

    consultarSaldoTotal() {
        console.log('\n------------------------ SALDO TOTAL DA CONTA ------------------------')
        console.log(`Cliente: ${this.dono.nome}`)
        console.log(`Número da conta: ${this.numero}`)
        console.log(`Código/Nome da agência: ${this.agencia.cod} - ${this.agencia.nome}`)
        console.log(`Banco: ${this.agencia.banco.nome}\n`)
        console.log(`Saldo total: ${this.saldo}`)
    }
}

class Transacao {
    constructor(dono, tipo, valor, destino = '') {
        this.dono = dono
        this.tipo = tipo
        this.valor = valor
        this.destino = destino
    }
}

class Cliente {
    constructor(cpf, nome) {
        this.cpf = cpf
        this.nome = nome
        this.conta = ''
    }

    adicionarConta(conta) {
        this.conta = conta
    }
}

const bancoDoBrasil = new Banco('Banco do Brasil')

const agenciaTL = bancoDoBrasil.criarAgencia('Agencia Três lagoas')

const agenciaSP = bancoDoBrasil.criarAgencia('Agencia Sao Paulo')

const caio = new Cliente('12345678900', 'Caio Victor')

const ana = new Cliente('12312312344', 'Ana Luiza')

agenciaSP.criarConta(ana)

agenciaTL.criarConta(caio)

caio.conta.depositar(500)

caio.conta.sacar(50)

caio.conta.depositar(1500)

caio.conta.realizarPix(ana.conta, 1200)

caio.conta.mostrarExtrato()

ana.conta.mostrarExtrato()

caio.conta.consultarSaldoTotal()

ana.conta.consultarSaldoTotal()

BancoCentral.gerarRelatorio()