import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-ideal-gas',
    standalone: true,
    templateUrl: './ideal-gas.html',
    styleUrl: './ideal-gas.css',
})
export class IdealGas extends GlossaryBase {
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
Ein Gas aus Teilchen, die nur in Stößen wechselwirken und deren Eigenvolumen vernachlässigbar ist.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Im Modell fliegen die Moleküle frei durch den Raum, stoßen untereinander und mit den Wänden, ziehen einander aber
nicht an. Der Druck entsteht aus den Stößen auf die Wände, die Temperatur ist ein Maß für ihre mittlere Bewegungsenergie,
$\\langle E_\\text{kin}\\rangle = \\frac{3}{2}k_BT$. Daraus folgt die Zustandsgleichung $pV = nRT$.<br><br>
Echte Gase weichen ab, wenn sie dicht sind oder kalt genug, um flüssig zu werden; für Luft, Argon und Kohlendioxid bei
Zimmertemperatur und Normaldruck ist das Modell sehr gut.
        `);
    }
}
