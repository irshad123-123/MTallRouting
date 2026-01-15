import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iusers } from 'src/app/shared/models/users';
import { UsersService } from 'src/app/shared/services/users.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnachBarService } from 'src/app/shared/services/snach-bar.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
  userObj ! : Iusers
  constructor(private _routes : ActivatedRoute,
              private _router : Router,
              private _userService : UsersService,
              private _dailog : MatDialog,
              private _snackBar : SnachBarService
  ) { }

  ngOnInit(): void {
    this._routes.paramMap
      .subscribe(param=>{
        let id = param.get('id')!
        if(id){
          this._userService.fetchUsers(id)
            .subscribe({
              next : res =>{
                this.userObj = res
              },
              error : err =>{
                console.log(err)
              }
            })
        }

      })
  }

  onRemove(id : string){
    let config  = new MatDialogConfig()
    config.disableClose = true;
    config.data = `Are you sure, you want to remove this user with id ${id}`
   let dialogRef =  this._dailog.open(GetConfirmComponent,config)
   dialogRef.afterClosed()
    .subscribe({
      next : res =>{
        if(res){
          this._userService.removeUsers(id)
            .subscribe({
              next : res =>{
                this._snackBar.snackBar('The user is removed successfull!!!')
                this._userService.fingNext(id)
                  .subscribe({
                    next : res =>{
                      this._router.navigate(['users',res?.userid])
                    }
                  })
              },
              error : err =>{
                console.log(err);
              }
            })
        }
      },
      error : err =>{

      }
    })
  }

}
