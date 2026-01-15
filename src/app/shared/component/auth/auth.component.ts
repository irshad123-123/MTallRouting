import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { SnachBarService } from '../../services/snach-bar.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  isAlreadyAccount : boolean = false;
  loader : boolean = false
  @ViewChild('login')login ! : NgForm
  @ViewChild('signUp')signUp ! : NgForm
  constructor(private _authService : AuthService,
              private _snackBar : SnachBarService,
              private _router : Router
  ) { }

  ngOnInit(): void {
  }

  onLogin(){
    if(this.login.valid){
      let obj = this.login.value
      this.loader = true
    this._authService.login(obj)
      .subscribe({
        next : res =>{
          this._snackBar.snackBar(res.message)
          this._router.navigate(['home'])
          this._authService.setToken(res.token)
          this._authService.setUserRole(res.userRole)
          this._authService.isLogin$.next(true)
          this.loader = false
        },
        error : err =>{
          this._snackBar.snackBar(err.error.message)
          this.loader = false
        }
      })
    }
  }
  onSignUp(){
    if(this.signUp.valid){
      let obj = this.signUp.value
      this.loader = true
    this._authService.signUp(obj)
      .subscribe({
        next : res =>{
          this._snackBar.snackBar(res.message)
          this._router.navigate(['home'])
          this._authService.setToken(res.token)
          this._authService.setUserRole(res.userRole)
          this.loader = false
        },
        error : err =>{
          this._snackBar.snackBar(err.error.message)
          this.loader = false
        }
      })
    }
  }

}
