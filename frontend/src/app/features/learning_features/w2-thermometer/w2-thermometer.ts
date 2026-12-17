import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './w2-thermometer-content';
import * as questions from './w2-thermometer-questions';

@Component({
    selector: 'app-w2-thermometer',
    imports: [QuestionBlock, GasSim],
    templateUrl: './w2-thermometer.html',
    styleUrl: '../learning-page.css',
})
export class W2Thermometer extends LearningPage {
    readonly moduleId = 'w2-thermometer-module';
    readonly pageCount = 3;
    readonly back = { route: '/learning/w1-setup', page: '2', label: 'Zurück zum Versuchsaufbau' };
    readonly forward = { route: '/learning/w3-heat', label: 'Weiter zu Teil B' };
    override readonly effortUnit = 'w2-thermometer';
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;

    /** the number question's reference: ϑ₀ = −a/b */
    readonly zero = -1013 / 3.70;

    readonly embeds = ['sim-thermometer', null, 'sim-thermometer-2'];
}
