import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { SnachBarService } from 'src/app/shared/services/snach-bar.service';
import { UsersService } from 'src/app/shared/services/users.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  isEditMode : boolean = false
  @ViewChild('formRef')formRef ! : NgForm
  constructor(private _uuid : UuidService,
              private _snackBar : SnachBarService,
              private _userSerivce : UsersService,
              private _router : Router,
              private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.patchData()
  }
  patchData(){
    this._routes.paramMap
      .subscribe(param =>{
        let id = param.get('id')!
        if(id){
          this.isEditMode = true
          this._userSerivce.fetchUsers(id)
            .subscribe({
              next : res =>{
                this.eidtId = res.userid
                setTimeout(()=>{
                  this.formRef.form.patchValue(res)
                },0)
              },
               error : err =>{
                console.log(err)
                
               }
            })
        }
      })
  }

  onAdd(){
    if(this.formRef.valid){
      let obj = {
      ...this.formRef.value,
      userid : this._uuid.Uuid()
    }
    this._userSerivce.addUsers(obj)
      .subscribe({
        next : res =>{
          this._snackBar.snackBar('The new user is added successfully!!!')
          this._router.navigate(['users',obj.userid])
        }
      })
    }
  }
  eidtId ! : string
  onUpdate(){
    let obj= {
      ...this.formRef.value,
      userid : this.eidtId
    }
    this._userSerivce.updateUsers(obj)
      .subscribe({
        next : res =>{
          this.isEditMode= true
          this._snackBar.snackBar('The user is updated successfully !!!')
          this._router.navigate(['users',this.eidtId])
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  canDeactive(){
    if(this.formRef.dirty && this.isEditMode){
      let getConfirm = confirm('Are you sure, want to discard the changes ?')
      return getConfirm
    }
    return true
  }
}
