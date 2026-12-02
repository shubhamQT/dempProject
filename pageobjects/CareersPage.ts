import type { Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class CareersPage {
  private static readonly L = {
    careers: { strategy: 'role' as const, value: 'Careers', actionKind: 'link' as const },
    eXPLOREJobs: { strategy: 'role' as const, value: 'EXPLORE JOBS', role: 'link', actionKind: 'link' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  /** Assert current URL matches an expected string, regex, or path. */
  async expectPageUrl(expected: string | RegExp, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectPageUrl(this.page, expected, timeoutMs, soft);
  }

  /** Verify we navigated to this page's URL (captured at record time). */
  async verifyOnPageUrl(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectPageUrl(this.page, /\/careers\/(?:[?#]|$)/, timeoutMs, soft);
  }

  async clickCareers(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.careers));
  }

  async expectCareersVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.careers), timeoutMs, soft);
  }

  async clickEXPLOREJobs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs));
  }

  async expectEXPLOREJobsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs, soft);
  }


  async doubleClickCareers(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.careers));
  }

  async longPressCareers(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.careers));
  }

  async expectCareersHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.careers), expected, timeoutMs);
  }

  async expectCareersContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.careers), substring, timeoutMs);
  }

  async expectCareersValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.careers), value, timeoutMs);
  }

  async expectCareersEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async expectCareersCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.careers), count, timeoutMs);
  }

  async scrollCareersIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.careers));
  }

  async doubleClickEXPLOREJobs(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs));
  }

  async longPressEXPLOREJobs(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs));
  }

  async expectEXPLOREJobsHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.eXPLOREJobs), expected, timeoutMs);
  }

  async expectEXPLOREJobsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.eXPLOREJobs), substring, timeoutMs);
  }

  async expectEXPLOREJobsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.eXPLOREJobs), value, timeoutMs);
  }

  async expectEXPLOREJobsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async expectEXPLOREJobsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.eXPLOREJobs), count, timeoutMs);
  }

  async scrollEXPLOREJobsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs));
  }

}
