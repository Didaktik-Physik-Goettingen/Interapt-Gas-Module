import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-self-control',
    standalone: true,
    templateUrl: './self-control.html',
    styleUrl: './self-control.css',
})
export class SelfControl extends GlossaryBase {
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
Der Schwingkörper steuert den Gasausfluss durch den Schlitz selbst, im Takt seiner Schwingung.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Ein kleiner, gleichmäßiger Gasstrom fließt in den Kolben, etwas mehr, als am Körper vorbei entweicht. Solange der
Körper den Schlitz im Rohr bedeckt, steigt der Druck unter ihm und schiebt ihn nach oben. Steht er über dem Schlitz,
entweicht dort Gas, der Druck fällt, und er fällt zurück.<br><br>
So erhält der Körper in jeder Periode etwas Energie, genau so viel, wie Reibung und Leck ihm nehmen, und die Schwingung
bleibt gleichmäßig. Eine solche selbsterregte Schwingung hält auch die Hemmung einer Pendeluhr in Gang.
        `);
    }
}
