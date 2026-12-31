import {Injectable} from '@angular/core';
import {Http} from '@angular/http';

import {Storage} from '@ionic/storage';

import {AuthHttp, JwtHelper, tokenNotExpired} from 'angular2-jwt';

import {Observable} from 'rxjs/Rx';

// import Auth0Lock from 'auth0-lock';
// import Auth0 from 'auth0-js';
import 'rxjs/add/operator/map';

// Avoid name not found warnings
//declare var Auth0Lock: any;

/*
 Generated class for the AuthService provider.

 See https://angular.io/docs/ts/latest/guide/dependency-injection.html
 for more info on providers and Angular 2 DI.
 */

//https://github.com/auth0-samples/auth0-ionic2-samples/blob/master/01-Login/src/services/auth/auth.service.ts

@Injectable()
export class AuthService {

  // Auth0Vars = {
  //   AUTH0_CLIENT_ID: '{CLIENT_ID}',
  //   AUTH0_DOMAIN: 'api.anonsus.com/api/',
  //   AUTH0_CALLBACK_URL: location.href
  // }

  jwtHelper: JwtHelper = new JwtHelper();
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
  storage: Storage = new Storage();
  user: Object;
  refreshSubscription: any;

  constructor(public http: Http, private authHttp: AuthHttp) {
    // If there is a profile saved in local storage
    this.storage.get('profile').then(profile => {
      this.user = JSON.parse(profile);
    }).catch(error => {
      console.log(error);
    });
  }

  public authenticated() {
    // Check if there's an unexpired JWT
    return tokenNotExpired();
  }

  public login() {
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

  }

  public logout() {

    this.storage.remove('profile');
    this.storage.remove('id_token');
    this.storage.remove('refresh_token');
    this.user = null;

    // Unschedule the token refresh
    this.unscheduleRefresh();

  }

  public scheduleRefresh() {
    // If the user is authenticated, use the token stream
    // provided by angular2-jwt and flatMap the token
    let source = this.authHttp.tokenStream.flatMap(
      token => {
        // The delay to generate in this case is the difference
        // between the expiry time and the issued at time
        let jwtIat = this.jwtHelper.decodeToken(token).iat;
        let jwtExp = this.jwtHelper.decodeToken(token).exp;
        let iat = new Date(0);
        let exp = new Date(0);

        let delay = (exp.setUTCSeconds(jwtExp) - iat.setUTCSeconds(jwtIat));

        return Observable.interval(delay);
      });

    this.refreshSubscription = source.subscribe(() => {
      this.getNewJwt();
    });
  }

  public startupTokenRefresh() {
    // If the user is authenticated, use the token stream
    // provided by angular2-jwt and flatMap the token
    if (this.authenticated()) {
      let source = this.authHttp.tokenStream.flatMap(
        token => {
          // Get the expiry time to generate
          // a delay in milliseconds
          let now: number = new Date().valueOf();
          let jwtExp: number = this.jwtHelper.decodeToken(token).exp;
          let exp: Date = new Date(0);
          exp.setUTCSeconds(jwtExp);
          let delay: number = exp.valueOf() - now;

          // Use the delay in a timer to
          // run the refresh at the proper time
          return Observable.timer(delay);
        });

      // Once the delay time from above is
      // reached, get a new JWT and schedule
      // additional refreshes
      source.subscribe(() => {
        //this.getNewJwt();
        this.scheduleRefresh();
      });
    }
  }

  public unscheduleRefresh() {
    // Unsubscribe fromt the refresh
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  public getNewJwt() {
    // Get a new JWT from Auth0 using the refresh token saved
    // in local storage
    this.storage.get('refresh_token').then(token => {

      // this.lock.getClient().refreshToken(token, (err, delegationRequest) => {
      //   if (err) {
      //     alert(err);
      //   }
      //   this.storage.set('id_token', delegationRequest.id_token);
      // });

    }).catch(error => {
      console.log(error);
    });
  }

}
