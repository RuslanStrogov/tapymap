import { Http } from '@angular/http';
import { AuthHttp } from 'angular2-jwt';
import { NavController } from 'ionic-angular';
import { AuthService } from '../../../providers/auth-service';
import { UserData } from '../../../providers/user-data';
export declare class LoginPage {
    http: Http;
    authHttp: AuthHttp;
    auth: AuthService;
    navCtrl: NavController;
    userData: UserData;
    login: {
        username?: string;
        password?: string;
    };
    submitted: boolean;
    constructor(http: Http, authHttp: AuthHttp, auth: AuthService, navCtrl: NavController, userData: UserData);
    ping(): void;
    securedPing(): void;
    onLogin(form: any): void;
    onSignup(): void;
}
