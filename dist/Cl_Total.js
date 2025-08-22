export default class Cl_Total {
    constructor() {
        this.acMontoSobres = 0;
        this.acMontoSobres = 0;
    }
    procesarSobre(sobre) {
        this.acMontoSobres += sobre.totalSobre();
    }
    sumaTotal() {
        return this.acMontoSobres;
    }
}
