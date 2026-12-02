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

export class CareerDetailsPage {
  private static readonly L = {
    qaAutomation9945: { strategy: 'text' as const, value: 'QA Automation (9945)', actionKind: 'generic' as const },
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
    await expectPageUrl(this.page, /\/career-details\/(?:[?#]|$)/, timeoutMs, soft);
  }

  async clickQaAutomation9945(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945));
  }

  async expectQaAutomation9945Visible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs, soft);
  }

  async expectQaAutomation9945Hidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs, soft);
  }

  async waitForQaAutomation9945Visible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs);
  }

  async waitForQaAutomation9945Hidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs);
  }

  async expectQaAutomation9945Enabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs, soft);
  }

  async expectQaAutomation9945Disabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs, soft);
  }

  async expectQaAutomation9945Text(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), expected, timeoutMs, soft);
  }

  async expectQaAutomation9945ContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), substring, timeoutMs, soft);
  }

  async scrollQaAutomation9945IntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945));
  }


  async doubleClickQaAutomation9945(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945));
  }

  async longPressQaAutomation9945(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945));
  }

  async expectQaAutomation9945Value(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), value, timeoutMs);
  }

  async expectQaAutomation9945Checked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs);
  }

  async expectQaAutomation9945Unchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs);
  }

  async expectQaAutomation9945Focused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), timeoutMs);
  }

  async expectQaAutomation9945Count(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CareerDetailsPage.L.qaAutomation9945), count, timeoutMs);
  }

}
