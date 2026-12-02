import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { API_URL } from './url';
import { Observable } from 'rxjs'; // This is the way to handle the promises
import { Category } from './api.model';

@Service()
export class Api {
  protected readonly http = inject(HttpClient);
  protected readonly url = `${API_URL}/categories`;

  // Observable doesn't use async/away.
  getAll(): Observable<Category[]>{
    return this.http.get<Category[]>(this.url);
  }
}
