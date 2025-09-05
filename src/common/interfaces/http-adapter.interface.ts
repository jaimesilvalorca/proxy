export interface HttpAdapter {

    get<T>(url:string): Promise<T>
    post<T>(url:string,body:any):Promise<T>
    customGet<T>(url:string,body:any):Promise<T>
    getParams<T>(url:string,params:any):Promise<T>


}