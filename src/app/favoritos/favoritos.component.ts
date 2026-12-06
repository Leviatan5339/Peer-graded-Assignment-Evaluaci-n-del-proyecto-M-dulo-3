import { Component } from '@angular/core'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { Destino } from '../destinos/destinos.service'
import { ToastService } from '../buscar/toast.service'
import { leerAhora, quitarFavorito } from '../state/destinos.actions'
import { selectFavoritos } from '../state/destinos.selectors'

@Component({
  selector: 'Favoritos',
  templateUrl: './favoritos.component.html',
  standalone: false,
})
export class FavoritosComponent {
  favoritos$: Observable<Destino[]>

  constructor(private store: Store, private toast: ToastService) {
    this.favoritos$ = this.store.select(selectFavoritos)
  }

  // Despacha la action "Leer ahora" al store de Redux
  leer(destino: Destino): void {
    this.store.dispatch(leerAhora({ destino }))
    this.toast.mostrar('Leer ahora: ' + destino.nombre)
  }

  quitar(destino: Destino): void {
    this.store.dispatch(quitarFavorito({ id: destino.id }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}