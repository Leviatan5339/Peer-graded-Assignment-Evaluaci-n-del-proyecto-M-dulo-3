import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular'
import { ExplorarComponent } from './explorar.component'

const routes: Routes = [{ path: '', component: ExplorarComponent }]

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule.forChild(routes)],
  declarations: [ExplorarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ExplorarModule {}