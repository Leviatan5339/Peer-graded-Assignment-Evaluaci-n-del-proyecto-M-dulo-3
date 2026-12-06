import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { CONFIG } from '../config'

// Almacenamiento local persistente con ApplicationSettings
@Injectable({ providedIn: 'root' })
export class ConfiguracionService {
  get nombreUsuario(): string {
    return ApplicationSettings.getString('nombreUsuario', 'Invitado')
  }

  set nombreUsuario(valor: string) {
    ApplicationSettings.setString('nombreUsuario', (valor || '').trim())
  }

  get apiUrl(): string {
    return ApplicationSettings.getString('apiUrl', CONFIG.apiUrl)
  }

  set apiUrl(valor: string) {
    ApplicationSettings.setString('apiUrl', (valor || '').trim())
  }
}