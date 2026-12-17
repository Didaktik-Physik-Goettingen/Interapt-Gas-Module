/// <reference types="node" />
// Generic port of the Pohl module's question checks: templates, report registry
// and question files must agree, and feedback must follow the module's conventions.
// Add each new learning page to PAGES.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as s1IdealGasQuestions from './s1-ideal-gas/s1-ideal-gas-questions';
import * as s2EnergyQuestions from './s2-energy/s2-energy-questions';
import * as w1SetupQuestions from './w1-setup/w1-setup-questions';
import * as w2ThermometerQuestions from './w2-thermometer/w2-thermometer-questions';
import * as w3HeatQuestions from './w3-heat/w3-heat-questions';
import * as w4MeasurementQuestions from './w4-measurement/w4-measurement-questions';
import * as k1SetupQuestions from './k1-setup/k1-setup-questions';
import * as k2RuechardtQuestions from './k2-ruechardt/k2-ruechardt-questions';
import * as k3ClementQuestions from './k3-clement/k3-clement-questions';
import * as k4MeasurementQuestions from './k4-measurement/k4-measurement-questions';
import * as s1IdealGasContent from './s1-ideal-gas/s1-ideal-gas-content';
import * as s2EnergyContent from './s2-energy/s2-energy-content';
import * as w1SetupContent from './w1-setup/w1-setup-content';
import * as w2ThermometerContent from './w2-thermometer/w2-thermometer-content';
import * as w3HeatContent from './w3-heat/w3-heat-content';
import * as w4MeasurementContent from './w4-measurement/w4-measurement-content';
import * as k1SetupContent from './k1-setup/k1-setup-content';
import * as k2RuechardtContent from './k2-ruechardt/k2-ruechardt-content';
import * as k3ClementContent from './k3-clement/k3-clement-content';
import * as k4MeasurementContent from './k4-measurement/k4-measurement-content';
import { PAGE_REGISTRY } from '../../core/services/learning-report-registry';
import { AdaptiveAnswerHint, AnyQuestion, LabelingQuestion, NumericQuestion, SingleChoiceQuestion } from '../../shared/evaluation/question.types';
import { GLOSSARY_TERMS } from '../glossary/glossary-terms';
import { SingleChoice } from '../../shared/evaluation/single-choice/single-choice';
import { ResultsTracking } from '../../core/services/results-tracking';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import katex from 'katex';
import { buildSelectionErrorMessage } from '../../shared/evaluation/multiple-choice-feedback';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASTWithSource, parseTemplate, TmplAstElement, TmplAstIfBlock, TmplAstNode } from '@angular/compiler';

type FeedbackQuestion = Extract<AnyQuestion, { correctAnswers: string[] }>;

type ChoiceQuestion = Exclude<AnyQuestion, LabelingQuestion | NumericQuestion>;

function isFeedbackQuestion(question: AnyQuestion): question is FeedbackQuestion {
    return 'correctAnswers' in question;
}

function isLabelingQuestion(question: AnyQuestion): question is LabelingQuestion {
    return 'correctLabels' in question;
}

function isNumericQuestion(question: AnyQuestion): question is NumericQuestion {
    return 'tolerance' in question;
}

const PAGES: { directory: string; prefix: string; questions: Record<string, AnyQuestion> }[] = [
    { directory: 's1-ideal-gas', prefix: 's1-ideal-gas-', questions: s1IdealGasQuestions },
    { directory: 's2-energy', prefix: 's2-energy-', questions: s2EnergyQuestions },
    { directory: 'w1-setup', prefix: 'w1-setup-', questions: w1SetupQuestions },
    { directory: 'w2-thermometer', prefix: 'w2-thermometer-', questions: w2ThermometerQuestions },
    { directory: 'w3-heat', prefix: 'w3-heat-', questions: w3HeatQuestions },
    { directory: 'w4-measurement', prefix: 'w4-measurement-', questions: w4MeasurementQuestions },
    { directory: 'k1-setup', prefix: 'k1-setup-', questions: k1SetupQuestions },
    { directory: 'k2-ruechardt', prefix: 'k2-ruechardt-', questions: k2RuechardtQuestions },
    { directory: 'k3-clement', prefix: 'k3-clement-', questions: k3ClementQuestions },
    { directory: 'k4-measurement', prefix: 'k4-measurement-', questions: k4MeasurementQuestions },
];

const CONTENT: Record<string, string>[] = [s1IdealGasContent, s2EnergyContent, w1SetupContent, w2ThermometerContent, w3HeatContent, w4MeasurementContent, k1SetupContent, k2RuechardtContent, k3ClementContent, k4MeasurementContent];

const definitions = PAGES.flatMap(page => Object.values(page.questions));
const registryIds = PAGE_REGISTRY.flatMap(page => page.blocks)
    .filter(block => block.type === 'question').map(block => block.questionId);
