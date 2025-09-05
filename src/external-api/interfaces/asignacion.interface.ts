export interface AsignacionResponse {
    ok:   boolean;
    data: Asignacion[];
}

export interface Asignacion {
    FEC_ASIGNACION:    string;
    IDF_RUTFISCAL:     string;
    ASIGNACION:        string;
    TIP_ASIGNACION:    string;
    GLS_TIPASIGNACION: string;
    COD_FISCALIA:      string;
    GLS_DESCFISCALIA:  string;
    GLS_MOTASIGNACION: string;
    GLS_ESTASIGNACION: string;
    USR_ASIGNACION:    string;
}