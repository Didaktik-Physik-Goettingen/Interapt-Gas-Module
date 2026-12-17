import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './s1-ideal-gas-content';
import * as questions from './s1-ideal-gas-questions';

@Component({
    selector: 'app-s1-ideal-gas',
    imports: [QuestionBlock, GasSim],
    templateUrl: './s1-ideal-gas.html',
    styleUrl: '../learning-page.css',
})
export class S1IdealGas extends LearningPage {
    readonly moduleId = 's1-ideal-gas-module';
    readonly pageCount = 3;
    readonly back = { route: '/decision/dec-s-basics', label: 'Zurück zur Entscheidung' };
    readonly forward = { route: '/learning/s2-energy', label: 'Weiter zu „Wohin geht die Energie?“' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    /** the number question's reference: n = pV/(RT) for 10 L at 20 °C and 1013 hPa */
    readonly amount = 101_300 * 0.010 / (8.314462618 * 293.15);

    /** the embed whose gate releases each sub-page's "Weiter" */
    readonly embeds = ['sim-box', null, null];
}
