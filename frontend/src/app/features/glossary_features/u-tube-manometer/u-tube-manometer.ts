import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-u-tube-manometer',
    standalone: true,
    templateUrl: './u-tube-manometer.html',
    styleUrl: './u-tube-manometer.css',
})
export class UTubeManometer extends GlossaryBase {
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
Eine Druckdifferenz als Höhenunterschied zweier Flüssigkeitsspiegel: $\\Delta p = \\rho g \\Delta h$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Schenkel ist mit dem Gefäß verbunden, der andere zum Raum offen. Ein Überdruck drückt die Flüssigkeit auf der
Seite des Gefäßes nach unten und auf der offenen Seite nach oben. Abgelesen werden beide Spiegel; die Druckdifferenz ist
$\\rho g\\,\\Delta h$ mit der Dichte $\\rho$ der Flüssigkeit und $\\Delta h = h_l - h_r$.<br><br>
Vor einer Spiegelskala liest man parallaxenfrei ab, wenn Auge, Meniskus und sein Spiegelbild auf einer Linie liegen.
Weil sich die Flüssigkeit verschiebt, ändert das Manometer das Volumen des Gases ein wenig.
        `);
    }
}
