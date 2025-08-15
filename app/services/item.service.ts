import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../models/item';

@Injectable({ providedIn: 'root' })
export class ItemService {

  private readonly baseUrl = 'https://base.lk/sdv2/angular/item/';

  constructor(private http: HttpClient) {}

  addItem(payload: Item): Observable<any> {
    return this.http.post(this.baseUrl, payload);
  }
}
