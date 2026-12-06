import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'
import { EditarUsuarioComponent } from './editar-usuario.component'

const routes: Routes = [{ path: '', component: EditarUsuarioComponent }]

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [EditarUsuarioComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class UsuarioModule {}