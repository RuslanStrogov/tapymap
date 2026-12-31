import { MenuController, NavController } from 'ionic-angular';
import { Storage } from '@ionic/storage';
export interface Slide {
    title: string;
    description: string;
    image: string;
}
export declare class TutorialPage {
    navCtrl: NavController;
    menu: MenuController;
    storage: Storage;
    slides: Slide[];
    showSkip: boolean;
    constructor(navCtrl: NavController, menu: MenuController, storage: Storage);
    startApp(): void;
    onSlideChangeStart(slider: any): void;
    ionViewDidEnter(): void;
    ionViewWillLeave(): void;
}
