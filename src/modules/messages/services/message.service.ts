import {Injectable} from '@angular/core';
import {Http, Response, Headers, RequestOptions} from '@angular/http';
import  {AppSettings} from '../../../app/app.module';
import {Message} from '../models/message';
import {Observable} from 'rxjs/Rx';

import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';

/*
 Generated class for the MessageService provider.

 See https://angular.io/docs/ts/latest/guide/dependency-injection.html
 for more info on providers and Angular 2 DI.
 */
@Injectable()
export class MessageService {

  constructor(private http: Http) {
    console.log('Hello MessageService Provider');
  }

  private url = `${AppSettings.API_URL}/message`;

  getMessages(): Observable<Message[]> {
    return this.http.get(this.url + `/list?auth_token=YOUR_API_TOKEN&radius=1000&lat=55.75&lng=37.6`)
      .map((res: Response) => res.json().data)
      .catch((error: any) => Observable.throw(error.json().error || 'Server error'));
  }

  addMessage (body: Object): Observable<Message[]> {
    //let bodyString = JSON.stringify(body);
    let headers      = new Headers({ 'Content-Type': 'application/json' });
    let options       = new RequestOptions({ headers: headers });

    return this.http.post(this.url, body, options)
      .map((res:Response) => res.json())
      .catch((error:any) => Observable.throw(error.json().error || 'Server error'));
  }

  updateMessage (body: Object): Observable<Message[]> {
    //let bodyString = JSON.stringify(body);
    let headers      = new Headers({ 'Content-Type': 'application/json' });
    let options       = new RequestOptions({ headers: headers });

    return this.http.put(`${this.url}/${body['id']}`, body, options)
      .map((res:Response) => res.json())
      .catch((error:any) => Observable.throw(error.json().error || 'Server error'));
  }

  removeMessage (id:string): Observable<Message[]> {
    return this.http.delete(`${this.url}/${id}`)
      .map((res:Response) => res.json())
      .catch((error:any) => Observable.throw(error.json().error || 'Server error'));
  }

}
