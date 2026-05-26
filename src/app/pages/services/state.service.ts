import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Idata } from 'src/app/interfaces/data.interface';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  private data$: BehaviorSubject<Idata> = new BehaviorSubject({name: 'initial'});

  constructor() {}

  getData() {
    return this.data$.asObservable();
  }

  addData(val:Idata) {
    this.data$.next(val);
  }
}
