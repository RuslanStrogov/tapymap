import { Http } from '@angular/http';
import { Message } from '../models/message';
import { Observable } from 'rxjs/Rx';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
export declare class MessageService {
    private http;
    constructor(http: Http);
    private url;
    getMessages(): Observable<Message[]>;
    addMessage(body: Object): Observable<Message[]>;
    updateMessage(body: Object): Observable<Message[]>;
    removeMessage(id: string): Observable<Message[]>;
}
