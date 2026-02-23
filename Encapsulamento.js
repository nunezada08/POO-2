class NaveEspacial {

    #estaVoando

    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }

    voar() {
        this.#estaVoando = true;
        return `${this.nome} está voando pelo espaço`;

    }

    pousar() {
        this.#estaVoando = false;
    }

    receberInfo() {
        return this.#estaVoando ? 'Não' : 'Sim';
    }
}

const minhaNave = new NaveEspacial('foguetão da morte');

console.log(minhaNave);
console.log(minhaNave.voar());

console.log(`Esta voando? ${minhaNave.receberInfo() === 'Sim' ? 'Decolagem autorizada' : 'Em Solo'}`);

console.log('-----------------------')

console.log(minhaNave.receberInfo())
