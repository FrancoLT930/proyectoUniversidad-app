import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcademicoHome } from './gestion-academica/academico-home/academico-home';
import { BibliotecaHome } from './biblioteca/biblioteca-home/biblioteca-home';
import { BienestarHome} from './bienestar/bienestar-home/bienestar-home';


const routes: Routes = [
  { path: 'academico', component: AcademicoHome},
  { path: 'biblioteca', component: BibliotecaHome},
  { path: 'bienestar', component: BienestarHome},
  { path: '', redirectTo: 'academico', pathMatch: 'full' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
