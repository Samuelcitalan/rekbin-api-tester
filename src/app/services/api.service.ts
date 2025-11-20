import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) {}

  async sendRequest(config: any) {
    const { url, method, headers, body } = config;

    // Convertimos el arreglo de headers en objeto
    let headerObj: any = {};
    headers.forEach((h: any) => {
      if (h.key && h.value) {
        headerObj[h.key] = h.value;
      }
    });

    const httpHeaders = new HttpHeaders(headerObj);

    const startTime = performance.now();

    try {
      // Convert method to lowercase for HttpClient (get, post, etc.)
      const response = await firstValueFrom(
        (this.http as any)[method.toLowerCase()](url, {
          headers: httpHeaders,
          body: body
        })
      );

      const endTime = performance.now();

      return {
        ok: true,
        status: 200,
        time: (endTime - startTime).toFixed(2),
        data: response
      };

    } catch (error: any) {
      const endTime = performance.now();

      return {
        ok: false,
        status: error.status || 0,
        time: (endTime - startTime).toFixed(2),
        data: error.error || {}
      };
    }
  }
}
