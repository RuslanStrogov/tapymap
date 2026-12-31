import { Component, ViewChild } from '@angular/core';
import { Events, MenuController, Nav, Platform } from 'ionic-angular';
import { Splashscreen, StatusBar } from 'ionic-native';
import { Storage } from '@ionic/storage';
import { MessageFeedPage } from '../pages/message-feed/message-feed';
import { MapPage } from '../pages/map/map';
import { AccountPage } from '../pages/user/account/account';
import { LoginPage } from '../pages/user/login/login';
import { SignupPage } from '../pages/user/signup/signup';
import { TabsPage } from '../pages/tabs/tabs';
import { TutorialPage } from '../pages/tutorial/tutorial';
import { SupportPage } from '../pages/support/support';
import { ConferenceData } from '../providers/conference-data';
import { UserData } from '../providers/user-data';
import { AuthService } from '../providers/auth-service';
export var ConferenceApp = (function () {
    function ConferenceApp(events, userData, menu, platform, confData, storage, auth) {
        var _this = this;
        this.events = events;
        this.userData = userData;
        this.menu = menu;
        this.platform = platform;
        this.confData = confData;
        this.storage = storage;
        this.auth = auth;
        // List of pages that can be navigated to from the left menu
        // the left menu only works after login
        // the login page disables the left menu
        this.messagesPages = [
            { title: 'Map', component: MapPage, icon: 'globe' },
            { title: 'Feed', component: MessageFeedPage, index: 1, icon: 'list-box' }
        ];
        this.appPages = [
            { title: 'Schedule', component: TabsPage, icon: 'calendar' },
            { title: 'Speakers', component: TabsPage, index: 1, icon: 'contacts' },
            { title: 'Map', component: TabsPage, index: 2, icon: 'map' },
            { title: 'About', component: TabsPage, index: 3, icon: 'information-circle' }
        ];
        this.loggedInPages = [
            { title: 'Account', component: AccountPage, icon: 'person' },
            { title: 'Support', component: SupportPage, icon: 'help' },
            { title: 'Logout', component: TabsPage, icon: 'log-out', logsOut: true }
        ];
        this.loggedOutPages = [
            { title: 'Login', component: LoginPage, icon: 'log-in' },
            { title: 'Support', component: SupportPage, icon: 'help' },
            { title: 'Signup', component: SignupPage, icon: 'person-add' }
        ];
        // Call any initial plugins when ready
        platform.ready().then(function () {
            StatusBar.styleDefault();
            Splashscreen.hide();
            console.log(Splashscreen);
            // When the app starts up, there might be a valid
            // token in local storage. If there is, we should
            // schedule an initial token refresh for when the
            // token expires
            _this.auth.startupTokenRefresh();
        });
        // Check if the user has already seen the tutorial
        this.userData.checkHasSeenTutorial().then(function (hasSeenTutorial) {
            if (hasSeenTutorial === null) {
                // User has not seen tutorial
                _this.rootPage = TutorialPage;
            }
            else {
                // User has seen tutorial
                _this.rootPage = TabsPage;
            }
        });
        // load the conference data
        confData.load();
        // decide which menu items should be hidden by current login status stored in local storage
        this.userData.hasLoggedIn().then(function (hasLoggedIn) {
            _this.enableMenu(hasLoggedIn === true);
        });
        this.listenToLoginEvents();
    }
    ConferenceApp.prototype.openPage = function (page) {
        var _this = this;
        // the nav component was found using @ViewChild(Nav)
        // reset the nav to remove previous pages and only have this page
        // we wouldn't want the back button to show in this scenario
        if (page.index) {
            this.nav.setRoot(page.component, { tabIndex: page.index });
        }
        else {
            this.nav.setRoot(page.component).catch(function () {
                console.log("Didn't set nav root");
            });
        }
        if (page.logsOut === true) {
            // Give the menu time to close before changing to logged out
            setTimeout(function () {
                _this.userData.logout();
            }, 1000);
        }
    };
    ConferenceApp.prototype.openTutorial = function () {
        this.nav.setRoot(TutorialPage);
    };
    ConferenceApp.prototype.listenToLoginEvents = function () {
        var _this = this;
        this.events.subscribe('user:login', function () {
            _this.enableMenu(true);
        });
        this.events.subscribe('user:signup', function () {
            _this.enableMenu(true);
        });
        this.events.subscribe('user:logout', function () {
            _this.enableMenu(false);
        });
    };
    ConferenceApp.prototype.enableMenu = function (loggedIn) {
        this.menu.enable(loggedIn, 'loggedInMenu');
        this.menu.enable(!loggedIn, 'loggedOutMenu');
    };
    ConferenceApp.decorators = [
        { type: Component, args: [{
                    templateUrl: 'app.template.html'
                },] },
    ];
    /** @nocollapse */
    ConferenceApp.ctorParameters = [
        { type: Events, },
        { type: UserData, },
        { type: MenuController, },
        { type: Platform, },
        { type: ConferenceData, },
        { type: Storage, },
        { type: AuthService, },
    ];
    ConferenceApp.propDecorators = {
        'nav': [{ type: ViewChild, args: [Nav,] },],
    };
    return ConferenceApp;
}());
