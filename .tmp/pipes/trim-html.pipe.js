import { Pipe } from '@angular/core';
export var TrimHtmlPipe = (function () {
    function TrimHtmlPipe() {
    }
    TrimHtmlPipe.prototype.transform = function (value) {
        return this.htmlToPlainText(value);
    };
    TrimHtmlPipe.prototype.htmlToPlainText = function (html) {
        return String(html).replace(/<[^>]+>/gm, '');
    };
    TrimHtmlPipe.decorators = [
        { type: Pipe, args: [{
                    name: 'trimHtml'
                },] },
    ];
    /** @nocollapse */
    TrimHtmlPipe.ctorParameters = [];
    return TrimHtmlPipe;
}());
