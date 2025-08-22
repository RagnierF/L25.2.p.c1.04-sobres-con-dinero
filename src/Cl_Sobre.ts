export default class Cl_Sobre {
    private _valorBillete: number = 0;
    private _cantidadBillete: number = 0;

    constructor(valorBillete: number, cantidadBillete: number) {
        this.valorBillete = valorBillete;
        this.cantidadBillete = cantidadBillete;
    }

    set valorBillete(valorBillete: number) {
        this._valorBillete = +valorBillete;
    }

    get valorBillete(): number {
        return this._valorBillete;
    }

    set cantidadBillete(cantidadBillete: number) {
        this._cantidadBillete = +cantidadBillete;
    }

    get cantidadBillete(): number {
        return this._cantidadBillete;
    }

    totalSobre(): number {
        return this._valorBillete * this._cantidadBillete
    }
}