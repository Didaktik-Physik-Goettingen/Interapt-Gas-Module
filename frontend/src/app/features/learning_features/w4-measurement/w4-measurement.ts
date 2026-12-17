import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './w4-measurement-content';
import * as questions from './w4-measurement-questions';

@Component({
    selector: 'app-w4-measurement',
    imports: [QuestionBlock, GasSim],
    templateUrl: './w4-measurement.html',
    styleUrl: '../learning-page.css',
})
export class W4Measurement extends LearningPage {
    readonly moduleId = 'w4-measurement-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/w3-heat', page: '3', label: 'Zurück zu Teil B' };
    readonly forward = { route: '/target/tar-5', label: 'Weiter zur Anleitung' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
