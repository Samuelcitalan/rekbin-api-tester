import { Component } from '@angular/core';
import { RequestFormComponent } from './components/request-form/request-form.component';
import { ResponseViewComponent } from './components/response-view/response-view.component';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RequestFormComponent,
    ResponseViewComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  response: any = null;

  constructor(private api: ApiService) {}

  async onSendRequest(event: any) {
    this.response = await this.api.sendRequest(event);
  }
}
