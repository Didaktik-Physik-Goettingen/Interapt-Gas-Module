import { Injectable } from '@angular/core';
import { ResultsTracking } from './results-tracking';
import { TestTracking } from './test-tracking';
import { Analytics } from './analytics';
import { Mark, Marks } from './marks';



export interface SummaryPageVisit {
    page: string;
    label: string;
    durationSeconds: number;
}

export interface SummaryQuestion {
    moduleId: string;
    moduleLabel: string;
    questionId: string;
    questionText: string;
    selectedAnswerTexts: string[];
    correctAnswerTexts: string[];
    isCorrect: boolean;
    attemptCount: number;
}

export interface SummaryTestQuestion {
    questionId: string;
    questionInstruction: string;
    questionText: string;
    userAnswerTexts: string[];
    correctAnswerTexts: string[];
    isCorrect: boolean;
    pointsAwarded: number;
    maxPoints: number;
}

export interface SummaryTestResult {
    testId: string;
    testLabel: string;
    pointsEarned: number;
    maxPoints: number;
    percentageScore: number;
    questions: SummaryTestQuestion[];
}

// the student's marks of one (sub-)page, in the order of the text
export interface SummaryMarkGroup {
    label: string;
    marks: Mark[];
}

/** a virtual run's readings as the report prints them */
export interface RunTable {
    columns: string[];
    rows: string[][];
}

export interface SummaryData {
    sessionId: string;
    generatedAt: string;
    pageVisits: SummaryPageVisit[];
    learningQuestions: SummaryQuestion[];
    tests: SummaryTestResult[];
    marks: SummaryMarkGroup[];
    runTables?: Record<string, RunTable>;   // the virtual runs' readings, for the report
}



@Injectable({
    providedIn: 'root'
})
export class SummaryService {
    private readonly MODULE_LABELS: Record<string, string> = {
        's1-ideal-gas-module':                  '[1] Das ideale Gas',
        's2-energy-module':                     '[2] Wohin geht die Energie?',
        'w1-setup-module':                      '[5-3] Versuchsaufbau 5',
        'w2-thermometer-module':                '[5-4] Teil A: Das Gasthermometer',
        'w3-heat-module':                       '[5-5] Teil B: Wärme aus dem Kondensator',
        'w4-measurement-module':                '[5] Messstrategie 5',
        'k1-setup-module':                      '[6-3] Versuchsaufbau 6',
        'k2-ruechardt-module':                  '[6-4] Teil A: Rüchardt',
        'k3-clement-module':                    '[6-5] Teil B: Clément-Desormes',
        'k4-measurement-module':                '[6] Messstrategie 6',
    };

    private readonly TEST_LABELS: Record<string, string> = {
        's-basics-test':                        'Test: Grundlagen',
    };

    private readonly PAGE_TOTALS: Record<string, number> = {
        '/learning/s1-ideal-gas':               3,
        '/learning/s2-energy':                  4,
        '/learning/w1-setup':                   2,
        '/learning/w2-thermometer':             3,
        '/learning/w3-heat':                    3,
        '/learning/w4-measurement':             2,
        '/learning/k1-setup':                   2,
        '/learning/k2-ruechardt':               3,
        '/learning/k3-clement':                 4,
        '/learning/k4-measurement':             2,
    };

    // no chapter spans two routes here
    private readonly PAGE_OFFSETS: Record<string, number> = {};

    // in the module's order: the marks and the report follow it
    private readonly PAGE_LABELS: Record<string, string> = {
        '/':                                    'Startseite: Ideale Gase',
        '/decision/dec-s-basics':               '[Dec] Einstieg: Lernmodul oder Test',
        '/learning/s1-ideal-gas':               '[1] Das ideale Gas',
        '/learning/s2-energy':                  '[2] Wohin geht die Energie?',
        '/test/test-s-basics':                  '[Test] Grundlagen',
        '/decision/dec-experiment':             '[Dec] Ihr Versuch',
        '/learning/w1-setup':                   '[5-3] Versuchsaufbau 5',
        '/learning/w2-thermometer':             '[5-4] Teil A: Das Gasthermometer',
        '/learning/w3-heat':                    '[5-5] Teil B: Wärme aus dem Kondensator',
        '/learning/w4-measurement':             '[5] Messstrategie 5',
        '/target/tar-5':                        '[Tar] Anleitung 5',
        '/learning/k1-setup':                   '[6-3] Versuchsaufbau 6',
        '/learning/k2-ruechardt':               '[6-4] Teil A: Rüchardt',
        '/learning/k3-clement':                 '[6-5] Teil B: Clément-Desormes',
        '/learning/k4-measurement':             '[6] Messstrategie 6',
        '/target/tar-6':                        '[Tar] Anleitung 6',
    };

