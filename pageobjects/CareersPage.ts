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
  expectPageUrl,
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
    careers: { strategy: 'role' as const, value: 'Careers', role: 'link', actionKind: 'link' as const },
    eXPLOREJobs: { strategy: 'text' as const, value: 'Explore Jobs', actionKind: 'link' as const },
    jobTitle: { strategy: 'placeholder' as const, value: 'Job Title', role: 'textbox', actionKind: 'textbox' as const },
    jobLocations: { strategy: 'css' as const, value: '#select2-locationDropdown-container', role: 'textbox', actionKind: 'textbox' as const },
    sEARCH: { strategy: 'role' as const, value: 'Search', role: 'button', actionKind: 'button' as const },
    vIEWDetails: { strategy: 'role' as const, value: 'View Details', role: 'link', actionKind: 'link' as const },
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

  async expectCareersHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.careers), timeoutMs, soft);
  }

  async expectCareersText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.careers), expected, timeoutMs, soft);
  }

  async expectCareersContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.careers), substring, timeoutMs, soft);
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

  async expectEXPLOREJobsHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs, soft);
  }

  async expectEXPLOREJobsText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.eXPLOREJobs), expected, timeoutMs, soft);
  }

  async expectEXPLOREJobsContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.eXPLOREJobs), substring, timeoutMs, soft);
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

  async clickCareersOpensNewPage(): Promise<Page> {
    return clickOpensNewPage(this.page, webLocator(this.page, CareersPage.L.careers));
  }

  async waitForCareersVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async waitForCareersHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.careers), timeoutMs);
  }

  async clickEXPLOREJobsOpensNewPage(): Promise<Page> {
    return clickOpensNewPage(this.page, webLocator(this.page, CareersPage.L.eXPLOREJobs));
  }

  async waitForEXPLOREJobsVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async waitForEXPLOREJobsHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.eXPLOREJobs), timeoutMs);
  }

  async fillJobTitle(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CareersPage.L.jobTitle), value);
  }

  async clearJobTitle(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, CareersPage.L.jobTitle));
  }

  async getJobTitleValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, CareersPage.L.jobTitle));
  }

  async typeTextJobTitle(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, CareersPage.L.jobTitle), value);
  }

  async clickJobTitle(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.jobTitle));
  }

  async expectJobTitleVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs, soft);
  }

  async expectJobTitleHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs, soft);
  }

  async waitForJobTitleVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs);
  }

  async waitForJobTitleHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs);
  }

  async expectJobTitleEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs, soft);
  }

  async expectJobTitleDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs, soft);
  }

  async expectJobTitleText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.jobTitle), expected, timeoutMs, soft);
  }

  async expectJobTitleValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.jobTitle), expected, timeoutMs, soft);
  }

  async expectJobTitleFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs, soft);
  }

  async scrollJobTitleIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.jobTitle));
  }

  async fillJobLocations(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CareersPage.L.jobLocations), value);
  }

  async clearJobLocations(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, CareersPage.L.jobLocations));
  }

  async getJobLocationsValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, CareersPage.L.jobLocations));
  }

  async typeTextJobLocations(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, CareersPage.L.jobLocations), value);
  }

  async clickJobLocations(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.jobLocations));
  }

  async expectJobLocationsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs, soft);
  }

  async expectJobLocationsHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs, soft);
  }

  async waitForJobLocationsVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs);
  }

  async waitForJobLocationsHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs);
  }

  async expectJobLocationsEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs, soft);
  }

  async expectJobLocationsDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs, soft);
  }

  async expectJobLocationsText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.jobLocations), expected, timeoutMs, soft);
  }

  async expectJobLocationsValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.jobLocations), expected, timeoutMs, soft);
  }

  async expectJobLocationsFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs, soft);
  }

  async scrollJobLocationsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.jobLocations));
  }

  async clickSEARCH(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.sEARCH));
  }

  async doubleClickSEARCH(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.sEARCH));
  }

  async hoverSEARCH(): Promise<void> {
    await hoverWhenVisible(webLocator(this.page, CareersPage.L.sEARCH));
  }

  async expectSEARCHVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs, soft);
  }

  async expectSEARCHHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs, soft);
  }

  async waitForSEARCHVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs);
  }

  async waitForSEARCHHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs);
  }

  async expectSEARCHEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs, soft);
  }

  async expectSEARCHDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs, soft);
  }

  async expectSEARCHText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.sEARCH), expected, timeoutMs, soft);
  }

  async expectSEARCHContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.sEARCH), substring, timeoutMs, soft);
  }

  async scrollSEARCHIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.sEARCH));
  }

  async clickVIEWDetails(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.vIEWDetails));
  }

  async clickVIEWDetailsOpensNewPage(): Promise<Page> {
    return clickOpensNewPage(this.page, webLocator(this.page, CareersPage.L.vIEWDetails));
  }

  async expectVIEWDetailsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs, soft);
  }

  async expectVIEWDetailsHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs, soft);
  }

  async waitForVIEWDetailsVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async waitForVIEWDetailsHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.vIEWDetails), expected, timeoutMs, soft);
  }

  async expectVIEWDetailsContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.vIEWDetails), substring, timeoutMs, soft);
  }

  async scrollVIEWDetailsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.vIEWDetails));
  }

  async expectJobTitleContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.jobTitle), substring, timeoutMs);
  }

  async expectJobTitleChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs);
  }

  async expectJobTitleUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.jobTitle), timeoutMs);
  }

  async expectJobTitleCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.jobTitle), count, timeoutMs);
  }

  async expectJobLocationsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.jobLocations), substring, timeoutMs);
  }

  async expectJobLocationsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs);
  }

  async expectJobLocationsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.jobLocations), timeoutMs);
  }

  async expectJobLocationsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.jobLocations), count, timeoutMs);
  }

  async longPressSEARCH(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.sEARCH));
  }

  async expectSEARCHValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.sEARCH), value, timeoutMs);
  }

  async expectSEARCHChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs);
  }

  async expectSEARCHUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs);
  }

  async expectSEARCHFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.sEARCH), timeoutMs);
  }

  async expectSEARCHCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.sEARCH), count, timeoutMs);
  }

  async doubleClickVIEWDetails(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.vIEWDetails));
  }

  async longPressVIEWDetails(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.vIEWDetails));
  }

  async expectVIEWDetailsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.vIEWDetails), value, timeoutMs);
  }

  async expectVIEWDetailsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.vIEWDetails), timeoutMs);
  }

  async expectVIEWDetailsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.vIEWDetails), count, timeoutMs);
  }
}