const multipleChoiceQuestions = definitions.filter(isFeedbackQuestion);
const choiceQuestions = definitions.filter((q): q is ChoiceQuestion => !isLabelingQuestion(q) && !isNumericQuestion(q));
const numericQuestions = definitions.filter(isNumericQuestion);
const labelingQuestions = definitions.filter(isLabelingQuestion);

function templateQuestionIds(page: typeof PAGES[number]): string[] {
    const filename = join(process.cwd(), 'src/app/features/learning_features', page.directory, `${page.directory}.html`);
    const parsed = parseTemplate(readFileSync(filename, 'utf8'), filename);
    expect(parsed.errors).toBeNull();
    const ids: string[] = [];
    function visit(nodes: TmplAstNode[]) {
        for (const node of nodes) {
            if (node instanceof TmplAstIfBlock) {
                for (const branch of node.branches) {
                    const expression = branch.expression instanceof ASTWithSource ? branch.expression.source : '';
                    if (expression !== 'false') visit(branch.children);
                }
            } else if (node instanceof TmplAstElement) {
                const binding = node.inputs.find(input => input.name === 'questionId');
                if (binding) {
                    // 'q.question1.questionId' (or 'question1.questionId'): the question's export name
                    const parts = binding.value instanceof ASTWithSource ? binding.value.source?.split('.') ?? [] : [];
                    const name = parts[parts.length - 2] ?? '';
                    ids.push(page.questions[name].questionId);
                }
                visit(node.children);
            }
        }
    }
    visit(parsed.nodes);
    return ids;
}

