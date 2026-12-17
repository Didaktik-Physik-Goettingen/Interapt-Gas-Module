import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DevModeService } from '../../../core/services/dev-mode';
import { STRAND_START, Strand, StrandService } from '../../../core/services/strand';



// „Ihr Versuch“ (the plan's section 4): students do one of 5 and 6; the card they choose first is their strand, and
// the page visits record which one it is. The other card opens once the own strand's Anleitung was visited.
@Component({
    selector: 'app-dec-experiment',
    imports: [],
    templateUrl: './dec-experiment.html',
})
export class DecExperiment {
    constructor(public router: Router, public devMode: DevModeService, public strands: StrandService) {}

    canEnter(strand: Strand): boolean {
        return this.devMode.isEnabled || this.strands.canEnter(strand);
    }

    isOwn(strand: Strand): boolean {
        return this.strands.own() === strand;
    }

    choose(strand: Strand) {
        if (!this.canEnter(strand)) return;
        this.strands.choose(strand);
        this.router.navigate([STRAND_START[strand]]);
    }

    goBack() {
        this.router.navigate(['/learning/s2-energy'], { queryParams: { page: '4' } });
    }
}
