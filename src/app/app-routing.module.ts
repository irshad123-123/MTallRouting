import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AppModule } from "./app.module";
import { HomeComponent } from "./shared/component/home/home.component";
import { ProductsComponent } from "./shared/component/products/products.component";
import { UsersComponent } from "./shared/component/users/users.component";
import { FairsComponent } from "./shared/component/fairs/fairs.component";
import { PageNotFoundComponent } from "./shared/component/page-not-found/page-not-found.component";
import { FairsDetailsComponent } from "./shared/component/fairs/fairs-details/fairs-details.component";
import { UserFormComponent } from "./shared/component/users/user-form/user-form.component";
import { UserDetailsComponent } from "./shared/component/users/user-details/user-details.component";
import { ProdFormComponent } from "./shared/component/products/prod-form/prod-form.component";
import { ProdDetailsComponent } from "./shared/component/products/prod-details/prod-details.component";
import { AuthComponent } from "./shared/component/auth/auth.component";
import { AuthGuard } from "./shared/services/auth.guard";
import { UserRoleGuard } from "./shared/services/userRole.guard";
import { CanDeactivateGuard } from "./shared/services/canDeactivate.guard";
const appRoute : Routes = [
    {
        path : '',
        component : AuthComponent
    },
    {
        path : 'home',
        component : HomeComponent
    },
    {
        path : 'products',
        component : ProductsComponent,
        children : [
            {
                path : 'addProd',
                component : ProdFormComponent
            },
            {
                path : ':id',
                component : ProdDetailsComponent
            },
            {
                path : 'edit/:id',
                component : ProdFormComponent
            }
        ]
    },
    {
        path : 'users',
        component : UsersComponent,
        canActivate : [AuthGuard,UserRoleGuard],
        data : {
            userRole : ['admin','superAdmin']
        },
        children : [
            {
                path : 'addUser',
                component : UserFormComponent
            },
            {
                path : ':id',
                component : UserDetailsComponent
            },
            {
                path : 'edit/:id',
                component : UserFormComponent,
                canDeactivate : [CanDeactivateGuard]
            }
        ]
    },
    {
        path : 'fairs',
        component : FairsComponent,
        canActivate : [AuthGuard, UserRoleGuard],
        data : {
            userRole : ['superAdmin']
        },
        children : [
            {
                path : ':id',
                component : FairsDetailsComponent
            }
        ]
    },
    {
        path : 'page-not-found',
        component : PageNotFoundComponent
    },
    {
        path :'**',
        redirectTo : 'page-not-found'
    }
]
@NgModule({
    imports : [RouterModule.forRoot(appRoute)],
    exports : []
})
export class AppRoutingModule{}