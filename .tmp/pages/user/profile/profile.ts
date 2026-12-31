import { Component } from '@angular/core';

import { NavController } from 'ionic-angular';

//import { SupportPage } from '../../support/support';
import { AuthService } from '../../../providers/auth-service';


@Component({
  selector: 'page-profile',
  templateUrl: 'profile.html'
})
export class UserProfilePage {

  constructor(
    public navCtrl: NavController,
    public auth: AuthService
  ) {

  }

}
