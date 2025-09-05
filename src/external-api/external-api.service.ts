import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';
import { API_CONTEXT, buildRequestPayload, buildRequestPayloadMovimiento } from 'src/common/constants/data-api.constants';
import { AxiosError } from 'axios';
import { ActividadResponse, AsignacionResponse, CasoResponse, DelitoResponse, EspecieResponse, HechoResponse, MovimientoEspecieResponse, ParteResponse, RelacionResponse, SujetoResponse } from './interfaces';



@Injectable()
export class ExternalApiService {

    private readonly baseUrl: string

    constructor(
        private readonly http: AxiosAdapter,
        private readonly configService: ConfigService
    ) {
        this.baseUrl = this.configService.get('API_URL') || 'http://fnlb-ph-01.minpublico.cl:8070/APIS/ws_getDatos/apiSAF'
    }


    async getCaso(ruc: string) {

        const payload = buildRequestPayload(ruc, API_CONTEXT.CASO)

        console.log(payload)

        try {
            const response = await this.http.customGet<CasoResponse>(this.baseUrl, payload)
            return response.data[0]
        } catch (error) {
            this.handleApiError(error,API_CONTEXT.CASO,ruc)
        }
    }

    async getParte(ruc: string) {
        try {

            const payload = buildRequestPayload(ruc, API_CONTEXT.PARTE)

            const response = await this.http.customGet<ParteResponse>(this.baseUrl, payload)

            return response.data[0]

        } catch (error) {
            this.handleApiError(error,API_CONTEXT.PARTE,ruc)
        }
    }

    async getDelito(ruc: string) {

        try {

            const payload = buildRequestPayload(ruc, API_CONTEXT.DELITO)

            console.log(payload)

            const response = await this.http.customGet<DelitoResponse>(this.baseUrl, payload)

            return response.data

        } catch (error) {
            this.handleApiError(error,API_CONTEXT.DELITO,ruc)
        }
    }

    async getSujeto(ruc: string) {
        try {

            const payload = buildRequestPayload(ruc, API_CONTEXT.SUJETO)

            const response = await this.http.customGet<SujetoResponse>(this.baseUrl, payload)

            return response.data

        } catch (error) {

            this.handleApiError(error,API_CONTEXT.SUJETO,ruc)
        }
    }

    async getRelacion(ruc: string) {
        try {
            const payload = buildRequestPayload(ruc, API_CONTEXT.RELACION)

            const response = await this.http.customGet<RelacionResponse>(this.baseUrl, payload)

            return response.data

        } catch (error) {

            this.handleApiError(error,API_CONTEXT.RELACION,ruc)
        }
    }


    async getHecho(ruc: string) {

        try {

            const payload = buildRequestPayload(ruc, API_CONTEXT.HECHO)

            const response = await this.http.customGet<HechoResponse>(this.baseUrl, payload)

            return response.data[0]

        } catch (error) {

            this.handleApiError(error,API_CONTEXT.HECHO,ruc)

        }
    }

    async getAsignacion(ruc:string){
        try {

            const payload = buildRequestPayload(ruc,API_CONTEXT.ASIGNACION)

            const response = await this.http.customGet<AsignacionResponse>(this.baseUrl,payload)

            return response.data
            
        } catch (error) {
            this.handleApiError(error,API_CONTEXT.ASIGNACION,ruc)
        }
    }

    async getActividad(ruc:string){
        try {
            
            const payload = buildRequestPayload(ruc,API_CONTEXT.ACTIVIDAD)

            const response = await this.http.customGet<ActividadResponse>(this.baseUrl,payload)

            return response.data


        } catch (error) {

            this.handleApiError(error,API_CONTEXT.ACTIVIDAD,ruc)
        }
    }

    async getEspecie(ruc:string){
        try {

            const payload = buildRequestPayload(ruc,API_CONTEXT.ESPECIE)

            const response = await this.http.customGet<EspecieResponse>(this.baseUrl,payload)

            if (!response || !response.data || response.status === 'error') {
                throw new NotFoundException(`No se encontró información para el RUC: ${ruc}`);
              }

            return response.data
            
        } catch (error) {

            this.handleApiError(error,API_CONTEXT.ESPECIE,ruc)
          }
    }


    async getMovimientoEspecie(ruc:string,idEspecie:string){
        try {

            const payload = buildRequestPayloadMovimiento(ruc,API_CONTEXT.MOVIMIENTO_ESPECIE,idEspecie)

            const response = await this.http.customGet<MovimientoEspecieResponse>(this.baseUrl,payload);

            if (!response || !response.data || response.status === 'error') {
                throw new NotFoundException(`No se encontró información para el RUC: ${ruc}`);
            }

            return response.data
            
        } catch (error) {
            
            this.handleApiError(error,API_CONTEXT.ESPECIE,ruc)
        }
    }


    // async getPartePersona({FECHA:string,NUMDOCID:string}){
        
    //     try {

    //         const response = await this.http.getParams(FECHA,NUMDOCID);
            
    //     } catch (error) {
            
    //     }

    // }







    private handleApiError(error: unknown, context: string, ruc: string): never {
        if ((error as AxiosError).isAxiosError) {
          const axiosError = error as AxiosError;
    
          if (axiosError.response?.status === 401) {
            throw new NotFoundException(`RUC ${ruc} no encontrado (${context})`);
          }
    
          throw new InternalServerErrorException(`Error en API externa (${context}): ${axiosError.message}`);
        }
    
        throw new InternalServerErrorException(`Error inesperado en ${context}: ${(error as Error).message}`);
      }






}
