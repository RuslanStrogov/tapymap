import { Events, MenuController, Nav, Platform } from 'ionic-angular';
import { Storage } from '@ionic/storage';
import { ConferenceData } from '../providers/conference-data';
import { UserData } from '../providers/user-data';
import { AuthService } from '../providers/auth-service';
export interface PageInterface {
    title: string;
    component: any;
    icon: string;
    logsOut?: boolean;
    index?: number;
}
export declare class ConferenceApp {
    events: Events;
    userData: UserData;
    menu: MenuController;
    platform: Platform;
    confData: ConferenceData;
    storage: Storage;
    auth: AuthService;
    nav: Nav;
    messagesPages: PageInterface[];
    appPages: PageInterface[];
    loggedInPages: PageInterface[];
    loggedOutPages: PageInterface[];
    rootPage: any;
    constructor(events: Events, userData: UserData, menu: MenuController, platform: Platform, confData: ConferenceData, storage: Storage, auth: AuthService);
    openPage(page: PageInterface): void;
    openTutorial(): void;
    listenToLoginEvents(): void;
    enableMenu(loggedIn: any): void;
}
