import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DevModeService } from '../../../core/services/dev-mode';
import { TestTracking } from '../../../core/services/test-tracking';
import { ENTRY_TEST_ID } from '../../../core/services/study-aids-lock';



// The entry's decision page (the plan's D6, Pohl's decision cards): the shared entry (S1, S2) or the test as a
// shortcut. A test failed greys the test out; a test passed leads on to „Ihr Versuch“.
@Component({
    selector: 'app-dec-s-basics',
    imports: [],
    templateUrl: './dec-s-basics.html',
})
export class DecSBasics implements OnInit {
    testDisabled = false;
    testPassed = false;

    constructor(public router: Router, public devMode: DevModeService, private testTracking: TestTracking) {}

    ngOnInit() {
        const result = this.testTracking.getTestResults(ENTRY_TEST_ID);
        if (result && this.testTracking.isTestFinished(ENTRY_TEST_ID)) {
            const score = result.maxPoints > 0 ? result.pointsEarned / result.maxPoints * 100 : 0;
            this.testPassed = score >= 80;
            this.testDisabled = !this.testPassed;
        }
    }

    toLearning() {
        this.router.navigate(['/learning/s1-ideal-gas']);
    }

    toTest() {
        this.router.navigate(['/test/test-s-basics']);
    }

    toExperiment() {
        this.router.navigate(['/decision/dec-experiment']);
    }

    goBack() {
        this.router.navigate(['/']);
    }
}
