import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SHARED_SEGMENTS, STRAND_NAMES, STRAND_SEGMENTS } from '../../shared/nav-bar/segments';

@Component({
	selector: 'app-home',
	standalone: true,
	imports: [RouterLink],
	templateUrl: './home.html',
	styleUrl: './home.css',
})

export class Home {
	// the start page lists the learning chapters, not the decision pages or the test
	readonly shared = SHARED_SEGMENTS.filter(s => s.number !== undefined);
	readonly strands = (['W', 'K'] as const).map(s => ({ id: s, name: STRAND_NAMES[s], segments: STRAND_SEGMENTS[s] }));
}
