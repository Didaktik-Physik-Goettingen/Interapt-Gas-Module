import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TestTracking } from '../../../core/services/test-tracking';
import { DevModeService } from '../../../core/services/dev-mode';
import { ENTRY_TEST_ID } from '../../../core/services/study-aids-lock';
import { TestSingleChoice } from '../../../shared/test/single-choice/single-choice';
import { TestMultipleChoice } from '../../../shared/test/multiple-choice/multiple-choice';
import { EndPage } from '../../../shared/test/end-page/end-page';
import { TEST_QUESTIONS, TestQuestion } from './test-s-basics-questions';



declare global {
    interface Window { MathJax: any; }
}

const PASS = 80;



// The entry test (Pohl's tests, written once for a list of questions): one question per sub-page, the result on
// page 6. Each question can be submitted once; the nav and the study aids stay locked until all five are (StudyAidsLock).
@Component({
    selector: 'app-test-s-basics',
    imports: [TestSingleChoice, TestMultipleChoice, EndPage],
    templateUrl: './test-s-basics.html',
})
export class TestSBasics implements OnInit, OnDestroy {
    readonly questions = TEST_QUESTIONS;
    readonly testId = ENTRY_TEST_ID;
    readonly total = TEST_QUESTIONS.length;
    page = 1;
    submitted: boolean[] = TEST_QUESTIONS.map(() => false);

    readonly thresholds = [
        {
            minPercentage: 0, maxPercentage: PASS - 0.001, level: 'low' as const,
            message: 'Für die Abkürzung reicht es noch nicht. Sie werden zurück zur Entscheidungsseite geleitet und erarbeiten die <b>Grundlagen im Lernmodul</b>.',
            continueLink: '/decision/dec-s-basics', continueLinkText: 'Zurück zur Entscheidungsseite',
        },
        {
            minPercentage: PASS, maxPercentage: 100, level: 'high' as const,
            message: 'Sie kennen die Grundlagen. Weiter geht es mit der <b>Wahl Ihres Versuchs</b>.',
            continueLink: '/decision/dec-experiment', continueLinkText: 'Weiter zur Wahl Ihres Versuchs',
        },
    ];
    continueLink = '/decision/dec-s-basics';
    continueLinkText = 'Weiter';

    private mathJaxTimeout: ReturnType<typeof setTimeout> | null = null;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private testTracking: TestTracking,
        public devMode: DevModeService,
        @Inject(PLATFORM_ID) private platformId: Object,
    ) {}

    ngOnInit() {
        const n = Number(this.route.snapshot.queryParamMap.get('page'));
        if (Number.isInteger(n) && n >= 1 && n <= this.total + 1) this.page = n;
        this.testTracking.startTest(this.testId, this.total, this.questions.reduce((s, q) => s + q.maxPoints, 0));
        this.submitted = this.questions.map(q => this.testTracking.isQuestionAnswered(q.questionId));
        this.renderMath();
    }

    ngOnDestroy() {
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.testTracking.endTest();
    }

    get current(): TestQuestion | null {
        return this.questions[this.page - 1] ?? null;
    }

    get isResult(): boolean {
        return this.page === this.total + 1;
    }

    get allSubmitted(): boolean {
        return this.submitted.every(Boolean);
    }

    onSubmit(index: number, result: { isCorrect: boolean; userAnswer: string | string[]; pointsAwarded: number }) {
        this.submitted[index] = true;
        const q = this.questions[index];
        if (this.testTracking.isQuestionAnswered(q.questionId)) return;
        const label = (v: string) => q.options.find(o => o.value === v)?.label ?? v;
        const userAnswers = Array.isArray(result.userAnswer) ? result.userAnswer : [result.userAnswer];
        const correct = q.kind === 'single' ? [q.correctAnswer] : q.correctAnswers;
        this.testTracking.trackQuestionResult(
            q.questionId, result.isCorrect, result.userAnswer, q.kind === 'single' ? q.correctAnswer : q.correctAnswers,
            result.pointsAwarded, q.maxPoints,
            { questionText: q.question, questionInstruction: q.questionInstruction, userAnswerTexts: userAnswers.map(label), correctAnswerTexts: correct.map(label) },
        );
    }

    onResults(results: { continueLink: string; continueLinkText: string }) {
        this.continueLink = results.continueLink;
        this.continueLinkText = results.continueLinkText;
    }

    private show(n: number) {
        if (isPlatformBrowser(this.platformId)) window.scrollTo({ top: 0, behavior: 'smooth' });
        this.page = n;
        this.router.navigate([], { relativeTo: this.route, queryParams: { page: String(n) }, replaceUrl: true });
        this.renderMath();
    }

    goBack() {
        if (this.page > 1) this.show(this.page - 1);
        else this.router.navigate(['/decision/dec-s-basics']);
    }

    goForward() {
        if (this.isResult) {
            this.router.navigate([this.continueLink]);
            return;
        }
        if (this.page === this.total && !this.allSubmitted) return;
        this.show(this.page + 1);
    }

    renderMath() {
        if (!isPlatformBrowser(this.platformId)) return;
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.mathJaxTimeout = setTimeout(() => {
            this.mathJaxTimeout = null;
            if (window.MathJax?.typesetPromise) window.MathJax.typesetPromise();
        }, 100);
    }
}
