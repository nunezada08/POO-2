class NaveEspacial {
    #estaVoando;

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

class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o Hiperespaco sob o comando do mestre: ${this.mestre}`
    }
}


const minhaNave = new NaveEspacial('foguetão da morte');
const minhaNaveJedi = new NaveJedi('Morcegão perigoso', 'Henrico')

console.log(minhaNave);
console.log(minhaNaveJedi.ativarHiperespaco())
