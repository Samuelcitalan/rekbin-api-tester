import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-response-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './response-view.component.html',
  styleUrl: './response-view.component.scss'
})
export class ResponseViewComponent {

  @Input() response: any = null;

}