describe('learning-question data', () => {
    it('uses unique, prefixed question IDs', () => {
        const ids = definitions.map(q => q.questionId);
        expect(new Set(ids).size).toBe(ids.length);
        for (const page of PAGES) {
            for (const q of Object.values(page.questions)) expect(q.questionId.startsWith(page.prefix)).toBe(true);
        }
    });

    it('shows every defined question exactly once in a template and in the report registry', () => {
        const templateIds = PAGES.flatMap(templateQuestionIds);
        expect(new Set(templateIds).size).toBe(templateIds.length);
        expect([...templateIds].sort()).toEqual(definitions.map(q => q.questionId).sort());
        expect([...registryIds].sort()).toEqual([...templateIds].sort());
    });

    it.each(labelingQuestions)('$questionId labels every marker, with a distractor and a hint per marker', question => {
        expect(question.correctLabels.length).toBeGreaterThan(1);
        expect(question.options.length).toBeGreaterThan(question.correctLabels.length);
        expect(new Set(question.options.map(o => o.value)).size).toBe(question.options.length);
        expect(question.correctLabels.every(v => question.options.some(o => o.value === v))).toBe(true);
        expect(question.markerFeedback.length).toBe(question.correctLabels.length);
        for (const hint of question.markerFeedback) {
            expect(hint.trim()).not.toBe('');
            expect(hint).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
        }
        // plain text in <option>: no TeX, no HTML, no combining arrows or Unicode sub-/superscripts (they render unreliably)
        for (const option of question.options) expect(option.label).not.toMatch(/[$<>\\⃐-⃿⁰-₟]/);
        expect(question.successMessage).not.toMatch(/Falsche Wahl|Versuchen Sie es nochmals|Völlig richtig|\b(?:du|dein|dich|dir)\b/i);
    });

    it.each(choiceQuestions)('$questionId has a nontrivial, valid answer set and formal feedback', question => {
        const correct = 'correctAnswers' in question ? question.correctAnswers : [question.correctAnswer];
        expect(correct.length).toBeGreaterThan(0);
        expect(correct.length).toBeLessThan(question.options.length);
        expect(new Set(correct).size).toBe(correct.length);
        expect(correct.every(value => question.options.some(option => option.value === value))).toBe(true);
        expect(question.successMessage).not.toMatch(/Falsche Wahl|Versuchen Sie es nochmals|Völlig richtig|\b(?:du|dein|dich|dir)\b/i);
        if ('correctAnswers' in question) {
            expect(question.incompleteMessage).toBe(question.incorrectMessage);
            expect(question.incorrectMessage).not.toMatch(/fehlt|falsch|richtige Antwort|noch nicht|Mindestens/i);
        } else {
            // single choice: one hint per wrong option
            expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
                question.options.map(o => o.value).filter(v => v !== question.correctAnswer).sort()
            );
        }
    });

    it.each(multipleChoiceQuestions)('$questionId has a short hint for every answer option', question => {
        expect(Object.keys(question.answerFeedback ?? {}).sort()).toEqual(
            question.options.map(option => option.value).sort()
        );
        for (const hint of Object.values(question.answerFeedback ?? {})) {
            for (const block of Array.isArray(hint) ? hint : [hint]) {
                const message = typeof block === 'string' ? block : block.message;
                expect(message.trim()).not.toBe('');
                expect(message.length).toBeLessThan(650);
                expect(message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
                expect(message).not.toMatch(/\bAntwort(?:möglichkeit)?\s*\d+/i);
            }
        }
    });

    it.each(multipleChoiceQuestions)(
        '$questionId composes every possible selection without repetition, omissions or untriggered concepts',
        question => {
            const concepts = new Map<string, AdaptiveAnswerHint>();
            const byAnswer = new Map<string, AdaptiveAnswerHint[]>();
            for (const [answer, feedback] of Object.entries(question.answerFeedback!)) {
                const hints = (Array.isArray(feedback) ? feedback : [feedback]).map(h =>
                    typeof h === 'string' ? { message: h } : h);
                byAnswer.set(answer, hints);
                for (const hint of hints) {
                    const id = hint.conceptId ?? hint.message;
                    if (concepts.has(id)) expect(hint).toEqual(concepts.get(id));
                    concepts.set(id, hint);
                }
            }
            for (let mask = 0; mask < 2 ** question.options.length; mask++) {
                const selected = question.options.filter((_, i) => mask & (1 << i)).map(o => o.value);
                const mismatches = question.options.filter(o =>
                    selected.includes(o.value) !== question.correctAnswers.includes(o.value));
                const correct = mismatches.length === 0;
                const message = buildSelectionErrorMessage(selected, question.correctAnswers,
                    correct ? question.successMessage! : question.incorrectMessage!, question.answerFeedback);
                if (!selected.length) {
                    expect(message).toBe('Bitte wählen Sie mindestens eine Antwort aus.');
                    continue;
                }
                if (correct) {
                    expect(message).toBe(`Anzahl der Fehler: 0.<br><br>${question.successMessage}`);
                    continue;
                }
                const triggered = new Set(mismatches.flatMap(o => byAnswer.get(o.value)!)
                    .map(h => h.conceptId ?? h.message));
                const ordered = [...triggered].map(id => concepts.get(id)!)
                    .sort((left, right) => (left.order ?? 0) - (right.order ?? 0));
                let lastPosition = -1;
                for (const hint of ordered) {
                    const position = message.indexOf(hint.message);
                    expect(position).toBeGreaterThan(lastPosition);
                    lastPosition = position;
                }
                expect(message.split('<br><br>').length - 1).toBeLessThanOrEqual(3);
                expect(message).not.toMatch(/answer\d|Antwort(?:möglichkeit)?\s*\d+/i);
                for (const [id, hint] of concepts) {
                    if (triggered.has(id)) expect(message.split(hint.message)).toHaveLength(2);
                    else expect(message).not.toContain(hint.message);
                }
                expect(message).toContain(`Anzahl der Fehler: ${mismatches.length}.`);
            }
        }
    );

    it.each(numericQuestions)('$questionId names its tolerance, its unit and the slips it explains', question => {
        expect(question.tolerance).toBeGreaterThan(0);
        expect(question.tolerance).toBeLessThan(0.15);
        expect(question.unitText).not.toMatch(/[<>$]/);
        expect(question.correctAnswerText).not.toMatch(/\d,\d|\de-?\d/);     // no number: it would be a readout of D
        for (const slip of question.slipHints ?? []) {
            expect(Math.abs(slip.factor - 1)).toBeGreaterThan(0.3);
            expect(slip.message).not.toMatch(/\b(?:richtig|falsch|korrekt)\b/i);
        }
    });

    // The module's rules (design_notes.md, section 2): the Auswertung's questions are prepared, not withheld (Carlo,
    // 2026-12-16), so there is no spoiler list; what is checked is the order of the pages and the notation.
    describe('page rules', () => {
        const template = (route: string) => readFileSync(join(process.cwd(), 'src/app/features/learning_features', route, `${route}.html`), 'utf8');

        it.each([
            ['s2-energy', 'question1', 'sim-dof'],
            ['s2-energy', 'question7', 'sim-piston'],
            ['k2-ruechardt', 'question1', 'sim-gas-spring'],
            ['k2-ruechardt', 'question7', 'sim-ruechardt'],
            ['k3-clement', 'question5', 'sim-bottle-3'],
            ['k3-clement', 'question9', 'sim-opening'],
        ])('%s asks %s (a prediction) before %s answers it', (route, question, preset) => {
            const t = template(route);
            expect(t.indexOf(`q.${question}.questionId`)).toBeGreaterThan(0);
            expect(t.indexOf(`q.${question}.questionId`)).toBeLessThan(t.indexOf(`presetId="${preset}"`));
        });

        it.each([
            ['w1-setup', 'question2', 'w1_setup/cylinder.svg'],
            ['k1-setup', 'question2', 'k1_setup/ruechardt.svg'],
        ])('%s shows the labelled figure only once %s (the labelling task) is solved', (route, question, figure) => {
            const t = template(route);
            const guard = t.indexOf(`@if (solved['${question}'])`);
            expect(guard).toBeGreaterThan(t.indexOf(`q.${question}.questionId`));
            expect(t.indexOf(figure)).toBeGreaterThan(guard);
        });

        it.each([
            ['w3-heat', 'question5', 'heatText3b'],
            ['w3-heat', 'question6', 'heatText3c'],
            ['k3-clement', 'question6', 'clementText3f'],
            ['k3-clement', 'question7', 'clementText3g'],
        ])('%s shows a derivation step only after %s, the question before it', (route, question, step) => {
            const t = template(route);
            const guard = t.indexOf(`solved['${question}']`);
            expect(guard).toBeGreaterThan(t.indexOf(`q.${question}.questionId`));
            expect(t.indexOf(`html['${step}']`)).toBeGreaterThan(guard);
        });

        it('uses T only for the period on the Rüchardt pages (decision D9): the temperature in words', () => {
            const strings: string[] = [];
            const collect = (v: unknown): void => {
                if (typeof v === 'string') strings.push(v);
                else if (v && typeof v === 'object') Object.values(v).forEach(collect);
            };
            collect(k2RuechardtContent);
            collect(k2RuechardtQuestions);
            for (const text of strings) {
                expect(text).not.toMatch(/nRT|Nk_B ?T|k_B ?T|T_0|\\Delta T|dT|T_\\text|\$T\$ in K/);
            }
        });

        it('links every glossary term it names to an existing entry', () => {
            const slugs = new Set(GLOSSARY_TERMS.map(t => t.slug));
            for (const content of CONTENT) {
                for (const text of Object.values(content)) {
                    for (const m of text.matchAll(/data-glossary="([^"]+)"/g)) expect(slugs.has(m[1])).toBe(true);
                }
            }
        });
    });

    it.each(definitions)('$questionId contains valid mathematical expressions', question => {
        function check(value: unknown): void {
            if (typeof value === 'string') {
                for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g)) {
                    expect(() => katex.renderToString(match[1] ?? match[2], { throwOnError: true })).not.toThrow();
                }
            } else if (Array.isArray(value)) value.forEach(check);
            else if (value && typeof value === 'object') Object.values(value).forEach(check);
        }
        check(question);
    });
});

