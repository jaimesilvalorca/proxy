export const API_CONTEXT = {

    CASO:'api/caso',
    PARTE:'api/parte',
    DELITO:'api/delito',
    SUJETO:'api/sujeto',
    RELACION:'api/relacion',
    HECHO:'api/hecho',
    ASIGNACION:'api/asignacion',
    ACTIVIDAD:'api/actividad',
    ESPECIE:'api/especie',
    MOVIMIENTO_ESPECIE: 'api/detmovimiento'

} 


export const DEFAULT_REGION = "FRCENTRONORTE"

export const buildRequestPayload = (ruc:string,contexto:string,usrLDAP='') => ({

    ruc:ruc,
    contexto:contexto,
    usrRegion:DEFAULT_REGION,
    usrLDAP
})

export const buildRequestPayloadMovimiento = (ruc:string,contexto:string,idEspecie:string,usrLDAP='') =>({
    ruc:ruc,
    contexto:contexto,
    usrRegion:DEFAULT_REGION,
    usrLDAP,
    crrEspecie:idEspecie
})