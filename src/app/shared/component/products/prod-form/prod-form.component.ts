import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from 'src/app/shared/services/products.service';
import { SnachBarService } from 'src/app/shared/services/snach-bar.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-prod-form',
  templateUrl: './prod-form.component.html',
  styleUrls: ['./prod-form.component.scss']
})
export class ProdFormComponent implements OnInit {
  isEditMode : boolean = false
  @ViewChild('formRef') formRef ! : NgForm
  constructor(private _uuid : UuidService,
            private _prodSerivce : ProductsService,
            private _snackBar : SnachBarService,
            private _router : Router,
            private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this._routes.paramMap
      .subscribe(param=>{
        let id = param.get('id')!
        this.editId = id
        if(id){
          this.isEditMode = true
          this._prodSerivce.getSingle(id)
            .subscribe({
              next : res =>{
                setTimeout(()=>{
                  this.formRef.form.patchValue(res)
                },0)
              }
            })
        }
      })
  }

  onAdd(){
    let obj = {
      ...this.formRef.value,
      id : this._uuid.Uuid()
    }
    console.log(obj);
    
    this._prodSerivce.addProd(obj)
      .subscribe({
        next : res =>{
          this._snackBar.snackBar('The new product is added successfully !!!')
          this._router.navigate(['products',obj.id])
        }
      })
  }
  editId ! : string
  onUpdate(){
    let obj ={
      ...this.formRef.value,
      id : this.editId
    }
    this._prodSerivce.updateProd(obj)
      .subscribe({
        next : res =>{
          this._snackBar.snackBar('The product is updated successfully !!!')
          this._router.navigate(['products', this.editId])
        }
      })
  }

}
