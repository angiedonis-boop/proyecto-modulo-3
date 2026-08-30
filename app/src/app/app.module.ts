import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { TabsPage } from './pages/tabs/tabs.page';
import { PrincipalPage } from './pages/principal/principal.page';
import { FavoritosPage } from './pages/favoritos/favoritos.page';
import { ConfiguracionPage } from './pages/configuracion/configuracion.page';
import { EditarUsuarioPage } from './pages/editar-usuario/editar-usuario.page';

import { appReducer } from './store/app.reducer';

@NgModule({
  declarations: [
    AppComponent,
    TabsPage,
    PrincipalPage,
    FavoritosPage,
    ConfiguracionPage,
    EditarUsuarioPage
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    IonicModule.forRoot(),
    StoreModule.forRoot({ app: appReducer }),
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