    constructor(
        private resultsTracking: ResultsTracking,
        private testTracking: TestTracking,
        private analytics: Analytics,
        private marksService: Marks,
    ) {}


    // '[3] Ficksche Gesetze (2/4)'; the page number as the nav counts it
    pageLabel(route: string, page: string | null): string {
        const pageNum = page ?? (this.PAGE_TOTALS[route] !== undefined ? '1' : null);
        const baseLabel = this.PAGE_LABELS[route] ?? route;
        const total = pageNum ? (this.PAGE_TOTALS[route] ?? null) : null;
        const shownPage = Number(pageNum) + (this.PAGE_OFFSETS[route] ?? 0);
        return pageNum && total ? `${baseLabel} (${shownPage}/${total})` : baseLabel;
    }


    // The marks by page, in the module's order (PAGE_LABELS), and on a page in the order of the text.
    markGroups(marks: Mark[] = this.marksService.list()): SummaryMarkGroup[] {
        const routes = Object.keys(this.PAGE_LABELS);
        const order = (m: Mark) => {
            const r = routes.indexOf(m.route);
            const shownPage = Number(m.page ?? '1') + (this.PAGE_OFFSETS[m.route] ?? 0);
            return [r < 0 ? routes.length : r, shownPage, m.anchor.pos];
        };
        const sorted = [...marks].sort((a, b) => {
            const oa = order(a), ob = order(b);
            return oa[0] - ob[0] || oa[1] - ob[1] || oa[2] - ob[2] || a.route.localeCompare(b.route);
        });
        const groups: SummaryMarkGroup[] = [];
        for (const mark of sorted) {
            const label = this.pageLabel(mark.route, mark.page);
            const last = groups[groups.length - 1];
            if (last?.label === label) last.marks.push(mark);
            else groups.push({ label, marks: [mark] });
        }
        return groups;
    }

    getSummaryData(): SummaryData {
        const sessionData = this.analytics.getSessionData();

        const pageVisits: SummaryPageVisit[] = sessionData.visits
            .filter(v => v.duration_s !== undefined && v.duration_s > 2 && !v.page.startsWith('/target/'))
            .map(v => {
                const qIdx = v.page.indexOf('?');
                const basePath = qIdx >= 0 ? v.page.slice(0, qIdx) : v.page;
                const params = qIdx >= 0 ? new URLSearchParams(v.page.slice(qIdx + 1)) : null;
                const label = this.pageLabel(basePath, params?.get('page') ?? null);
                return { page: v.page, label, durationSeconds: Math.round(v.duration_s!) };
            });

        const learningQuestions: SummaryQuestion[] = [];
        for (const module of this.resultsTracking.getSessionResults()) {
            const moduleLabel = this.MODULE_LABELS[module.moduleId] ?? module.moduleId;
            for (const q of module.results) {
                learningQuestions.push({
                    moduleId:            module.moduleId,
                    moduleLabel,
                    questionId:          q.questionId,
                    questionText:        q.questionText ?? q.questionId,
                    selectedAnswerTexts: q.selectedAnswerTexts ?? q.selectedAnswers,
                    correctAnswerTexts:  q.correctAnswerTexts ?? q.correctAnswers,
                    isCorrect:           q.isCorrect,
                    attemptCount:        q.attemptCount,
                });
            }
        }

        const tests: SummaryTestResult[] = this.testTracking.getSessionTests().map(t => ({
            testId:          t.testId,
            testLabel:       this.TEST_LABELS[t.testId] ?? t.testId,
            pointsEarned:    t.pointsEarned,
            maxPoints:       t.maxPoints,
            percentageScore: t.percentageScore ?? (t.maxPoints > 0 ? (t.pointsEarned / t.maxPoints) * 100 : 0),
            questions:       t.results.map(r => ({
                questionId:          r.questionId,
                questionInstruction: r.questionInstruction ?? r.questionId,
                questionText:        r.questionText ?? r.questionInstruction ?? r.questionId,
                userAnswerTexts:     r.userAnswerTexts ?? [],
                correctAnswerTexts:  r.correctAnswerTexts ?? [],
                isCorrect:           r.isCorrect,
                pointsAwarded:       r.pointsAwarded,
                maxPoints:           r.maxPoints,
            })),
        }));

        return {
            sessionId:         sessionData.sessionId,
            generatedAt:       new Date().toISOString(),
            pageVisits,
            learningQuestions,
            tests,
            marks:             this.markGroups(),
        };
    }
}
