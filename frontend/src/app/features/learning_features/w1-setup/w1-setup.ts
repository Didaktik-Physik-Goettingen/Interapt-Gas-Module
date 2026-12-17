import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './w1-setup-content';
import * as questions from './w1-setup-questions';

@Component({
    selector: 'app-w1-setup',
    imports: [QuestionBlock],
    templateUrl: './w1-setup.html',
    styleUrl: '../learning-page.css',
})
export class W1Setup extends LearningPage {
    readonly moduleId = 'w1-setup-module';
    readonly pageCount = 2;
    readonly back = { route: '/decision/dec-experiment', label: 'Zurück zur Wahl des Versuchs' };
    readonly forward = { route: '/learning/w2-thermometer', label: 'Weiter zum Gasthermometer' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