describe('all single-choice learning questions in the rendered component', () => {
    let fixture: ComponentFixture<SingleChoice> | undefined;
    const tracking = { getQuestionResult: vi.fn(), trackQuestionResult: vi.fn() };
    beforeEach(async () => {
        tracking.getQuestionResult.mockReturnValue(undefined);
        tracking.trackQuestionResult.mockClear();
        await TestBed.configureTestingModule({
            imports: [SingleChoice], providers: [{ provide: ResultsTracking, useValue: tracking }]
        }).compileComponents();
        vi.useFakeTimers();
    });
    afterEach(() => {
        fixture?.destroy();
        vi.clearAllTimers();
        vi.useRealTimers();
    });
    it.each(definitions.filter((q): q is SingleChoiceQuestion => 'correctAnswer' in q))(
        '$questionId handles empty, every wrong option, success and success locking', question => {
            fixture = TestBed.createComponent(SingleChoice);
            for (const [name, value] of Object.entries(question)) fixture.componentRef.setInput(name, value);
            fixture.detectChanges();
            const component = fixture.componentInstance;
            const displayed = () => {
                fixture!.changeDetectorRef.markForCheck();
                fixture!.detectChanges();
                return fixture!.nativeElement.querySelector('.evaluation-result').textContent.trim();
            };
            component.evaluateAnswer();
            expect(component.resultMessage.toString()).toContain('Bitte wählen Sie eine Antwort aus.');
            for (const option of question.options.filter(o => o.value !== question.correctAnswer)) {
                const radio = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === option.value)!;
                radio.click();
                component.evaluateAnswer();
                expect(component.isCorrect).toBe(false);
                expect(displayed()).toBe(question.answerFeedback![option.value]);
            }
            const correct = [...fixture.nativeElement.querySelectorAll('input')].find(input => input.value === question.correctAnswer)!;
            correct.click();
            component.evaluateAnswer();
            expect(component.isCorrect).toBe(true);
            expect(displayed()).toBe(question.successMessage);
            const count = tracking.trackQuestionResult.mock.calls.length;
            component.evaluateAnswer();
            expect(tracking.trackQuestionResult).toHaveBeenCalledTimes(count);
        }
    );
});
