import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, RouterOutlet } from '@angular/router';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { HomeComponent } from './shared/component/home/home.component';
import { ProductsComponent } from './shared/component/products/products.component';
import { UsersComponent } from './shared/component/users/users.component';
import { FairsComponent } from './shared/component/fairs/fairs.component';
import { AuthComponent } from './shared/component/auth/auth.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { PageNotFoundComponent } from './shared/component/page-not-found/page-not-found.component';
import { AppRoutingModule } from './app-routing.module';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { FairsDetailsComponent } from './shared/component/fairs/fairs-details/fairs-details.component';
import { UserCardComponent } from './shared/component/users/user-card/user-card.component';
import { UserDetailsComponent } from './shared/component/users/user-details/user-details.component';
import { UserFormComponent } from './shared/component/users/user-form/user-form.component';
import { FormsModule } from '@angular/forms';
import { ProdCardComponent } from './shared/component/products/prod-card/prod-card.component';
import { ProdDetailsComponent } from './shared/component/products/prod-details/prod-details.component';
import { ProdFormComponent } from './shared/component/products/prod-form/prod-form.component';
import {HttpClientModule} from '@angular/common/http'
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@NgModule({
  declarations: [
    AppComponent,
    GetConfirmComponent,
    HomeComponent,
    ProductsComponent,
    UsersComponent,
    FairsComponent,
    AuthComponent,
    NavbarComponent,
    PageNotFoundComponent,
    FairsDetailsComponent,
    UserCardComponent,
    UserDetailsComponent,
    UserFormComponent,
    ProdCardComponent,
    ProdDetailsComponent,
    ProdFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    RouterModule,
    RouterOutlet,
    AppRoutingModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule,
    HttpClientModule,
    MatProgressSpinnerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
