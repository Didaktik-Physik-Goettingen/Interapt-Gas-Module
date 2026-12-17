import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-linear-regression',
    standalone: true,
    templateUrl: './linear-regression.html',
    styleUrl: './linear-regression.css',
})
export class LinearRegression extends GlossaryBase {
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
Die Ausgleichsgerade $y = a + bx$ durch Messpunkte, nach der Methode der kleinsten Quadrate.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Gesucht sind $a$ und $b$ so, dass die Summe der quadrierten Abstände der Messpunkte von der Geraden möglichst klein
ist. Die Streuung der Punkte um die Gerade liefert die Fehler $\\sigma_a$ und $\\sigma_b$.<br><br>
Aus der Geraden lassen sich weitere Größen gewinnen, etwa ihre Nullstelle $x_0 = -a/b$, mit der Fehlerfortpflanzung.
Sie ist ungenau, wenn die Nullstelle weit außerhalb der Messpunkte liegt, und $a$ und $b$ sind miteinander korreliert.
        `);
    }
}
