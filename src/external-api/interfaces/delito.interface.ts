export interface DelitoResponse {
    ok:   boolean;
    data: Delito[];
}

export interface Delito {
    CRR_IDDELITO:        string;
    CODMATERIA:          string;
    MATERIA:             string;
    FECHAHECHO:          string;
    COMUNA:              null;
    DIRECCIONDELITO:     string;
    SITIOSUCESO:         string;
    MEDIOCOMDELITOYARMA: null;
    EST_DELITO:          string;
    GLS_ESTDELITO:       string;
}
