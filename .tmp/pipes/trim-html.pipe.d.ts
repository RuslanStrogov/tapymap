import { PipeTransform } from '@angular/core';
export declare class TrimHtmlPipe implements PipeTransform {
    transform(value: string): string;
    private htmlToPlainText(html);
}
