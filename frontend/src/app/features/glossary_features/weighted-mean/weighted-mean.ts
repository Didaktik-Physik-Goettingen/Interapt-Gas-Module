import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-weighted-mean',
    standalone: true,
    templateUrl: './weighted-mean.html',
    styleUrl: './weighted-mean.css',
})
export class WeightedMean extends GlossaryBase {
    leadText!: SafeHtml;
    bodyText!: SafeHtml;


    constructor(
        private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) platformId: Object,
        route: ActivatedRoute
    ) {
        super(platformId, route);
    }


    initContent() {
        this.leadText = this.sanitizer.bypassSecurityTrustHtml(`
$\\bar x = \\sum (x_i/\\sigma_i^2) / \\sum (1/\\sigma_i^2)$, mit dem Fehler $1/\\sqrt{\\sum 1/\\sigma_i^2}$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Haben Messwerte $x_i$ verschiedene Fehler $\\sigma_i$, wäre es verschwenderisch, sie gleich zu behandeln. Jeder geht
mit dem Gewicht $1/\\sigma_i^2$ ein:
$$\\bar x = \\frac{\\sum_i x_i/\\sigma_i^2}{\\sum_i 1/\\sigma_i^2}, \\qquad \\sigma_{\\bar x} = \\frac{1}{\\sqrt{\\sum_i 1/\\sigma_i^2}}.$$
Ein Wert mit dem halben Fehler zählt viermal so viel. Sind alle Fehler gleich, wird daraus der einfache Mittelwert.
        `);
    }
}
