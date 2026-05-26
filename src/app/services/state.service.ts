import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StateService {

  private names$ = new BehaviorSubject<string[]>(['initial']);

  constructor() {}

  getNames(): Observable<string[]> {
    return this.names$.asObservable();
  }

  addName(name: string): void {
    const current = this.names$.value;
    this.names$.next([...current, name]);
  }
}
