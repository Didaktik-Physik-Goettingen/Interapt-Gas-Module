import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-internal-energy',
    standalone: true,
    templateUrl: './internal-energy.html',
    styleUrl: './internal-energy.css',
})
export class InternalEnergy extends GlossaryBase {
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
Die Energie der Moleküle in allen ihren Freiheitsgraden: $U = \\frac{f}{2}nRT$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Beim idealen Gas wechselwirken die Moleküle nur in Stößen, ihre Energie ist ganz Bewegungsenergie: Translation,
Rotation und, wenn angeregt, Schwingung. Nach dem Gleichverteilungssatz ist
$$U = \\frac{f}{2}Nk_BT = \\frac{f}{2}nRT,$$
im Skript pro Teilchen geschrieben: $U = \\frac{f}{2}k_BT$. Sie hängt nur von der Temperatur ab, nicht vom Volumen:
Bei einer isothermen Änderung bleibt sie gleich.
        `);
    }
}
