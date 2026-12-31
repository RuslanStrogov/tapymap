import { NavController, NavParams } from 'ionic-angular';
import { Message } from '../../models/message';
import { MessageService } from '../../providers/message-service';
export declare class MessageFeedPage {
    navCtrl: NavController;
    navParams: NavParams;
    private messageService;
    messages: Message[];
    listId: string;
    editId: string;
    constructor(navCtrl: NavController, navParams: NavParams, messageService: MessageService);
    ionViewDidLoad(): void;
    ngOnInit(): void;
    loadMessages(): void;
    ngOnChanges(changes: any): void;
}
