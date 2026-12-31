import { Injectable, EventEmitter } from '@angular/core';
/*
 Generated class for the EmitterService provider.

 See https://angular.io/docs/ts/latest/guide/dependency-injection.html
 for more info on providers and Angular 2 DI.
 */
export var EmitterService = (function () {
    function EmitterService() {
    }
    // Set a new event in the store with a given ID
    // as key
    EmitterService.get = function (ID) {
        if (!this._emitters[ID])
            this._emitters[ID] = new EventEmitter();
        return this._emitters[ID];
    };
    // Event store
    EmitterService._emitters = {};
    EmitterService.decorators = [
        { type: Injectable },
    ];
    /** @nocollapse */
    EmitterService.ctorParameters = [];
    return EmitterService;
}());
