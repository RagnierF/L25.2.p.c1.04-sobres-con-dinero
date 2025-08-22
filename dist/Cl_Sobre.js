export default class Cl_Sobre {
    constructor(valorBillete, cantidadBillete) {
        this._valorBillete = 0;
        this._cantidadBillete = 0;
        this.valorBillete = valorBillete;
        this.cantidadBillete = cantidadBillete;
    }
    set valorBillete(valorBillete) {
        this._valorBillete = +valorBillete;
    }
    get valorBillete() {
        return this._valorBillete;
    }
    set cantidadBillete(cantidadBillete) {
        this._cantidadBillete = +cantidadBillete;
    }
    get cantidadBillete() {
        return this._cantidadBillete;
    }
    totalSobre() {
        return this._valorBillete * this._cantidadBillete;
    }
}
