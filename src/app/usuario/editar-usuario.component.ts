import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { ToastService } from '../buscar/toast.service'
import { ConfiguracionService } from '../servicios/configuracion.service'

@Component({
  selector: 'EditarUsuario',
  templateUrl: './editar-usuario.component.html',
  standalone: false,
})
export class EditarUsuarioComponent {
  nombre: string

  constructor(private config: ConfiguracionService, private router: RouterExtensions, private toast: ToastService) {
    this.nombre = this.config.nombreUsuario
  }

  guardar(valor: string): void {
    if (!valor || !valor.trim()) {
      this.toast.mostrar('Escribe un nombre de usuario')
      return
    }
    this.config.nombreUsuario = valor
    this.toast.mostrar('Usuario guardado: ' + this.config.nombreUsuario)
    this.router.back()
  }
}