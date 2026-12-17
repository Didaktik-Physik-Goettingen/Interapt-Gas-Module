import { Component } from '@angular/core';
import { QuestionBlock } from '../../../shared/evaluation/question-block/question-block';
import { LearningPage } from '../learning-page';
import * as content from './k1-setup-content';
import * as questions from './k1-setup-questions';

@Component({
    selector: 'app-k1-setup',
    imports: [QuestionBlock],
    templateUrl: './k1-setup.html',
    styleUrl: '../learning-page.css',
})
export class K1Setup extends LearningPage {
    readonly moduleId = 'k1-setup-module';
    readonly pageCount = 2;
    readonly back = { route: '/decision/dec-experiment', label: 'Zurück zur Wahl des Versuchs' };
    readonly forward = { route: '/learning/k2-ruechardt', label: 'Weiter zu Teil A' };
    protected readonly content = content;
    readonly questions = questions;
    readonly q = questions;
}
