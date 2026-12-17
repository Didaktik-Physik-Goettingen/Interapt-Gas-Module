import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-gas-thermometer',
    standalone: true,
    templateUrl: './gas-thermometer.html',
    styleUrl: './gas-thermometer.css',
})
export class GasThermometer extends GlossaryBase {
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
Ein Gefäß mit einer festen Gasmenge bei konstantem Volumen, dessen Druck die Temperatur anzeigt: $p \\propto T$.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Weil bei konstantem Volumen $p = nRT/V$ gilt, ist der Druck ein Maß für die absolute Temperatur, unabhängig vom Gas,
solange es sich ideal verhält. Das Volumen muss dabei wirklich konstant bleiben; der Druck wird mit einem Manometer
gemessen, das dem Gas keinen zusätzlichen Platz gibt.<br><br>
Bei Versuch 5 heißt es Jollysches Luftthermometer: eine Metallkugel mit Luft in einem Wasserbad.
        `);
    }
}
