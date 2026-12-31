import { Pipe } from '@angular/core';
export var TruncatePipe = (function () {
    function TruncatePipe() {
    }
    TruncatePipe.prototype.transform = function (value, limit) {
        return value.length > limit ? value.substring(0, limit) + '...' : value;
    };
    TruncatePipe.decorators = [
        { type: Pipe, args: [{
                    name: 'truncate'
                },] },
    ];
    /** @nocollapse */
    TruncatePipe.ctorParameters = [];
    return TruncatePipe;
}());
