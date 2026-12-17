import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './k3-clement-content';
import * as questions from './k3-clement-questions';

@Component({
    selector: 'app-k3-clement',
    imports: [QuestionBlock, GasSim],
    templateUrl: './k3-clement.html',
    styleUrl: '../learning-page.css',
})
export class K3Clement extends LearningPage {
    readonly moduleId = 'k3-clement-module';
    readonly pageCount = 4;
    readonly back = { route: '/learning/k2-ruechardt', page: '3', label: 'Zurück zu Teil A' };
    readonly forward = { route: '/learning/k4-measurement', label: 'Weiter zur Messstrategie' };
    override readonly effortUnit = 'k3-clement';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    /** the number question's reference: Gl. 6.16 */
    readonly kappa = 16.6 / (16.6 - 4.7);

    readonly embeds = ['sim-bottle', 'sim-bottle-2', 'sim-bottle-3', 'sim-opening'];
}
