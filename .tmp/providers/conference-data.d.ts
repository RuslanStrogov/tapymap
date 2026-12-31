import { Http } from '@angular/http';
import { UserData } from './user-data';
import 'rxjs/add/operator/map';
import 'rxjs/add/observable/of';
export declare class ConferenceData {
    http: Http;
    user: UserData;
    data: any;
    constructor(http: Http, user: UserData);
    load(): any;
    processData(data: any): any;
    getTimeline(dayIndex: any, queryText?: string, excludeTracks?: any[], segment?: string): any;
    filterSession(session: any, queryWords: any, excludeTracks: any, segment: any): void;
    getSpeakers(): any;
    getTracks(): any;
    getMap(): any;
}
