export interface ParteResponse {
    ok:   boolean;
    data: Parte[];
}

export interface Parte {
    ORIGENCASO:        string;
    NROPARTE:          string;
    FECHAPARTE:        string;
    HORAPARTE:         string;
    CODREGION:         string;
    PREFECTURA:        string;
    COMISARIA:         string;
    DESTACAMENTO:      string;
    NOMBRESAPELLIDOS:  string;
    GRADOPOLICIAL:     string;
    CARGOPOLICIAL:     string;
    NOMBRESAPELLIDOS2: string;
    GRADOPOLICIAL2:    null;
    CARGOPOLICIAL2:    null;
}