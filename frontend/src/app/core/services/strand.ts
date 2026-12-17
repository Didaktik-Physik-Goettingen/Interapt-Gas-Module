import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Session } from './session';
import { STORAGE_PREFIX } from './storage-prefix';
import { VisitedPages } from './visited-pages';



export type Strand = 'W' | 'K';

/** the first page of each strand and its Anleitung */
export const STRAND_START: Record<Strand, string> = { W: '/learning/w1-setup', K: '/learning/k1-setup' };
export const STRAND_TARGET: Record<Strand, string> = { W: '/target/tar-5', K: '/target/tar-6' };
export const OTHER: Record<Strand, Strand> = { W: 'K', K: 'W' };



// Which of Versuch 5 and 6 the student does (design_notes.md, section 2): the card chosen first on „Ihr Versuch“.
// Kept per student in localStorage; on another device the visits saved in the database tell it (the strand whose
// first page was visited; both visited: the one whose Anleitung was, else W). The page visits are the research data
// (the strand's routes); this only drives the nav and the decision page. The other strand opens once the own strand's
// Anleitung has been visited.
@Injectable({ providedIn: 'root' })
export class StrandService {
    private readonly isBrowser: boolean;
    // a plain field, read lazily while templates render (a signal may not be written then); the nav re-renders on
    // the navigation that follows a choice
    private chosen: Strand | null = null;
    private loadedFor: string | null = null;

    constructor(@Inject(PLATFORM_ID) platformId: Object, private session: Session, private visited: VisitedPages) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    private get key(): string {
        return STORAGE_PREFIX + 'strand_' + (this.session.sessionId() ?? 'unknown');
    }

    private load() {
        if (!this.isBrowser || this.loadedFor === this.key) return;
        this.loadedFor = this.key;
        const stored = localStorage.getItem(this.key);
        this.chosen = stored === 'W' || stored === 'K' ? stored : null;
    }

    /** the student's own strand, or null before the choice */
    own(): Strand | null {
        this.load();
        const stored = this.chosen;
        if (stored) return stored;
        const w = this.visited.has(STRAND_START.W), k = this.visited.has(STRAND_START.K);
        if (w && !k) return 'W';
        if (k && !w) return 'K';
        if (w && k) return this.visited.has(STRAND_TARGET.K) && !this.visited.has(STRAND_TARGET.W) ? 'K' : 'W';
        return null;
    }

    /** the first choice counts; later ones (the other strand after the Anleitung) don't change it */
    choose(strand: Strand) {
        this.load();
        if (this.own()) return;
        this.chosen = strand;
        if (this.isBrowser) {
            try { localStorage.setItem(this.key, strand); } catch { /* storage blocked: the visits still tell it */ }
        }
    }

    /** the other strand opens once the own strand's Anleitung was visited */
    otherOpen(): boolean {
        const own = this.own();
        return !!own && this.visited.has(STRAND_TARGET[own]);
    }

    canEnter(strand: Strand): boolean {
        const own = this.own();
        return !own || own === strand || this.otherOpen();
    }
}
