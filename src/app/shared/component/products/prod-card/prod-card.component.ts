import { Component, Input, OnInit } from '@angular/core';
import { Iprod } from 'src/app/shared/models/products';
import { Iusers } from 'src/app/shared/models/users';

@Component({
  selector: 'app-prod-card',
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.scss']
})
export class ProdCardComponent implements OnInit {
  @Input()prodObj ! : Iprod
  constructor() { }

  ngOnInit(): void {
  }

}
