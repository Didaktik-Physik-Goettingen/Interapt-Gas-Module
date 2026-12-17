import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { GasSim } from '../../../shared/gas-sim/gas-sim';
import { LearningPage } from '../learning-page';
import * as content from './k4-measurement-content';
import * as questions from './k4-measurement-questions';

@Component({
    selector: 'app-k4-measurement',
    imports: [QuestionBlock, GasSim],
    templateUrl: './k4-measurement.html',
    styleUrl: '../learning-page.css',
})
export class K4Measurement extends LearningPage {
    readonly moduleId = 'k4-measurement-module';
    readonly pageCount = 2;
    readonly back = { route: '/learning/k3-clement', page: '4', label: 'Zurück zu Teil B' };
    readonly forward = { route: '/target/tar-6', label: 'Weiter zur Anleitung' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
