import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  @Input() data: string = '';
  @Output() emmitClickFromChild = new EventEmitter<string>();

  sendDataToParent(info: string): void {
    this.emmitClickFromChild.emit(info);
  }

}
