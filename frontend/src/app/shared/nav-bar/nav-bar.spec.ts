import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';
import { DevModeService } from '../../core/services/dev-mode';
import { VisitedPages } from '../../core/services/visited-pages';
import { TestTracking } from '../../core/services/test-tracking';
import { StrandService, Strand } from '../../core/services/strand';
import { NavBar } from './nav-bar';

@Component({ template: '' })
class EmptyPage {}

// inside a parent, as in the app: the host bindings of a fixture's root component aren't refreshed
@Component({ imports: [NavBar], template: '<app-nav-bar></app-nav-bar>' })
class Parent {}

describe('NavBar', () => {
    let fixture: ComponentFixture<Parent>;
    let router: Router;
    let devMode: { isEnabled: boolean };
    let visited: Set<string>;
    let own: Strand | null;
    let testFinished: boolean;

    const rows = () => [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    const row = (label: string): HTMLButtonElement => {
        const found = rows().find(button => button.textContent!.includes(label));
        if (!found) throw new Error(`no row "${label}"`);
        return found;
    };
    const hasRow = (label: string) => rows().some(button => button.textContent!.includes(label));
    const text = () => (fixture.nativeElement as HTMLElement).textContent ?? '';

    const openAt = async (url: string) => {
        await router.navigateByUrl(url);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
    };

    beforeEach(() => {
        devMode = { isEnabled: false };
        own = null;
        testFinished = false;
        visited = new Set(['/|1', '/decision/dec-s-basics|1', '/learning/s1-ideal-gas|1', '/learning/s1-ideal-gas|2']);
        TestBed.configureTestingModule({
            imports: [NavBar],
            providers: [
                provideRouter([{ path: '**', component: EmptyPage }]),
                { provide: DevModeService, useValue: devMode },
                { provide: VisitedPages, useValue: { has: (path: string, page = '1') => visited.has(`${path}|${page}`) } },
                { provide: TestTracking, useValue: { isTestFinished: () => testFinished } },
                {
                    provide: StrandService, useValue: {
                        own: () => own,
                        otherOpen: () => !!own && visited.has(own === 'W' ? '/target/tar-5|1' : '/target/tar-6|1'),
                    },
                },
            ]
        });
        router = TestBed.inject(Router);
        fixture = TestBed.createComponent(Parent);
    });

    it('shows the shared entry and no strand before the choice', async () => {
        await openAt('/learning/s1-ideal-gas?page=2');
        expect(hasRow('Das ideale Gas')).toBe(true);
        expect(hasRow('Ihr Versuch')).toBe(true);
        expect(hasRow('Versuchsaufbau 5')).toBe(false);
        expect(hasRow('Versuchsaufbau 6')).toBe(false);
        expect(hasRow('Anleitung')).toBe(false);
    });

    it('lists the test row only once the test was visited', async () => {
        await openAt('/learning/s1-ideal-gas?page=2');
        expect(hasRow('Test: Grundlagen')).toBe(false);
    });

    it('lists a visited test', async () => {
        visited.add('/test/test-s-basics|1');
        await openAt('/learning/s1-ideal-gas?page=1');
        expect(hasRow('Test: Grundlagen')).toBe(true);
    });

    it('locks a row that was not visited and opens a visited one', async () => {
        await openAt('/learning/s1-ideal-gas?page=2');
        expect(row('Wohin geht die Energie?').disabled).toBe(true);
        expect(row('Wohin geht die Energie?').classList).not.toContain('nav-row--open');
        expect(row('(3/3)').disabled).toBe(true);
        expect(row('(1/3)').disabled).toBe(false);
        row('(1/3)').click();
        await fixture.whenStable();
        expect(router.url).toBe('/learning/s1-ideal-gas?page=1');
    });

    it('marks the current segment and sub-page', async () => {
        await openAt('/learning/s1-ideal-gas?page=2');
        expect(row('Das ideale Gas').getAttribute('aria-current')).toBe('step');
        expect(row('(2/3)').getAttribute('aria-current')).toBe('page');
    });

    it('shows the own strand with its name, numbered on from the entry, and its Anleitung', async () => {
        own = 'K';
        visited.add('/learning/k1-setup|1');
        await openAt('/learning/k1-setup?page=1');
        expect(text()).toContain('Versuch 6: Der Adiabatenexponent');
        expect(row('Teil A: Rüchardt').querySelector('.nav-marker')!.textContent!.trim()).toBe('4');
        expect(hasRow('Versuchsaufbau 5')).toBe(false);
        expect(hasRow('Anleitung 6')).toBe(true);
    });

    it('keeps the own strand in view on the shared pages', async () => {
        own = 'K';
        await openAt('/learning/s1-ideal-gas?page=1');
        expect(hasRow('Teil B: Clément-Desormes')).toBe(true);
    });

    it('draws the stopwatch for the Messstrategie', async () => {
        own = 'W';
        await openAt('/learning/w1-setup?page=1');
        expect(row('Messstrategie 5').querySelector('.nav-marker svg')).not.toBeNull();
    });

    it('locks every row while the entry test is unfinished', async () => {
        visited.add('/test/test-s-basics|1');
        await openAt('/test/test-s-basics');
        expect(row('Das ideale Gas').disabled).toBe(true);
        expect(row('Startseite').disabled).toBe(true);
    });

    it('opens the rows again once the entry test is finished', async () => {
        visited.add('/test/test-s-basics|1');
        testFinished = true;
        await openAt('/test/test-s-basics?page=6');
        expect(row('Das ideale Gas').disabled).toBe(false);
    });

    it('shows the Anleitung\'s two sub-pages, the second open once visited', async () => {
        own = 'W';
        visited.add('/target/tar-5|1');
        await openAt('/target/tar-5');
        expect(row('(1/2) - Offene Stellen').getAttribute('aria-current')).toBe('page');
        expect(row('(2/2) - Lernpfad').disabled).toBe(true);
    });

    it('shows the other strand while one of its pages is open', async () => {
        own = 'W';
        visited.add('/target/tar-5|1');
        visited.add('/learning/k1-setup|1');
        await openAt('/learning/k1-setup?page=1');
        expect(text()).toContain('Versuch 6: Der Adiabatenexponent');
        expect(hasRow('Versuchsaufbau 6')).toBe(true);
    });

    it('opens everything in dev mode and offers the other strand as a link', async () => {
        devMode.isEnabled = true;
        await openAt('/learning/s1-ideal-gas?page=1');
        expect(row('Wohin geht die Energie?').disabled).toBe(false);
        expect(row('Versuchsaufbau 5').disabled).toBe(false);
        row('⇄ Versuch 6').click();
        fixture.detectChanges();
        expect(hasRow('Versuchsaufbau 6')).toBe(true);
    });
});
