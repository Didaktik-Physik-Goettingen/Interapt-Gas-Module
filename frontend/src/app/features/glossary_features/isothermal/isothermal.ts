import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-isothermal',
    standalone: true,
    templateUrl: './isothermal.html',
    styleUrl: './isothermal.css',
})
export class Isothermal extends GlossaryBase {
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
Eine Zustandsänderung bei konstanter Temperatur: $pV = \\text{const}$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Damit die Temperatur konstant bleibt, muss das Gas Wärme mit seiner Umgebung austauschen: Dehnt es sich aus, nimmt
es so viel Wärme auf, wie es als Arbeit abgibt, denn seine innere Energie bleibt gleich. Das geht nur, wenn die
Änderung langsam genug ist, dass die Wärme durch die Wände folgen kann.<br><br>
Im $p$-$V$-Diagramm ist eine Isotherme die Hyperbel $p = nRT/V$. Die Adiabate durch denselben Punkt ist steiler.
        `);
    }
}
