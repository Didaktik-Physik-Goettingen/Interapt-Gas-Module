import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-degree-of-freedom',
    standalone: true,
    templateUrl: './degree-of-freedom.html',
    styleUrl: './degree-of-freedom.css',
})
export class DegreeOfFreedom extends GlossaryBase {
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
Eine unabhängige Art, Energie aufzunehmen, die quadratisch in die Energie eingeht.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Ein Molekül hat drei Freiheitsgrade der Translation (die Bewegung seines Schwerpunkts in drei Richtungen). Ein
lineares Molekül wie $\\text{N}_2$ dreht sich zusätzlich um zwei Achsen senkrecht zu seiner Verbindungslinie, ein
gewinkeltes wie $\\text{H}_2\\text{O}$ um drei. Eine Schwingung der Atome gegeneinander zählt doppelt, weil sie
Bewegungs- und Lageenergie speichert.<br><br>
Ein Freiheitsgrad zählt nur, wenn er bei der vorhandenen Temperatur angeregt werden kann. Bei Zimmertemperatur sind die
Schwingungen der meisten kleinen Moleküle „eingefroren“: einzelne Atome $f = 3$, lineare Moleküle $f = 5$, gewinkelte
$f = 6$.
        `);
    }
}
