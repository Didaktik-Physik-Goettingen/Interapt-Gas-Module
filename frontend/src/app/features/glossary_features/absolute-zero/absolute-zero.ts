import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-absolute-zero',
    standalone: true,
    templateUrl: './absolute-zero.html',
    styleUrl: './absolute-zero.css',
})
export class AbsoluteZero extends GlossaryBase {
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
Die Temperatur, bei der ein ideales Gas keinen Druck mehr hätte: $T = 0\\,\\text{K}$, $\\vartheta = -273{,}15\\,^\\circ\\text{C}$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Bei konstantem Volumen steigt der Druck eines idealen Gases linear mit der Temperatur, $p(\\vartheta) = p_0(1 + \\beta\\vartheta)$
mit $\\beta = 1/(273{,}15\\,^\\circ\\text{C})$. Verlängert man diese Gerade, erreicht sie $p = 0$ bei
$\\vartheta_0 = -273{,}15\\,^\\circ\\text{C}$, für jede Gasmenge und jedes Gas. Dieser Punkt ist der Nullpunkt der
absoluten Temperaturskala, $T = \\vartheta + 273{,}15\\,\\text{K}$.<br><br>
Gemessen wird er nicht: Echte Gase werden lange vorher flüssig. Der absolute Nullpunkt ist der Punkt, auf den die
Gerade des idealen Gases zeigt, nicht eine Temperatur, bei der „das Gas verschwindet“.
        `);
    }
}
