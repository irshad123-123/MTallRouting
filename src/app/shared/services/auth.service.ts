import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  Base_url : string = `https://auth-git-main-iamrkjs-projects.vercel.app/api/auth`
  constructor(private _http : HttpClient) { }
  isLogin$ : Subject<boolean> = new Subject()
  login(obj : string):Observable<any>{
    return this._http.post(`${this.Base_url}/login`, obj)
  }

   signUp(obj : string):Observable<any>{
    return this._http.post(`${this.Base_url}/register`, obj)
  }

  setToken(token : string){
    localStorage.setItem('token',token)
  }

  setUserRole(userRole : string){
    localStorage.setItem('userRole',userRole)
  }
}
