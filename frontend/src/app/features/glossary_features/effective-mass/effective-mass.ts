import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-effective-mass',
    standalone: true,
    templateUrl: './effective-mass.html',
    styleUrl: './effective-mass.css',
})
export class EffectiveMass extends GlossaryBase {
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
$m_\\text{eff} = m + m_L$: die Masse des Schwingkörpers und der mitschwingenden Luftsäule.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
In der Schwingungsdauer $T = 2\\pi\\sqrt{m/D}$ steht die Masse, die tatsächlich beschleunigt wird. Beim Versuch nach
Rüchardt bewegt sich mit dem Schwingkörper auch das Gas im Rohr hin und her. Seine Masse $m_L$ ist klein gegen die des
Körpers, macht die schwingende Masse aber etwas größer: $m_\\text{eff} = m + m_L$.
        `);
    }
}
