import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { Iusers } from '../../models/users';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  userArr : Array<Iusers> = []
  constructor(private _userService : UsersService,
            private _router : Router
  ) { }

  ngOnInit(): void {
   this.getAllUsers()
   this._router.navigate(['users',this.userArr[0].userid])
  }
  getAllUsers(){
     this._userService.getAll()
      .subscribe({
        next : res =>{
          this.userArr = res
        },
        error : err =>{
          console.log(err) 
        }
      })
  }

}
