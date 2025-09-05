import { Injectable, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import { ExternalApiService } from 'src/external-api/external-api.service';

@Injectable()
export class ProxyService {

    constructor(
        private readonly externalApiService:ExternalApiService
    ){}


    async getCaso(ruc:string){

        
        const data = await this.externalApiService.getCaso(ruc.trim())

        console.log(data)

        return data
    }

    async getParte(ruc:string){

        const data = await this.externalApiService.getParte(ruc.trim())

        console.log(data)

        return data
    }

    async getDelito(ruc:string){
        
        const data = await this.externalApiService.getDelito(ruc.trim())

        console.log(data)

        return data
    }

    async getSujeto(ruc:string){
        
        const data = await this.externalApiService.getSujeto(ruc.trim())

        return data
    }

    async getRelacion(ruc:string){

        const data = await this.externalApiService.getRelacion(ruc.trim())

        return data
    }


    async getHecho(ruc:string){

        const data = await this.externalApiService.getHecho(ruc.trim())

        return data
    }

    async getAsignacion(ruc:string){

        const data = await this.externalApiService.getAsignacion(ruc.trim())

        if(!data){
            throw new NotFoundException(`Ruc:${ruc} no encontrado`)
        }

        return data
    }

    async getActividad(ruc:string){
        const data = await this.externalApiService.getActividad(ruc.trim())

        return data
    }

    async getEspecie(ruc:string){
        const data = await this.externalApiService.getEspecie(ruc.trim())

        return data
    }


    async getMovimientoEspecie(ruc:string,idEspecie:string){
        
        const data = await this.externalApiService.getMovimientoEspecie(ruc.trim(),idEspecie.trim())

        return data
    }


    async getToken(){

        const {data} = await axios.get('http://172.18.30.13/api_bw/post_token/?usuario=usr_bwprodapi_14&clave=YkNFO5yGM1k=')

        return data[0];
    }

}
