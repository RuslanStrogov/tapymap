import { ViewController, NavController, App, ModalController } from 'ionic-angular';
export declare class PopoverPage {
    viewCtrl: ViewController;
    navCtrl: NavController;
    app: App;
    modalCtrl: ModalController;
    constructor(viewCtrl: ViewController, navCtrl: NavController, app: App, modalCtrl: ModalController);
    support(): void;
    close(url: string): void;
}
