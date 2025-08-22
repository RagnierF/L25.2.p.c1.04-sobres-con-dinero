import Cl_Sobre from "./Cl_Sobre.js"

export default class Cl_Total {
    private acMontoSobres: number = 0;

    constructor() {
        this.acMontoSobres = 0;
    }

    procesarSobre(sobre: Cl_Sobre) {
        this.acMontoSobres += sobre.totalSobre();
    }

    sumaTotal(): number {
        return this.acMontoSobres;
    }   
}