import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-molar-heat-capacity',
    standalone: true,
    templateUrl: './molar-heat-capacity.html',
    styleUrl: './molar-heat-capacity.css',
})
export class MolarHeatCapacity extends GlossaryBase {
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
Die Wärme pro Mol und Kelvin, im Skript „Molwärme“: $c_V$ bei konstantem Volumen, $c_p$ bei konstantem Druck.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Für ein ideales Gas mit $f$ Freiheitsgraden ist
$$c_V = \\frac{f}{2}R, \\qquad c_p = c_V + R.$$
Bei konstantem Druck dehnt sich das Gas beim Erwärmen aus und gibt einen Teil der Wärme als Arbeit ab; es braucht
deshalb mehr Wärme pro Kelvin. Für Luft ist $c_V \\approx 20{,}8\\,\\text{J}/(\\text{mol K})$.
        `);
    }
}
