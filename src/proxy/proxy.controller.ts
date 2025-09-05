import { Controller, Get, Param } from '@nestjs/common';
import { ProxyService } from './proxy.service';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('Proxy_API')
@Controller('proxy')
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  @Get('caso/:ruc')
  @ApiOperation({ summary: 'Obtener información del caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getCaso(@Param('ruc') ruc: string) {
    return this.proxyService.getCaso(ruc);
  }

  @Get('parte/:ruc')
  @ApiOperation({ summary: 'Obtener parte policial' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getParte(@Param('ruc') ruc: string) {
    return this.proxyService.getParte(ruc);
  }

  @Get('delitos/:ruc')
  @ApiOperation({ summary: 'Obtener delitos asociados al caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getDelito(@Param('ruc') ruc: string) {
    return this.proxyService.getDelito(ruc);
  }

  @Get('sujetos/:ruc')
  @ApiOperation({ summary: 'Obtener sujetos del caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getSujeto(@Param('ruc') ruc: string) {
    return this.proxyService.getSujeto(ruc);
  }

  @Get('relaciones/:ruc')
  @ApiOperation({ summary: 'Obtener relaciones entre sujetos del caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getRelacion(@Param('ruc') ruc: string) {
    return this.proxyService.getRelacion(ruc);
  }

  @Get('hecho/:ruc')
  @ApiOperation({ summary: 'Obtener hechos del caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getHecho(@Param('ruc') ruc: string) {
    return this.proxyService.getHecho(ruc);
  }

  @Get('asignaciones/:ruc')
  @ApiOperation({ summary: 'Obtener información de asignación del caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getAsignacion(@Param('ruc') ruc: string) {
    return this.proxyService.getAsignacion(ruc);
  }

  @Get('actividades/:ruc')
  @ApiOperation({ summary: 'Obtener actividades asociadas al caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getActividad(@Param('ruc') ruc: string) {
    return this.proxyService.getActividad(ruc);
  }

  @Get('especies/:ruc')
  @ApiOperation({ summary: 'Obtener especies asociadas al caso' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  getEspecie(@Param('ruc') ruc: string) {
    return this.proxyService.getEspecie(ruc);
  }


  @Get('movimiento_especies/:ruc/:idEspecie')
  @ApiOperation({ summary: 'Obtener Movimientos de una especie' })
  @ApiParam({ name: 'ruc', description: 'RUC del caso' })
  @ApiParam({ name: 'idEspecie', description: 'ID de la especie' })
  getMovimientoEspecies(
    @Param('ruc') ruc: string,
    @Param('idEspecie') idEspecie:string
  ) {
    return this.proxyService.getMovimientoEspecie(ruc,idEspecie);
  }

  @Get('get-token')
  getToken(){
    return this.proxyService.getToken();
  }



}
