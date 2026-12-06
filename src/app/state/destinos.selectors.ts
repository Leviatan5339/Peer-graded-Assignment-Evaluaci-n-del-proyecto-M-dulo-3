import { createFeatureSelector, createSelector } from '@ngrx/store'
import { EstadoDestinos } from './destinos.reducer'

export const selectDestinos = createFeatureSelector<EstadoDestinos>('destinos')
export const selectFavoritos = createSelector(selectDestinos, (estado) => estado.favoritos)
export const selectLeerAhora = createSelector(selectDestinos, (estado) => estado.leerAhora)