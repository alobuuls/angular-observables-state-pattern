import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-page-three',
  templateUrl: './page-three.component.html',
  styleUrls: ['./page-three.component.css']
})
export class PageThreeComponent implements OnInit {

  namesState$ = new Observable<string[]>();
  newName: string = '';

  constructor(private _state: StateService) {}

  ngOnInit(): void {
    this.getState();
  }

  getState(): void {
    this.namesState$ = this._state.getNames();
  }

  emit(val: string): void {
    this._state.addName(val);
  }
}
