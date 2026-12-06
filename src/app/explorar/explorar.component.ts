import { Component, OnDestroy } from '@angular/core'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Subscription } from 'rxjs'
import { Destino } from '../destinos/destinos.service'
import { ToastService } from '../buscar/toast.service'
import { ApiDestinosService } from '../servicios/api-destinos.service'
import { agregarFavorito, quitarFavorito } from '../state/destinos.actions'
import { selectFavoritos } from '../state/destinos.selectors'

@Component({
  selector: 'Explorar',
  templateUrl: './explorar.component.html',
  standalone: false,
})
export class ExplorarComponent implements OnDestroy {
  texto = ''
  mensaje = 'Escribe algo y pulsa Buscar (deja vacio para ver todo).'
  resultados: Destino[] = []
  private favoritosIds: number[] = []
  private suscripcion: Subscription

  constructor(private api: ApiDestinosService, private store: Store, private toast: ToastService) {
    this.suscripcion = this.store.select(selectFavoritos).subscribe((favoritos) => {
      this.favoritosIds = favoritos.map((d) => d.id)
    })
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe()
  }

  async buscar(): Promise<void> {
    this.mensaje = 'Buscando...'
    try {
      this.resultados = await this.api.buscar(this.texto)
      this.mensaje = this.resultados.length + ' resultado(s) para "' + (this.texto || '') + '"'
    } catch (e) {
      this.resultados = []
      this.mensaje = 'No se pudo conectar con la API. Revisa la URL de ngrok en Settings.'
      this.toast.mostrar('Error al conectar con la API')
    }
  }

  esFavorito(item: Destino): boolean {
    return this.favoritosIds.indexOf(item.id) >= 0
  }

  estrella(item: Destino): string {
    return this.esFavorito(item) ? '★' : '☆'
  }

  alternarFavorito(item: Destino): void {
    if (this.esFavorito(item)) {
      this.store.dispatch(quitarFavorito({ id: item.id }))
      this.toast.mostrar(item.nombre + ' quitado de favoritos')
    } else {
      this.store.dispatch(agregarFavorito({ destino: item }))
      this.toast.mostrar(item.nombre + ' agregado a favoritos')
    }
    this.resultados = [...this.resultados]
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}