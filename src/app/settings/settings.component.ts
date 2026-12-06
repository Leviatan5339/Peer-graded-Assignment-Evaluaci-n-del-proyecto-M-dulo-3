import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { ToastService } from '../buscar/toast.service'
import { ConfiguracionService } from '../servicios/configuracion.service'

@Component({
  selector: 'Settings',
  templateUrl: './settings.component.html',
  standalone: false,
})
export class SettingsComponent {
  // Se lee de ApplicationSettings (persistente)
  usuario: string
  apiUrl: string

  constructor(private config: ConfiguracionService, private router: RouterExtensions, private toast: ToastService) {
    this.usuario = this.config.nombreUsuario
    this.apiUrl = this.config.apiUrl
  }

  editarUsuario(): void {
    this.router.navigate(['/usuario'])
  }

  guardarUrl(valor: string): void {
    this.config.apiUrl = valor
    this.apiUrl = this.config.apiUrl
    this.toast.mostrar('URL de la API guardada')
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}