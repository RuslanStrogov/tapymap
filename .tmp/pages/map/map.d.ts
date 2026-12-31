import { Message } from '../../models/message';
import { MessageService } from '../../providers/message-service';
import { Platform } from 'ionic-angular';
export declare class MapPage {
    platform: Platform;
    private messageService;
    messages: Message[];
    mapCanvas: any;
    messageCanvas: any;
    map: any;
    constructor(platform: Platform, messageService: MessageService);
    ngAfterViewInit(): void;
    loadMap(): void;
    loadMessages(): void;
    renderCanvas(): void;
    appendToCanvas(message: any): void;
}
