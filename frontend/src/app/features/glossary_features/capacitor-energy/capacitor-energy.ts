import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-capacitor-energy',
    standalone: true,
    templateUrl: './capacitor-energy.html',
    styleUrl: './capacitor-energy.css',
})
export class CapacitorEnergy extends GlossaryBase {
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
$W = \\frac{1}{2}CU^2$ für einen Kondensator der Kapazität $C$ bei der Spannung $U$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Beim Laden muss jede weitere Ladung gegen die schon vorhandene Spannung gebracht werden. Über den ganzen Ladevorgang
summiert, ist die gespeicherte Energie $\\frac{1}{2}CU^2 = \\frac{1}{2}QU$, mit der Ladung $Q = CU$. Die doppelte
Spannung speichert die vierfache Energie.<br><br>
Beispiel: $10\\,\\mu\\text{F}$ bei $100\\,\\text{V}$ speichern $0{,}05\\,\\text{J}$, bei $500\\,\\text{V}$
$1{,}25\\,\\text{J}$. Mehrere parallel geschaltete Kondensatoren addieren ihre Kapazitäten.
        `);
    }
}
