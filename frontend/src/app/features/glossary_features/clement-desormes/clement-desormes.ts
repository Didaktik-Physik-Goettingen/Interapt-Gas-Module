import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-clement-desormes',
    standalone: true,
    templateUrl: './clement-desormes.html',
    styleUrl: './clement-desormes.css',
})
export class ClementDesormes extends GlossaryBase {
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
Bestimmung von $\\kappa$ aus zwei Überdrücken in einer Flasche: $\\kappa = \\Delta p_1/(\\Delta p_1 - \\Delta p_2)$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
In einer Flasche wird ein kleiner Überdruck $\\Delta p_1$ erzeugt und abgewartet, bis das Gas wieder
Zimmertemperatur hat. Dann wird ein Ventil kurz geöffnet: Der Druck fällt auf den Luftdruck, das Gas dehnt sich
adiabatisch aus und kühlt ab. Nach dem Schließen erwärmt es sich bei konstantem Volumen wieder, und der Druck steigt auf
einen kleineren Überdruck $\\Delta p_2$. Für kleine Überdrücke folgt
$$\\kappa = \\frac{\\Delta p_1}{\\Delta p_1 - \\Delta p_2}.$$
Bleibt das Ventil zu lange offen, erwärmt sich das Gas schon während der Öffnung, und der Wert fällt zu klein aus.
        `);
    }
}
