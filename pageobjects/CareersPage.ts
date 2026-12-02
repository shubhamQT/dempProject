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
    jobTitle: { strategy: 'placeholder' as const, value: 'Job Title', actionKind: 'textbox' as const },
    jobLocations: { strategy: 'css' as const, value: '#select2-locationDropdown-container', actionKind: 'textbox' as const },
    sEARCH: { strategy: 'role' as const, value: 'Search', role: 'button', actionKind: 'button' as const },
    vIEWDetails: { strategy: 'role' as const, value: 'View Details', role: 'link', actionKind: 'link' as const },
    exploreJobs: { strategy: 'text' as const, value: 'Explore Jobs', role: 'generic', actionKind: 'textbox' as const },
    bengaluruIndia: { strategy: 'role' as const, value: 'Bengaluru, India', role: 'option', actionKind: 'textbox' as const },
    search: { strategy: 'role' as const, value: 'Search', role: 'button', actionKind: 'button' as const },
    viewDetails: { strategy: 'role' as const, value: 'View Details', role: 'link', actionKind: 'link' as const },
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
    await expectPageUrl(this.page, /\/(?:[?#]|$)/, timeoutMs, soft);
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

  async fillExploreJobs(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs), value);
  }

  async clearExploreJobs(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs));
  }

  async getExploreJobsValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs));
  }

  async typeTextExploreJobs(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs), value);
  }

  async clickExploreJobs(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs));
  }

  async expectExploreJobsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs, soft);
  }

  async expectExploreJobsHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs, soft);
  }

  async waitForExploreJobsVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs);
  }

  async waitForExploreJobsHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs);
  }

  async expectExploreJobsEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs, soft);
  }

  async expectExploreJobsDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs, soft);
  }

  async expectExploreJobsText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.exploreJobs), expected, timeoutMs, soft);
  }

  async expectExploreJobsValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.exploreJobs), expected, timeoutMs, soft);
  }

  async expectExploreJobsFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs, soft);
  }

  async scrollExploreJobsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.exploreJobs));
  }

  async fillBengaluruIndia(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia), value);
  }

  async clearBengaluruIndia(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia));
  }

  async getBengaluruIndiaValue(): Promise<string> {
    return getTextWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia));
  }

  async typeTextBengaluruIndia(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia), value);
  }

  async clickBengaluruIndia(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia));
  }

  async expectBengaluruIndiaVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs, soft);
  }

  async expectBengaluruIndiaHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs, soft);
  }

  async waitForBengaluruIndiaVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs);
  }

  async waitForBengaluruIndiaHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs);
  }

  async expectBengaluruIndiaEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs, soft);
  }

  async expectBengaluruIndiaDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs, soft);
  }

  async expectBengaluruIndiaText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.bengaluruIndia), expected, timeoutMs, soft);
  }

  async expectBengaluruIndiaValue(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.bengaluruIndia), expected, timeoutMs, soft);
  }

  async expectBengaluruIndiaFocused(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs, soft);
  }

  async scrollBengaluruIndiaIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.bengaluruIndia));
  }

  async clickSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.search));
  }

  async doubleClickSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.search));
  }

  async hoverSearch(): Promise<void> {
    await hoverWhenVisible(webLocator(this.page, CareersPage.L.search));
  }

  async expectSearchVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.search), timeoutMs, soft);
  }

  async expectSearchHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.search), timeoutMs, soft);
  }

  async waitForSearchVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.search), timeoutMs);
  }

  async waitForSearchHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.search), timeoutMs);
  }

  async expectSearchEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.search), timeoutMs, soft);
  }

  async expectSearchDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.search), timeoutMs, soft);
  }

  async expectSearchText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.search), expected, timeoutMs, soft);
  }

  async expectSearchContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.search), substring, timeoutMs, soft);
  }

  async scrollSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.search));
  }

  async clickViewDetails(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareersPage.L.viewDetails));
  }

  async clickViewDetailsOpensNewPage(): Promise<Page> {
    return clickOpensNewPage(this.page, webLocator(this.page, CareersPage.L.viewDetails));
  }

  async expectViewDetailsVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs, soft);
  }

  async expectViewDetailsHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs, soft);
  }

  async waitForViewDetailsVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async waitForViewDetailsHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareersPage.L.viewDetails), expected, timeoutMs, soft);
  }

  async expectViewDetailsContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.viewDetails), substring, timeoutMs, soft);
  }

  async scrollViewDetailsIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareersPage.L.viewDetails));
  }

  async expectExploreJobsContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.exploreJobs), substring, timeoutMs);
  }

  async expectExploreJobsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs);
  }

  async expectExploreJobsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.exploreJobs), timeoutMs);
  }

  async expectExploreJobsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.exploreJobs), count, timeoutMs);
  }

  async expectBengaluruIndiaContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CareersPage.L.bengaluruIndia), substring, timeoutMs);
  }

  async expectBengaluruIndiaChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs);
  }

  async expectBengaluruIndiaUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.bengaluruIndia), timeoutMs);
  }

  async expectBengaluruIndiaCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.bengaluruIndia), count, timeoutMs);
  }

  async longPressSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.search));
  }

  async expectSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.search), value, timeoutMs);
  }

  async expectSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.search), timeoutMs);
  }

  async expectSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.search), timeoutMs);
  }

  async expectSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.search), timeoutMs);
  }

  async expectSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.search), count, timeoutMs);
  }

  async doubleClickViewDetails(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareersPage.L.viewDetails));
  }

  async longPressViewDetails(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareersPage.L.viewDetails));
  }

  async expectViewDetailsValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareersPage.L.viewDetails), value, timeoutMs);
  }

  async expectViewDetailsEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareersPage.L.viewDetails), timeoutMs);
  }

  async expectViewDetailsCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareersPage.L.viewDetails), count, timeoutMs);
  }

}
