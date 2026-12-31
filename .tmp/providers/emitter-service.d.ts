import { EventEmitter } from '@angular/core';
export declare class EmitterService {
    private static _emitters;
    static get(ID: string): EventEmitter<any>;
}
