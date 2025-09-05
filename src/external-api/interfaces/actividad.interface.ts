export interface ActividadResponse {
    ok:   boolean;
    status?:string,
    message?:string
    data: Actividad[];
}

export interface Actividad {
    IDACTIVIDAD:          string;
    FECHAACTIVIDAD:       string;
    ACTIVIDADES:          string;
    OBVSINGRESADASYOTROS: string;
    NOMDOCUMENTO:         string;
    FECHASISTEMA:         string;
    USUARIO:              string;
    SOLICITUDESINTX:      string;
    COD_HITOACT:          string;
    EST_ACTIVIDAD:        string;
    GLS_ESTACTIVIDAD:     string;
    TIP_AMBITO:           string;
    GLS_TIPAMBITO:        string;
    CRR_IDHITO:           string;
    FIS_USUARIO:          string;
}
