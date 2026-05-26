import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-page-two',
  templateUrl: './page-two.component.html',
  styleUrls: ['./page-two.component.css']
})
export class PageTwoComponent implements OnInit, OnDestroy {

  namesState: string[] = [];
  suscriptions = new Subscription();

  constructor(private _state: StateService) {}

  ngOnInit(): void {
    this.getState();
  }

  getState(): void {
    let stateSus = this._state.getNames().subscribe(res => this.namesState = res);
    this.suscriptions.add(stateSus);
  }

  ngOnDestroy(): void {
    this.suscriptions.unsubscribe();
  }
}
