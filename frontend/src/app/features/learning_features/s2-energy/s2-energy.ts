import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './s2-energy-content';
import * as questions from './s2-energy-questions';

@Component({
    selector: 'app-s2-energy',
    imports: [QuestionBlock, GasSim],
    templateUrl: './s2-energy.html',
    styleUrl: '../learning-page.css',
})
export class S2Energy extends LearningPage {
    readonly moduleId = 's2-energy-module';
    readonly pageCount = 4;
    readonly back = { route: '/learning/s1-ideal-gas', page: '3', label: 'Zurück zum idealen Gas' };
    readonly forward = { route: '/decision/dec-experiment', label: 'Weiter zur Wahl Ihres Versuchs' };
    // S1 and S2 are one unit, asked here (the plan's section 5: as in the magnetism plan, so the pair modules compare)
    override readonly effortUnit = 's2-energy';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    readonly embeds = ['sim-dof', null, 'sim-piston', 'sim-piston-f'];
}
