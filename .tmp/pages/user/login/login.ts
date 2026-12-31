import { Component } from '@angular/core';
import {Http} from '@angular/http';
import {AuthHttp} from 'angular2-jwt';

import { NavController } from 'ionic-angular';

import { SignupPage } from '../signup/signup';
import { TabsPage } from '../../tabs/tabs';

import {AuthService} from '../../../providers/auth-service';
import { UserData } from '../../../providers/user-data';


@Component({
  selector: 'page-user',
  templateUrl: 'login.html'
})
export class LoginPage {
  login: {username?: string, password?: string} = {};
  submitted = false;

  constructor(
    public http: Http,
    public authHttp: AuthHttp,
    public auth: AuthService,
    public navCtrl: NavController,
    public userData: UserData
  ) { }

  ping() {
    // Change the endpoint up for
    // one that points to your own server.
    this.http.get('http://example.com/ping')
      .map(res => res.json())
      .subscribe(
        // data => this.message = data,
        // err => this.error = err
      );
  }

  securedPing() {
    // Here we use authHttp to make an authenticated
    // request to the server. Change the endpoint up for
    // one that points to your own server.
    this.authHttp.get('http://example.com/secured/ping')
      .map(res => res.json())
      .subscribe(
        // data => this.message = data,
        // err => this.error = err
      );
  }


  onLogin(form) {
    this.submitted = true;

    if (form.valid) {
      this.userData.login(this.login.username);
      this.navCtrl.push(TabsPage);
    }
  }

  onSignup() {
    this.navCtrl.push(SignupPage);
  }
}
