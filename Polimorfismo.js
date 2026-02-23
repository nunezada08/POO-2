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
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o Hiperespaco sob o comando do mestre: ${this.mestre}`;
    }


}


class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no Hiperespaco sob o comando do malvado e brabo lorde: ${this.mestre}`;
    }
}


const minhaNave = new NaveEspacial('foguetão da morte');
const minhaNaveJedi = new NaveJedi('Morcegão perigoso', 'Henrico');
const minhaNaveSith = new NaveSith('Majoras moon', 'Jhonatan');

console.log(minhaNave.voar());
console.log(minhaNaveJedi.voar());
console.log(minhaNaveSith.voar())

console.log(minhaNaveJedi.ativarHiperespaco())
console.log(minhaNaveSith.ativarHiperespaco())
