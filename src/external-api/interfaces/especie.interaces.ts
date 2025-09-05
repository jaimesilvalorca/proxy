export interface EspecieResponse {
    ok:   boolean;
    status?:string;
    message?:string;
    data: Especie[];
}

export interface Especie {
    CODESPECIE:           string;
    FEC_INGRESO:          string;
    TIP_FAMILIA:          string;
    TIP_ESPECIE:          string;
    TIPFAMILIATIPESPECIE: string;
    OBSERVACION:          string;
    ESTVIGENCIA:          string;
    EVIDENCIA:            string;
    CANORIGINAL:          string;
    CANESPECIE:           string;
    CANSTOCK:             string;
    UNIMED:               string;
    ESTCONSERVACION:      string;
    UBICACIONESPECIE:     string;
    REGION:               string;
    COD_FISCALIA_RESP:    string;
    IDESPECIE:            string;
    CARACTERISTICA:       string;
}
