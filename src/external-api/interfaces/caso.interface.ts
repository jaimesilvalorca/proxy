export interface CasoResponse {
    ok:boolean,
    data:Caso[]
}

export interface Caso {
    IDCASO: string;
    ROLUNICO: string;
    ROLINTERNO: string;
    NOMBRECASO: string;
    FISCALIA: string;
    NOMBRESAPELL: string;
    ESTADOCASO: string;
    ORIGENCASO: string;
    FECHAFISCALIA: string;
    FECHARECEPCION: string;
    CODORIGENCASO: string;
    CODORIGENCASO1: string;
    FECHACAMBIOESTADO: string;
    FORMAINICIO: string;
    VIARECEP: string;
    FECHAASIGNACION: string;
    REGION: string;
    IDF_USUARIO: string;
    RUTFISCAL: string;
    COD_FISCALIA: string;
    EST_CASO: string;
    COD_FORMAINICIO: string;
    FECHASISTEMA: string;
}