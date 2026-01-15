import { Observable } from "rxjs";

export interface IcanDeactivate{
    canDeactive : ()=>boolean | Observable<boolean> | Promise<boolean>
}