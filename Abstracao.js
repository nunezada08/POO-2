class NaveEspacial {
    constructor(nome) {
        this.nome = nome;
        this.estaVoando = false;
    }

    voar() {
        this.estaVoando = true;
        return `${this.nome} está voando pelo espaço`

    }

    pousar() {
        this.estaVoando = false
    }
}

const minhaNave = new NaveEspacial("foguetão da morte")

console.log(minhaNave);

console.log('---------------------')

console.log(minhaNave.voar())
console.log(`Esta voando? ${minhaNave.estaVoando ? 'Sim' : 'Não'}`);

console.log('---------------------');

minhaNave.pousar()
console.log(`Esta voando? ${minhaNave.estaVoando ? 'Sim' : 'Não'}`)
