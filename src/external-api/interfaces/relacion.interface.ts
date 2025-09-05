export interface RelacionResponse {
    ok:   boolean;
    data: Relacion[];
}

export interface Relacion {
    IDRELACION:         string;
    RPA:                null;
    VIF:                null;
    IMPUTADODELITOVICT: string;
    COD_DELITO:         string;
    CRR_IDIMPUTADO:     string;
    CRR_IDVICTIMA:      null;
    EST_RELACION:       string;
    GLSESTRELACION:     string;
    COD_MOTTERMINO:     string;
    MOTTERMINO:         string;
    MOTSUSPENCION:      null;
    FECHACAMBIOESTADO:  string;
    PROCTRAMITA:        null;
    PROCTERMINO:        string;
    ETAPA:              string;
    CRR_IDDELITO:       string;
}