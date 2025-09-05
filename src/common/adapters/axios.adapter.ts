import { Injectable } from "@nestjs/common";
import { HttpAdapter } from "../interfaces/http-adapter.interface";
import axios, { AxiosInstance } from "axios";





@Injectable()

export class AxiosAdapter implements HttpAdapter {
    
    private axios: AxiosInstance = axios

    async get<T>(url: string): Promise<T> {
        try {
            const { data } = await this.axios.get<T>(url)
            return data
        } catch (error) {
            throw new Error('Error al ejectuar get axios')
        }
    }

    async post<T>(url: string, body: any): Promise<T> {
        try {
            const { data } = await this.axios.post<T>(url, body)
            return data
        } catch (error) {
            throw new Error('Error al ejecutar post axios')
        }
    }


    async customGet<T>(url: string, body: any): Promise<T> {
        const { data } = await this.axios.request<T>({
            method: 'GET',
            url,
            data: body,
            headers: {
                'Content-Type': 'application/json'
            }
        })
        return data
    }

    async getParams<T>(url:string,params:any):Promise<T>{
        try {

            const {data} = await this.axios.get<T>(url,{
                params:params
            })

            return data
            
        } catch (error) {
            throw new Error('Error al ejecutar get axios')
        }
    }



}