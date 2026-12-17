import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-poisson-equation',
    standalone: true,
    templateUrl: './poisson-equation.html',
    styleUrl: './poisson-equation.css',
})
export class PoissonEquation extends GlossaryBase {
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
$pV^\\kappa = \\text{const}$ bzw. $TV^{\\kappa - 1} = \\text{const}$ für eine adiabatische Zustandsänderung.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Sie folgt aus dem ersten Hauptsatz ohne Wärme, $n c_V\\,dT = -p\\,dV$, und der Zustandsgleichung. Die Steigung der
Adiabate im $p$-$V$-Diagramm ist $dp/dV = -\\kappa\\,p/V$, die der Isotherme $-p/V$.<br><br>
Für kleine Änderungen ist sie die Grundlage beider Methoden in Versuch 6: $dp = -\\kappa p\\,dV/V$ macht das Gas zur
Feder (Rüchardt) und verbindet die Überdrücke vor und nach der Ausdehnung (Clément-Desormes).
        `);
    }
}
