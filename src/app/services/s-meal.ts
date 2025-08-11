import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SMeal {
  
  constructor (private httpClient : HttpClient) {}
  
  getPizzas():Observable<any>
  {
    return this.httpClient.get("https://forkify-api.herokuapp.com/api/search?q=pizza");
  }

  getSeaFood():Observable<any>
  {
    return this.httpClient.get("https://forkify-api.herokuapp.com/api/search?q=seafood");
  }
  
  getPasta():Observable<any>
  {
    return this.httpClient.get("https://forkify-api.herokuapp.com/api/search?q=pasta");
  }


}
