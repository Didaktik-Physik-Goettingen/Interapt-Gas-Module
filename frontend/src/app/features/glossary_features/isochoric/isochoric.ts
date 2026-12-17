import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-isochoric',
    standalone: true,
    templateUrl: './isochoric.html',
    styleUrl: './isochoric.css',
})
export class Isochoric extends GlossaryBase {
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
Eine Zustandsänderung bei konstantem Volumen: $p/T = \\text{const}$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Bei konstantem Volumen ist $dV = 0$: Das Gas verrichtet keine Arbeit, und die ganze zugeführte Wärme erhöht seine
innere Energie, $dQ = dU = nc_V\\,dT$. Der Druck ist proportional zur absoluten Temperatur (Gay-Lussac).<br><br>
Im $p$-$V$-Diagramm ist eine Isochore eine senkrechte Linie. Das Gasthermometer und der Zylinder in Versuch 5 arbeiten
isochor, ebenso die Erwärmung nach dem Schließen des Ventils bei Clément-Desormes.
        `);
    }
}
