import { Component, OnInit, OnDestroy, HostBinding, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { DevModeService } from '../../core/services/dev-mode';
import { NavDrawerService } from '../../core/services/nav-drawer';
import { VisitedPages } from '../../core/services/visited-pages';
import { TestTracking } from '../../core/services/test-tracking';
import { StudyAidsLock } from '../../core/services/study-aids-lock';
import { OTHER, STRAND_TARGET, Strand, StrandService } from '../../core/services/strand';
import {
    OPTIONAL_SEGMENTS, SHARED_SEGMENTS, STRAND_NAMES, STRAND_SEGMENTS, STRAND_TARGET_LABEL, SegmentDef, SubpageItem,
    strandOfUrl,
} from './segments';
import { SideDock } from '../side-dock/side-dock';


/** the Anleitung's two sub-pages: the unclear marks first, then the Lernpfad (tar-strand.ts) */
export function targetSubpages(strand: Strand): SubpageItem[] {
    const route = STRAND_TARGET[strand];
    return [
        { label: '(1/2) - Offene Stellen', route, queryParams: { page: '1' } },
        { label: '(2/2) - Lernpfad', route, queryParams: { page: '2' } },
    ];
}


// The pair frame's nav (design_notes.md, section 2): the shared entry, then the strand of the experiment the student
// chose, then its Anleitung. Every visited page opens again (precession's rule, the magnetism plan's D3); while the
// entry test is unfinished nothing opens (Pohl's test lock). The other strand shows when one of its pages is open
// (it opens after the own strand's Anleitung); in dev mode a quiet link switches strands.
@Component({
    selector: 'app-nav-bar',
    standalone: true,
    imports: [CommonModule, SideDock],
    templateUrl: './nav-bar.html',
    styleUrl: './nav-bar.css'
})
export class NavBar implements OnInit, OnDestroy {
    activeSegment: string | null = null;
    private urlStrand: Strand | null = null;
    private devStrand: Strand | null = null;

    readonly sharedSegments = SHARED_SEGMENTS;
    readonly strandNames = STRAND_NAMES;

    private routerSub: Subscription | null = null;

    constructor(
        public router: Router,
        public devMode: DevModeService,
        public drawer: NavDrawerService,
        private visited: VisitedPages,
        private testTracking: TestTracking,
        private lock: StudyAidsLock,
        private strands: StrandService,
    ) {}

    ngOnInit() {
        this.updateFromUrl(this.router.url);
        this.routerSub = this.router.events
            .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
            .subscribe(e => {
                this.updateFromUrl(e.urlAfterRedirects);
                this.drawer.close();
            });
    }

    @HostListener('document:keydown.escape')
    onEscape() {
        this.drawer.close();
    }

    ngOnDestroy() {
        this.routerSub?.unsubscribe();
    }

    private updateFromUrl(url: string) {
        this.activeSegment = this.segmentFromUrl(url);
        this.urlStrand = strandOfUrl(url);
    }

    /** the strand shown: the open page's, else the student's own (dev mode: the one switched to) */
    get strand(): Strand | null {
        return this.urlStrand ?? this.devStrand ?? this.strands.own() ?? (this.devMode.isEnabled ? 'W' : null);
    }

    get strandSegments(): SegmentDef[] {
        const s = this.strand;
        return s ? STRAND_SEGMENTS[s] : [];
    }

    get optionalSegments(): SegmentDef[] {
        const s = this.strand;
        return s ? OPTIONAL_SEGMENTS[s] : [];
    }

    get targetLabel(): string {
        const s = this.strand;
        return s ? STRAND_TARGET_LABEL[s] : 'Anleitung';
    }

    get targetSubpages(): SubpageItem[] {
        const s = this.strand;
        return s ? targetSubpages(s) : [];
    }

    switchStrand() {
        const s = this.strand;
        if (!s) return;
        this.devStrand = OTHER[s];
        this.urlStrand = null;
    }

    segmentFromUrl(url: string): string | null {
        const path = url.split('?')[0];
        if (path === '/' || path === '') return 'home';
        const all = [...SHARED_SEGMENTS, ...STRAND_SEGMENTS.W, ...STRAND_SEGMENTS.K, ...OPTIONAL_SEGMENTS.W, ...OPTIONAL_SEGMENTS.K];
        const segment = all.find(seg => seg.subpages.some(sub => sub.route === path));
        if (segment) return segment.id;
        if (path.startsWith('/target/')) return 'target';
        return null;
    }

    // while the entry test is unfinished no row opens: the learning rows hold its answers
    get isTestLocked(): boolean {
        return this.lock.isLocked();
    }

    canOpen(sub: SubpageItem): boolean {
        if (this.devMode.isEnabled) return true;
        if (this.isTestLocked) return false;
        if (!this.visited.has(sub.route, sub.queryParams?.['page'])) return false;
        // a test row opens only once that test is finished (a test left half-way stays closed)
        return !sub.testId || this.testTracking.isTestFinished(sub.testId);
    }

    /** a test row is listed only once its test was visited */
    isListed(seg: SegmentDef): boolean {
        if (seg.id !== 'test-s-basics') return true;
        return this.devMode.isEnabled || this.visited.has('/test/test-s-basics');
    }

    canOpenSegment(seg: SegmentDef): boolean {
        return !!seg.subpages[0] && this.canOpen(seg.subpages[0]);
    }

    isSubpageActive(sub: SubpageItem): boolean {
        const url = this.router.url;
        const path = url.split('?')[0];
        if (path !== sub.route) return false;
        if (sub.queryParams?.['page']) {
            const match = url.match(/[?&]page=([^&]*)/);
            const activePage = match ? match[1] : '1';
            return activePage === sub.queryParams['page'];
        }
        return true;
    }

    navigateToSubpage(sub: SubpageItem) {
        if (!this.canOpen(sub)) return;
        this.router.navigate([sub.route], { queryParams: sub.queryParams ?? {} });
    }

    onSegmentClick(seg: SegmentDef) {
        if (!this.canOpenSegment(seg)) return;
        this.navigateToSubpage(seg.subpages[0]);
    }

    /** a segment with a single page shows no drop-down */
    hasDropdown(seg: SegmentDef): boolean {
        return seg.subpages.length > 1;
    }

    // outside dev mode an optional segment (and its group headline) only shows while it is open (as in Pohl)
    isOptionalVisible(seg: SegmentDef): boolean {
        return this.devMode.isEnabled || this.activeSegment === seg.id;
    }

    get hasVisibleOptional(): boolean {
        return this.optionalSegments.some(seg => this.isOptionalVisible(seg));
    }

    get isHomeClickable(): boolean {
        return !this.isTestLocked && (this.devMode.isEnabled || this.visited.has('/'));
    }

    goHome() {
        if (!this.isHomeClickable) return;
        this.router.navigate(['/']);
    }

    get targetRoute(): string | null {
        const s = this.strand;
        return s ? STRAND_TARGET[s] : null;
    }

    @HostBinding('style.visibility')
    get hostVisibility(): string {
        return (this.activeSegment === 'home') ? 'hidden' : '';
    }

    // the page grid drops the nav's column for this (styles.css)
    @HostBinding('class.nav-hidden')
    get isHidden(): boolean {
        return this.activeSegment === 'home';
    }

    get isTargetClickable(): boolean {
        const route = this.targetRoute;
        if (!route || this.isTestLocked) return false;
        return this.devMode.isEnabled || this.activeSegment === 'target' || this.visited.has(route);
    }

    goTarget() {
        const route = this.targetRoute;
        if (route && this.isTargetClickable) this.router.navigate([route]);
    }
}
