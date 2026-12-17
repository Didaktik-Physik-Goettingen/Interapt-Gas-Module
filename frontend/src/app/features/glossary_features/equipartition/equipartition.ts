import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-equipartition',
    standalone: true,
    templateUrl: './equipartition.html',
    styleUrl: './equipartition.css',
})
export class Equipartition extends GlossaryBase {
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
Jeder angeregte Freiheitsgrad enthält im Mittel $\\frac{1}{2}k_BT$ pro Molekül.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Stöße verteilen die Energie so lange um, bis jede Art, Energie aufzunehmen, im Mittel gleich viel enthält. Die innere
Energie eines idealen Gases mit $f$ Freiheitsgraden ist deshalb
$$U = \\frac{f}{2}Nk_BT = \\frac{f}{2}nRT.$$
Der Satz gilt im Mittel über viele Moleküle; einzelne Moleküle haben mehr oder weniger. Und er gilt nur für
Freiheitsgrade, die bei der Temperatur angeregt werden können.
        `);
    }
}
