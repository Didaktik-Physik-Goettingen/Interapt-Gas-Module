import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './k2-ruechardt-content';
import * as questions from './k2-ruechardt-questions';

@Component({
    selector: 'app-k2-ruechardt',
    imports: [QuestionBlock, GasSim],
    templateUrl: './k2-ruechardt.html',
    styleUrl: '../learning-page.css',
})
export class K2Ruechardt extends LearningPage {
    readonly moduleId = 'k2-ruechardt-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/k1-setup', page: '2', label: 'Zurück zum Versuchsaufbau' };
    readonly forward = { route: '/learning/k3-clement', label: 'Weiter zu Teil B' };
    override readonly effortUnit = 'k2-ruechardt';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    /** the number question's reference: Gl. 6.15 with p = b + mg/A */
    readonly kappa = (() => {
        const m = 0.010, V = 1.0e-3, d = 0.010, b = 101_300, T = 0.668;
        const p = b + m * 9.81 / (Math.PI * d * d / 4);
        return 64 * m * V / (T * T * p * d ** 4);
    })();

    readonly embeds = ['sim-gas-spring', null, 'sim-ruechardt'];
}
