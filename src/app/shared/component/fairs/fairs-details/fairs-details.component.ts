import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ifair } from 'src/app/shared/models/fairs';
import { FairsService } from 'src/app/shared/services/fairs.service';

@Component({
  selector: 'app-fairs-details',
  templateUrl: './fairs-details.component.html',
  styleUrls: ['./fairs-details.component.scss']
})
export class FairsDetailsComponent implements OnInit {
  fairObj ! : Ifair
  constructor(private _routes : ActivatedRoute,
              private _fairServices : FairsService
  ) { }

  ngOnInit(): void {
    this._routes.paramMap
      .subscribe(param =>{
        let id = param.get('id')!
        if(id){
          this._fairServices.getSingle(id)
            .subscribe({
              next : res =>{
                this.fairObj = res
              },
              error : err =>{
                console.log(err)
                
              }
            })
        }
      })
  }

}
