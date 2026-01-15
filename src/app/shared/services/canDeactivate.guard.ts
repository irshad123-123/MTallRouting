import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from "@angular/router";
import { IcanDeactivate } from "../models/canDeactive";
import { Observable } from "rxjs";



@Injectable({
    providedIn: 'root'
})
export class CanDeactivateGuard implements CanDeactivate<IcanDeactivate> {
    canDeactivate(component: IcanDeactivate, currentRoute: ActivatedRouteSnapshot, currentState: RouterStateSnapshot, nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
       return component.canDeactive();
    }

}