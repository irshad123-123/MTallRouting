import { Component, OnInit } from '@angular/core';
import { Ifair } from '../../models/fairs';
import { FairsService } from '../../services/fairs.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-fairs',
  templateUrl: './fairs.component.html',
  styleUrls: ['./fairs.component.scss']
})
export class FairsComponent implements OnInit {
  fairArr : Array<Ifair> = []
  constructor(private _fairsService : FairsService,
              private _router : Router
  ) { }

  ngOnInit(): void {
    this.getAllFairs()
    this._router.navigate(['/fairs',this.fairArr[0].fairId])
  }
  
  getAllFairs(){
    this._fairsService.getAll()
      .subscribe({
        next : res =>{
          this.fairArr = res
        },
        error : err =>{
          console.log(err)
          
        }
      })
  }

}
