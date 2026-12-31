import { NavController, AlertController, ToastController } from 'ionic-angular';
export declare class SupportPage {
    navCtrl: NavController;
    alertCtrl: AlertController;
    toastCtrl: ToastController;
    submitted: boolean;
    supportMessage: string;
    constructor(navCtrl: NavController, alertCtrl: AlertController, toastCtrl: ToastController);
    ionViewDidEnter(): void;
    submit(form: any): void;
    ionViewCanLeave(): boolean | Promise<boolean>;
}
