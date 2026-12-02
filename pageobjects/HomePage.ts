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

export class HomePage {
  private static readonly L = {
    accept: { strategy: 'role' as const, value: 'Accept', role: 'button', actionKind: 'button' as const },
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

  async clickAccept(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async doubleClickAccept(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async hoverAccept(): Promise<void> {
    await hoverWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async expectAcceptVisible(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.accept), timeoutMs, soft);
  }

  async expectAcceptHidden(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.accept), timeoutMs, soft);
  }

  async waitForAcceptVisible(timeoutMs = 30_000): Promise<void> {
    await waitForVisible(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async waitForAcceptHidden(timeoutMs = 30_000): Promise<void> {
    await waitForHidden(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptEnabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.accept), timeoutMs, soft);
  }

  async expectAcceptDisabled(timeoutMs = 30_000, soft = true): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.accept), timeoutMs, soft);
  }

  async expectAcceptText(expected: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.accept), expected, timeoutMs, soft);
  }

  async expectAcceptContainsText(substring: string, timeoutMs = 30_000, soft = true): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.accept), substring, timeoutMs, soft);
  }

  async scrollAcceptIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.accept));
  }


  async longPressAccept(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.accept));
  }

  async expectAcceptValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.accept), value, timeoutMs);
  }

  async expectAcceptChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.accept), timeoutMs);
  }

  async expectAcceptCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.accept), count, timeoutMs);
  }

}
