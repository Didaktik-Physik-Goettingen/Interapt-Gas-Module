import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-adiabatic-exponent',
    standalone: true,
    templateUrl: './adiabatic-exponent.html',
    styleUrl: './adiabatic-exponent.css',
})
export class AdiabaticExponent extends GlossaryBase {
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
$\\kappa = c_p/c_V$, das Verhältnis der molaren Wärmekapazitäten bei konstantem Druck und bei konstantem Volumen.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Für ein ideales Gas mit $f$ Freiheitsgraden ist $c_V = \\frac{f}{2}R$ und $c_p = c_V + R$, also
$$\\kappa = \\frac{f + 2}{f}.$$
Einzelne Atome haben $\\kappa = 5/3$, starre lineare Moleküle wie $\\text{N}_2$ und $\\text{O}_2$ $\\kappa = 7/5$, starre
gewinkelte $4/3$. Je mehr Freiheitsgrade, desto näher liegt $\\kappa$ an 1.<br><br>
$\\kappa$ ist der Exponent der Poisson-Gleichung $pV^\\kappa = \\text{const}$: Die Adiabate ist um den Faktor $\\kappa$
steiler als die Isotherme.
        `);
    }
}
