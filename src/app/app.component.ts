import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from './shared/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'MTallRouting';
  isLogged : boolean = false
  private _authService = inject(AuthService)
  ngOnInit(): void {
    this._authService.isLogin$
      .subscribe({
        next : res =>{
          this.isLogged = res
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }
}
