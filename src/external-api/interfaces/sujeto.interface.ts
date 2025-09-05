export interface SujetoResponse {
    ok:   boolean;
    data: Sujeto[];
}

export interface Sujeto {
    TIP_SUJETO:         string;
    TIPOSUJETO:         string;
    POLICIATESTIGO:     null;
    NOMBRESAPELLIDOS:   string;
    ALIASDESC:          null;
    ANTECEDENTES:       string;
    IDNUMDOC:           string;
    CONFIRMADO:         string;
    SITLIBERTAD:        null;
    PAIS:               string;
    SEXO:               string;
    FECHANACIMIENTO:    string;
    EDAD:               string;
    FUNCIONARIOPUBLICO: null;
    DIRECCION:          string;
    TELEFONO:           null;
    CONDICION:          null;
    IDSUJETO:           string;
    IDPERSONA:          string;
    OTROSCASOS:         string;
    FLGNN:              string;
}
