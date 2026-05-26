import { Component } from '@angular/core';
import { StateService } from 'src/app/services/state.service';

@Component({
  selector: 'app-page-one',
  templateUrl: './page-one.component.html',
  styleUrls: ['./page-one.component.css']
})
export class PageOneComponent {

  name: string = '';

  constructor(private _state: StateService) {}

  emit(val:string): void {
    this._state.addName(val);
  }
}
