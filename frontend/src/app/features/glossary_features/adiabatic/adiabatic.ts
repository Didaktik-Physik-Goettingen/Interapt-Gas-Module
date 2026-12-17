import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-adiabatic',
    standalone: true,
    templateUrl: './adiabatic.html',
    styleUrl: './adiabatic.css',
})
export class Adiabatic extends GlossaryBase {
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
Eine Zustandsänderung ohne Wärmeaustausch: $dQ = 0$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Nach dem ersten Hauptsatz ist dann $dU = -p\\,dV$: Ein Gas, das sich ausdehnt und dabei Arbeit verrichtet, verliert
innere Energie und kühlt ab; wird es zusammengedrückt, erwärmt es sich. Für ein ideales Gas gilt die Poisson-Gleichung
$pV^\\kappa = \\text{const}$.<br><br>
Adiabatisch ist eine Aussage über die Wärme, nicht über die Zeit: Auch eine langsame Ausdehnung in einem gut isolierten
Gefäß ist adiabatisch. Im Labor erreicht man es meist dadurch, dass ein Vorgang schneller abläuft, als die Wärme durch
die Wände braucht.
        `);
    }
}
