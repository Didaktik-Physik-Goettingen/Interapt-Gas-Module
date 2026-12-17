import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './w3-heat-content';
import * as questions from './w3-heat-questions';

@Component({
    selector: 'app-w3-heat',
    imports: [QuestionBlock, GasSim],
    templateUrl: './w3-heat.html',
    styleUrl: '../learning-page.css',
})
export class W3Heat extends LearningPage {
    readonly moduleId = 'w3-heat-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/w2-thermometer', page: '3', label: 'Zurück zum Gasthermometer' };
    readonly forward = { route: '/learning/w4-measurement', label: 'Weiter zur Messstrategie' };
    override readonly effortUnit = 'w3-heat';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    // the number questions' references
    readonly energy = 0.5 * 10e-6 * 300 ** 2;
    readonly deltaV = Math.PI * 2.0 ** 2 * 9.2 ** 2 / (2.0 ** 2 + 9.2 ** 2) * 20;
    readonly fromSlope = 2 / (0.0025 * 140);

    readonly embeds = [null, 'sim-pulse', null];
}
