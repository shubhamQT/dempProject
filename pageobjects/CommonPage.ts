import type { Locator, Page } from "@playwright/test";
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

export class CommonPage {
  private static readonly L = {
    loginErrorContainer: { strategy: 'testId' as const, value: 'error', actionKind: 'generic' as const },
  } as const;

  constructor(private readonly page: Page) {}


  async clickLoginErrorContainer(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.loginErrorContainer));
  }

  async doubleClickLoginErrorContainer(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.loginErrorContainer));
  }

  async longPressLoginErrorContainer(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.loginErrorContainer));
  }

  async expectLoginErrorContainerVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.loginErrorContainer), expected, timeoutMs);
  }

  async expectLoginErrorContainerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.loginErrorContainer), substring, timeoutMs);
  }

  async expectLoginErrorContainerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.loginErrorContainer), value, timeoutMs);
  }

  async expectLoginErrorContainerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.loginErrorContainer), timeoutMs);
  }

  async expectLoginErrorContainerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.loginErrorContainer), count, timeoutMs);
  }

  async scrollLoginErrorContainerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.loginErrorContainer));
  }

}
