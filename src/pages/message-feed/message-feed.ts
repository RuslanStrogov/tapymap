import {Component, Input,} from '@angular/core';
import {NavController, NavParams} from 'ionic-angular';

import {Message} from '../../models/message';
import {MessageService} from '../../providers/message-service';
import {UserService} from '../../providers/user-service';
import {EmitterService} from '../../providers/emitter-service';

/*
 Generated class for the MessageFeed page.

 See http://ionicframework.com/docs/v2/components/#navigation for more info on
 Ionic pages and navigation.
 */
@Component({
  selector: 'page-message-feed',
  templateUrl: 'message-feed.html'
})
export class MessageFeedPage {

  // Local properties
  messages: Message[];
  // Input properties
  @Input() listId: string;
  @Input() editId: string;

  constructor(public navCtrl: NavController,
              public navParams: NavParams,
              private messageService: MessageService,
              private userService: UserService) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad MessageFeedPage');
  }

  ngOnInit() {
    // Load messages
    this.loadMessages()
  }

  loadMessages() {
    // Get all messages
    this.messageService.getMessages()
      .subscribe(messages => {
          console.log(messages);
          this.messages = messages;

          this.messages.forEach(message => {

            this.userService.getById(parseInt(message.id_author))
              .subscribe(user => {

                console.log('user');
                console.log(user);

                // message.user : Object = user;
              });


          })

        },
        err => {
          // Log errors if any
          console.log(err);
        });
  }

  ngOnChanges(changes: any) {
    // Listen to the 'list'emitted event so as populate the model
    // with the event payload
    EmitterService.get(this.listId).subscribe((messages: Message[]) => {
      this.loadMessages()
    });
  }

}
