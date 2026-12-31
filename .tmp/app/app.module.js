import { NgModule } from '@angular/core';
import { IonicApp, IonicModule } from 'ionic-angular';
import { Storage } from '@ionic/storage';
import { Http } from '@angular/http';
import { AuthHttp, AuthConfig } from 'angular2-jwt';
import { ConferenceApp } from './app.component';
import { AboutPage } from '../pages/about/about';
import { PopoverPage } from '../pages/about-popover/about-popover';
import { AccountPage } from '../pages/user/account/account';
import { LoginPage } from '../pages/user/login/login';
import { UserProfilePage } from '../pages/user/profile/profile';
import { MessageFeedPage } from '../pages/message-feed/message-feed';
import { MapPage } from '../pages/map/map';
import { SchedulePage } from '../pages/schedule/schedule';
import { ScheduleFilterPage } from '../pages/schedule-filter/schedule-filter';
import { SessionDetailPage } from '../pages/session-detail/session-detail';
import { SignupPage } from '../pages/user/signup/signup';
import { SpeakerDetailPage } from '../pages/speaker-detail/speaker-detail';
import { SpeakerListPage } from '../pages/speaker-list/speaker-list';
import { TabsPage } from '../pages/tabs/tabs';
import { TutorialPage } from '../pages/tutorial/tutorial';
import { SupportPage } from '../pages/support/support';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { TrimHtmlPipe } from '../pipes/trim-html.pipe';
import { EmitterService } from '../providers/emitter-service';
import { AuthService } from '../providers/auth-service';
import { MessageService } from '../providers/message-service';
import { ConferenceData } from '../providers/conference-data';
import { UserData } from '../providers/user-data';
export var AppSettings = (function () {
    function AppSettings() {
    }
    Object.defineProperty(AppSettings, "API_URL", {
        get: function () {
            return 'api';
        },
        enumerable: true,
        configurable: true
    });
    return AppSettings;
}());
export function AuthHttpHelperFactory(Http) {
    return new AuthHttp(new AuthConfig(), Http);
}
export var AppModule = (function () {
    function AppModule() {
    }
    AppModule.decorators = [
        { type: NgModule, args: [{
                    declarations: [
                        ConferenceApp,
                        AboutPage,
                        AccountPage,
                        LoginPage,
                        UserProfilePage,
                        MessageFeedPage,
                        MapPage,
                        PopoverPage,
                        SchedulePage,
                        ScheduleFilterPage,
                        SessionDetailPage,
                        SignupPage,
                        SpeakerDetailPage,
                        SpeakerListPage,
                        TabsPage,
                        TutorialPage,
                        SupportPage,
                        TruncatePipe,
                        TrimHtmlPipe
                    ],
                    imports: [
                        IonicModule.forRoot(ConferenceApp),
                    ],
                    bootstrap: [IonicApp],
                    entryComponents: [
                        ConferenceApp,
                        AboutPage,
                        AccountPage,
                        LoginPage,
                        UserProfilePage,
                        MessageFeedPage,
                        MapPage,
                        PopoverPage,
                        SchedulePage,
                        ScheduleFilterPage,
                        SessionDetailPage,
                        SignupPage,
                        SpeakerDetailPage,
                        SpeakerListPage,
                        TabsPage,
                        TutorialPage,
                        SupportPage
                    ],
                    providers: [
                        {
                            provide: AuthHttp,
                            useFactory: AuthHttpHelperFactory,
                            deps: [Http]
                        },
                        EmitterService,
                        AuthService,
                        MessageService,
                        ConferenceData,
                        UserData,
                        Storage
                    ]
                },] },
    ];
    /** @nocollapse */
    AppModule.ctorParameters = [];
    return AppModule;
}());
