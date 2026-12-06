import { Injectable } from '@angular/core'
import { Http } from '@nativescript/core'
import { Destino } from '../destinos/destinos.service'
import { ConfiguracionService } from './configuracion.service'

// Este servicio es el unico que hace la solicitud HTTP; los componentes solo lo llaman.
@Injectable({ providedIn: 'root' })
export class ApiDestinosService {
  constructor(private config: ConfiguracionService) {}

  async buscar(texto: string): Promise<Destino[]> {
    const base = this.config.apiUrl.replace(/\/+$/, '')
    const url = base + '/api/destinos?q=' + encodeURIComponent((texto || '').trim())
    const respuesta = await Http.request({
      url,
      method: 'GET',
      headers: { Accept: 'application/json', 'ngrok-skip-browser-warning': 'true' },
    })
    if (respuesta.statusCode < 200 || respuesta.statusCode >= 300) {
      throw new Error('HTTP ' + respuesta.statusCode)
    }
    return respuesta.content.toJSON() as Destino[]
  }
}