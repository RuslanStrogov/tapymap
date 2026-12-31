import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AuthService } from '../../../providers/auth-service';
export var UserProfilePage = (function () {
    function UserProfilePage(navCtrl, auth) {
        this.navCtrl = navCtrl;
        this.auth = auth;
    }
    UserProfilePage.decorators = [
        { type: Component, args: [{
                    selector: 'page-profile',
                    templateUrl: 'profile.html'
                },] },
    ];
    /** @nocollapse */
    UserProfilePage.ctorParameters = [
        { type: NavController, },
        { type: AuthService, },
    ];
    return UserProfilePage;
}());
