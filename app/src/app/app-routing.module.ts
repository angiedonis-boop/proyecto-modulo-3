import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TabsPage } from './pages/tabs/tabs.page';
import { PrincipalPage } from './pages/principal/principal.page';
import { FavoritosPage } from './pages/favoritos/favoritos.page';
import { ConfiguracionPage } from './pages/configuracion/configuracion.page';
import { EditarUsuarioPage } from './pages/editar-usuario/editar-usuario.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: '',
        redirectTo: '/tabs/principal',
        pathMatch: 'full'
      },
      {
        path: 'tabs/principal',
        component: PrincipalPage
      },
      {
        path: 'tabs/favoritos',
        component: FavoritosPage
      },
      {
        path: 'tabs/configuracion',
        component: ConfiguracionPage
      }
    ]
  },
  {
    path: 'editar-usuario',
    component: EditarUsuarioPage
  },
  {
    path: '**',
    redirectTo: '/tabs/principal',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
