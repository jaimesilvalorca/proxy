export interface MovimientoEspecieResponse {
    ok:   boolean;
    status?:string,
    message?:string
    data: MovimientoEspecie[];
}

export interface MovimientoEspecie {
    IDF_COMPROBANTE:   string;
    FECHAMOVIMIENTO:   string;
    TIP_MOVIMIENTO:    string;
    GLS_TIPMOVIMIENTO: string;
    CAN_ESPECIE:       string;
    COD_UBICDEST:      string;
    GLS_UBICDEST:      string;
    TIP_RAZONMOV:      string;
    GLS_TIPRAZONMOV:   string;
    DURACION:          string;
}