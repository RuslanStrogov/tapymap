import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Storage } from '@ionic/storage';
import { AuthHttp, JwtHelper, tokenNotExpired } from 'angular2-jwt';
import { Observable } from 'rxjs/Rx';
import 'rxjs/add/operator/map';
// Avoid name not found warnings
//declare var Auth0Lock: any;
/*
 Generated class for the AuthService provider.

 See https://angular.io/docs/ts/latest/guide/dependency-injection.html
 for more info on providers and Angular 2 DI.
 */
//https://github.com/auth0-samples/auth0-ionic2-samples/blob/master/01-Login/src/services/auth/auth.service.ts
export var AuthService = (function () {
    function AuthService(http, authHttp) {
        var _this = this;
        this.http = http;
        this.authHttp = authHttp;
        // Auth0Vars = {
        //   AUTH0_CLIENT_ID: '{CLIENT_ID}',
        //   AUTH0_DOMAIN: 'api.anonsus.com/api/',
        //   AUTH0_CALLBACK_URL: location.href
        // }
        this.jwtHelper = new JwtHelper();
        //lock = new Auth0Lock(AUTH0_CLIENT_ID, AUTH0_DOMAIN);
        //lock = new Auth0Lock("test", "test");
        //auth0 = new Auth0({clientID: this.Auth0Vars.AUTH0_CLIENT_ID, domain: this.Auth0Vars.AUTH0_DOMAIN});
        // lock = new Auth0Lock(this.Auth0Vars.AUTH0_CLIENT_ID, this.Auth0Vars.AUTH0_DOMAIN, {
        //   auth: {
        //     redirect: false,
        //     params: {
        //       scope: 'openid offline_access',
        //     },
        //     sso: false
        //   }
        // });
        this.storage = new Storage();
        // If there is a profile saved in local storage
        this.storage.get('profile').then(function (profile) {
            _this.user = JSON.parse(profile);
        }).catch(function (error) {
            console.log(error);
        });
    }
    AuthService.prototype.authenticated = function () {
        // Check if there's an unexpired JWT
        return tokenNotExpired();
    };
    AuthService.prototype.login = function () {
        // Show the Auth0 Lock widget
        // this.lock.show({
        //   authParams: {
        //     scope: 'openid offline_access',
        //     device: 'Mobile device'
        //   }
        // }, (err, profile, token, accessToken, state, refreshToken) => {
        //   if (err) {
        //     alert(err);
        //   }
        //   // If authentication is successful, save the items
        //   // in local storage
        //   this.storage.set('profile', JSON.stringify(profile));
        //   this.storage.set('id_token', token);
        //   this.storage.set('refresh_token', refreshToken);
        //   this.user = profile;
        //
        //   // Schedule a token refresh
        //   this.scheduleRefresh();
        //
        // });
    };
    AuthService.prototype.logout = function () {
        this.storage.remove('profile');
        this.storage.remove('id_token');
        this.storage.remove('refresh_token');
        this.user = null;
        // Unschedule the token refresh
        this.unscheduleRefresh();
    };
    AuthService.prototype.scheduleRefresh = function () {
        var _this = this;
        // If the user is authenticated, use the token stream
        // provided by angular2-jwt and flatMap the token
        var source = this.authHttp.tokenStream.flatMap(function (token) {
            // The delay to generate in this case is the difference
            // between the expiry time and the issued at time
            var jwtIat = _this.jwtHelper.decodeToken(token).iat;
            var jwtExp = _this.jwtHelper.decodeToken(token).exp;
            var iat = new Date(0);
            var exp = new Date(0);
            var delay = (exp.setUTCSeconds(jwtExp) - iat.setUTCSeconds(jwtIat));
            return Observable.interval(delay);
        });
        this.refreshSubscription = source.subscribe(function () {
            _this.getNewJwt();
        });
    };
    AuthService.prototype.startupTokenRefresh = function () {
        var _this = this;
        // If the user is authenticated, use the token stream
        // provided by angular2-jwt and flatMap the token
        if (this.authenticated()) {
            var source = this.authHttp.tokenStream.flatMap(function (token) {
                // Get the expiry time to generate
                // a delay in milliseconds
                var now = new Date().valueOf();
                var jwtExp = _this.jwtHelper.decodeToken(token).exp;
                var exp = new Date(0);
                exp.setUTCSeconds(jwtExp);
                var delay = exp.valueOf() - now;
                // Use the delay in a timer to
                // run the refresh at the proper time
                return Observable.timer(delay);
            });
            // Once the delay time from above is
            // reached, get a new JWT and schedule
            // additional refreshes
            source.subscribe(function () {
                //this.getNewJwt();
                _this.scheduleRefresh();
            });
        }
    };
    AuthService.prototype.unscheduleRefresh = function () {
        // Unsubscribe fromt the refresh
        if (this.refreshSubscription) {
            this.refreshSubscription.unsubscribe();
        }
    };
    AuthService.prototype.getNewJwt = function () {
        // Get a new JWT from Auth0 using the refresh token saved
        // in local storage
        this.storage.get('refresh_token').then(function (token) {
            // this.lock.getClient().refreshToken(token, (err, delegationRequest) => {
            //   if (err) {
            //     alert(err);
            //   }
            //   this.storage.set('id_token', delegationRequest.id_token);
            // });
        }).catch(function (error) {
            console.log(error);
        });
    };
    AuthService.decorators = [
        { type: Injectable },
    ];
    /** @nocollapse */
    AuthService.ctorParameters = [
        { type: Http, },
        { type: AuthHttp, },
    ];
    return AuthService;
}());
