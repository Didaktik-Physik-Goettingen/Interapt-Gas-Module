import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-amount-of-substance',
    standalone: true,
    templateUrl: './amount-of-substance.html',
    styleUrl: './amount-of-substance.css',
})
export class AmountOfSubstance extends GlossaryBase {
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
Die Teilchenzahl, gezählt in Mol: $n = N/N_A$ mit $N_A = 6{,}022 \\cdot 10^{23}\\,\\text{mol}^{-1}$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Mol enthält $N_A$ Teilchen. Mit der Stoffmenge schreibt sich die Zustandsgleichung $pV = nRT$, mit der
Teilchenzahl $pV = Nk_BT$; beide sind dieselbe Gleichung, weil $R = N_Ak_B$.<br><br>
Ein Liter Luft bei Zimmertemperatur und Normaldruck enthält etwa $0{,}04\\,\\text{mol}$, rund
$2{,}5 \\cdot 10^{22}$ Moleküle.
        `);
    }
}
