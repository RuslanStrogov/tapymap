import { Injectable } from '@angular/core';
import { Http, Headers, RequestOptions } from '@angular/http';
import { AppSettings } from '../app/app.module';
import { Observable } from 'rxjs/Rx';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
/*
 Generated class for the MessageService provider.

 See https://angular.io/docs/ts/latest/guide/dependency-injection.html
 for more info on providers and Angular 2 DI.
 */
export var MessageService = (function () {
    function MessageService(http) {
        this.http = http;
        this.url = AppSettings.API_URL + "/message";
        console.log('Hello MessageService Provider');
    }
    MessageService.prototype.getMessages = function () {
        return this.http.get(this.url + "/list?auth_token=YOUR_API_TOKEN&radius=1000&lat=55.75&lng=37.6")
            .map(function (res) { return res.json().data; })
            .catch(function (error) { return Observable.throw(error.json().error || 'Server error'); });
    };
    MessageService.prototype.addMessage = function (body) {
        // let bodyString = JSON.stringify(body);
        var headers = new Headers({ 'Content-Type': 'application/json' });
        var options = new RequestOptions({ headers: headers });
        return this.http.post(this.url, body, options)
            .map(function (res) { return res.json(); })
            .catch(function (error) { return Observable.throw(error.json().error || 'Server error'); });
    };
    MessageService.prototype.updateMessage = function (body) {
        // let bodyString = JSON.stringify(body);
        var headers = new Headers({ 'Content-Type': 'application/json' });
        var options = new RequestOptions({ headers: headers });
        return this.http.put(this.url + "/" + body['id'], body, options)
            .map(function (res) { return res.json(); })
            .catch(function (error) { return Observable.throw(error.json().error || 'Server error'); });
    };
    MessageService.prototype.removeMessage = function (id) {
        return this.http.delete(this.url + "/" + id)
            .map(function (res) { return res.json(); })
            .catch(function (error) { return Observable.throw(error.json().error || 'Server error'); });
    };
    MessageService.decorators = [
        { type: Injectable },
    ];
    /** @nocollapse */
    MessageService.ctorParameters = [
        { type: Http, },
    ];
    return MessageService;
}());
