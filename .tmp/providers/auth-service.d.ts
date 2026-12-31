import { Http } from '@angular/http';
import { Storage } from '@ionic/storage';
import { AuthHttp, JwtHelper } from 'angular2-jwt';
import 'rxjs/add/operator/map';
export declare class AuthService {
    http: Http;
    private authHttp;
    jwtHelper: JwtHelper;
    storage: Storage;
    user: Object;
    refreshSubscription: any;
    constructor(http: Http, authHttp: AuthHttp);
    authenticated(): boolean;
    login(): void;
    logout(): void;
    scheduleRefresh(): void;
    startupTokenRefresh(): void;
    unscheduleRefresh(): void;
    getNewJwt(): void;
}
