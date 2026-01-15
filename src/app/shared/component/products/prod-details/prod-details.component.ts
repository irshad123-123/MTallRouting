import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iprod } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnachBarService } from 'src/app/shared/services/snach-bar.service';

@Component({
  selector: 'app-prod-details',
  templateUrl: './prod-details.component.html',
  styleUrls: ['./prod-details.component.scss']
})
export class ProdDetailsComponent implements OnInit {
  prodObj ! : Iprod
  constructor(private _routes : ActivatedRoute,
              private _prodService : ProductsService,
              private _dialog : MatDialog,
              private _snackBar : SnachBarService,
              private _router : Router
  ) { }

  ngOnInit(): void {
   this.getValue()
  }

  getValue(){
     this._routes.paramMap
      .subscribe(param =>{
        let id = param.get('id')!
        if(id){
          this._prodService.getSingle(id)
            .subscribe({
              next : res =>{
                this.prodObj = res
                // console.log(res);
                
              },
               error : err =>{
                console.log(err);
                
               }
            })
        }
      })
  }

  onRemove(){
    let config = new MatDialogConfig()
    config.data = `Are you sure, want to remove product with id ${this.prodObj.id}`
    let dialogRef = this._dialog.open(GetConfirmComponent,config)
    dialogRef.afterClosed()
      .subscribe({
        next : res =>{
          if(res){
            this._prodService.removeProd(this.prodObj.id)
              .subscribe({
                next :res =>{
                  this._snackBar.snackBar('The product is removed successfully !!!')
                  this._prodService.getNext(this.prodObj.id)
                    .subscribe({
                      next : res =>{
                        this._router.navigate(['products',res.id])
                      }
                    })
                }
              })
          }
        }
      })
  }

}
