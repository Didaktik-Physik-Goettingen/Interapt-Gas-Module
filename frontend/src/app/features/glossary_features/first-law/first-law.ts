import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { GlossaryBase } from '../glossary-base';



@Component({
    selector: 'app-first-law',
    standalone: true,
    templateUrl: './first-law.html',
    styleUrl: './first-law.css',
})
export class FirstLaw extends GlossaryBase {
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
$dQ = dU + dW = dU + p\\,dV$: Wärme, innere Energie und Arbeit in einer Bilanz.
        `);

        this.bodyText = this.sanitizer.bypassSecurityTrustHtml(`
Die einem System zugeführte Wärme $dQ$ erhöht seine innere Energie $dU$; was das System als Arbeit $dW = p\\,dV$
abgibt, fehlt dabei. Gezählt wird so wie im Skript: $dW > 0$, wenn das Gas sich ausdehnt und Arbeit verrichtet.<br><br>
Bei konstantem Volumen geht die ganze Wärme in die innere Energie, bei konstantem Druck ein Teil in Arbeit. Daraus
folgt $c_p - c_V = R$ für ideale Gase. Ohne Wärmeaustausch (adiabatisch) bleibt $dU = -p\\,dV$.
        `);
    }
}
