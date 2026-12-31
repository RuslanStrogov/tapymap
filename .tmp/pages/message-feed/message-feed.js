import { Component, Input } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { MessageService } from '../../providers/message-service';
import { EmitterService } from '../../providers/emitter-service';
/*
  Generated class for the MessageFeed page.

  See http://ionicframework.com/docs/v2/components/#navigation for more info on
  Ionic pages and navigation.
*/
export var MessageFeedPage = (function () {
    function MessageFeedPage(navCtrl, navParams, messageService) {
        this.navCtrl = navCtrl;
        this.navParams = navParams;
        this.messageService = messageService;
    }
    MessageFeedPage.prototype.ionViewDidLoad = function () {
        console.log('ionViewDidLoad MessageFeedPage');
    };
    MessageFeedPage.prototype.ngOnInit = function () {
        // Load messages
        this.loadMessages();
    };
    MessageFeedPage.prototype.loadMessages = function () {
        var _this = this;
        // Get all messages
        this.messageService.getMessages()
            .subscribe(function (messages) {
            console.log(messages);
            _this.messages = messages;
        }, function (err) {
            // Log errors if any
            console.log(err);
        });
    };
    MessageFeedPage.prototype.ngOnChanges = function (changes) {
        var _this = this;
        // Listen to the 'list'emitted event so as populate the model
        // with the event payload
        EmitterService.get(this.listId).subscribe(function (messages) {
            _this.loadMessages();
        });
    };
    MessageFeedPage.decorators = [
        { type: Component, args: [{
                    selector: 'page-message-feed',
                    templateUrl: 'message-feed.html'
                },] },
    ];
    /** @nocollapse */
    MessageFeedPage.ctorParameters = [
        { type: NavController, },
        { type: NavParams, },
        { type: MessageService, },
    ];
    MessageFeedPage.propDecorators = {
        'listId': [{ type: Input },],
        'editId': [{ type: Input },],
    };
    return MessageFeedPage;
}());
