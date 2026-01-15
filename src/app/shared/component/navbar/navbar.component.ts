import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isOpen : boolean = false
  constructor(private _router : Router,
              private _authService : AuthService
  ) { }
  userRole ! : string
  ngOnInit(): void {
    this.userRole = localStorage.getItem('userRole')!
  }
  onToggle(){
    this.isOpen = ! this.isOpen
  }

  onLogout(){
    this._router.navigate([''])
    localStorage.clear()
    this._authService.isLogin$.next(false)
  }

}
