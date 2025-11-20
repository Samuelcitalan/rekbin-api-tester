import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'request-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request-form.component.html',
  styleUrl: './request-form.component.scss'
})
export class RequestFormComponent {

  @Output() sendRequest = new EventEmitter<any>();

  url: string = '';
  method: string = 'GET';
  headers: { key: string; value: string }[] = [];
  body: string = '';

  addHeader() {
    this.headers.push({ key: '', value: '' });
  }

  removeHeader(index: number) {
    this.headers.splice(index, 1);
  }

  submit() {
    let parsedBody = null;

    if (this.method !== 'GET' && this.body.trim() !== '') {
      try {
        parsedBody = JSON.parse(this.body);
      } catch (e) {
        alert('El body debe ser JSON válido');
        return;
      }
    }

    this.sendRequest.emit({
      url: this.url,
      method: this.method,
      headers: this.headers,
      body: parsedBody
    });
  }
}
