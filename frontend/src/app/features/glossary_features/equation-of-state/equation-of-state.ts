import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-equation-of-state',
    standalone: true,
    templateUrl: './equation-of-state.html',
    styleUrl: './equation-of-state.css',
})
export class EquationOfState extends GlossaryBase {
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
$pV = nRT = Nk_BT$, mit der Stoffmenge $n$, der Teilchenzahl $N$, $R = 8{,}314\\,\\text{J}/(\\text{mol K})$ und $k_B = R/N_A$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Die Gleichung gilt für jedes ideale Gas, unabhängig davon, woraus es besteht: Bei gleichem Druck, gleicher
Temperatur und gleichem Volumen enthalten alle idealen Gase gleich viele Teilchen. Die Temperatur steht immer in Kelvin
darin.<br><br>
Hält man eine Größe fest, folgen die einfachen Gesetze: bei konstanter Temperatur $pV = \\text{const}$
(Boyle-Mariotte), bei konstantem Volumen $p \\propto T$ (Gay-Lussac), bei konstantem Druck $V \\propto T$.
        `);
    }
}
