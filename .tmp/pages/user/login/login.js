import { Component } from '@angular/core';
import { Http } from '@angular/http';
import { AuthHttp } from 'angular2-jwt';
import { NavController } from 'ionic-angular';
import { SignupPage } from '../signup/signup';
import { TabsPage } from '../../tabs/tabs';
import { AuthService } from '../../../providers/auth-service';
import { UserData } from '../../../providers/user-data';
export var LoginPage = (function () {
    function LoginPage(http, authHttp, auth, navCtrl, userData) {
        this.http = http;
        this.authHttp = authHttp;
        this.auth = auth;
        this.navCtrl = navCtrl;
        this.userData = userData;
        this.login = {};
        this.submitted = false;
    }
    LoginPage.prototype.ping = function () {
        // Change the endpoint up for
        // one that points to your own server.
        this.http.get('http://example.com/ping')
            .map(function (res) { return res.json(); })
            .subscribe();
    };
    LoginPage.prototype.securedPing = function () {
        // Here we use authHttp to make an authenticated
        // request to the server. Change the endpoint up for
        // one that points to your own server.
        this.authHttp.get('http://example.com/secured/ping')
            .map(function (res) { return res.json(); })
            .subscribe();
    };
    LoginPage.prototype.onLogin = function (form) {
        this.submitted = true;
        if (form.valid) {
            this.userData.login(this.login.username);
            this.navCtrl.push(TabsPage);
        }
    };
    LoginPage.prototype.onSignup = function () {
        this.navCtrl.push(SignupPage);
    };
    LoginPage.decorators = [
        { type: Component, args: [{
                    selector: 'page-user',
                    templateUrl: 'login.html'
                },] },
    ];
    /** @nocollapse */
    LoginPage.ctorParameters = [
        { type: Http, },
        { type: AuthHttp, },
        { type: AuthService, },
        { type: NavController, },
        { type: UserData, },
    ];
    return LoginPage;
}());
