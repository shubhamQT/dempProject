import { test, expect } from '@support/fixtures';
import env from '@support/env';

test('record from recorder', { tag: ["@recorder-import","@P1","@case-record-from-recorder-1796232822018","@req-1a446ada-2e7b-4b5b-bc0b-f62b5ea95e2b"] }, async ({ page, careersPage }) => {
  await test.step('Navigate to URL — Navigate to ""https://qtsolv.com/careers/"', async () => {
    await page.goto('https://qtsolv.com/careers/');
  });
  await test.step('Verify URL contains "/careers/"', async () => {
    await careersPage.verifyOnPageUrl();
  });
  await test.step('Click — Click "Careers"', async () => {
    await careersPage.clickCareers();
  });
  await test.step('Click — Click "Explore Jobs"', async () => {
    await careersPage.clickEXPLOREJobs();
  });
  await test.step('Fill — Enter "qa" in "Job Title"', async () => {
    await careersPage.fillJobTitle('qa');
  });
  await test.step('Click — Click "Job Locations"', async () => {
    await careersPage.clickJobLocations();
  });
  await test.step('Click — Click "SEARCH"', async () => {
    await careersPage.clickSEARCH();
  });
  await test.step('Click — Click "VIEW DETAILS"', async () => {
    await careersPage.clickVIEWDetails();
  });
});

test('new Test with all changes', { tag: ["@recorder-import","@P1","@case-new-Test-with-all-changes-1796237201297","@req-1a446ada-2e7b-4b5b-bc0b-f62b5ea95e2b"] }, async ({ page, homePage, careersPage, careerDetailsPage }) => {
  const tabs = [page];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onTab = (po: any, tab: any) => new po.constructor(tab);
  await test.step('Navigate to URL — Navigate to /', async () => {
    await page.goto('/');
  });
  await test.step('Verify URL contains "/"', async () => {
    await homePage.verifyOnPageUrl();
  });
  await test.step('Click — Click "Accept"', async () => {
    await homePage.clickAccept();
  });
  await test.step('Verify URL contains "/"', async () => {
    await careersPage.verifyOnPageUrl();
  });
  await test.step('Click — Click "Careers"', async () => {
    await careersPage.clickCareers();
  });
  await test.step('Click — Click "Explore Jobs"', async () => {
    await careersPage.clickExploreJobs();
  });
  await test.step('Fill — Enter "qa" in "Job Title"', async () => {
    await careersPage.fillJobTitle('qa');
  });
  await test.step('wait for page load', async () => {
    await page.waitForLoadState("load");
  });
  await test.step('Click — Select "Bengaluru, India" from "Job Locations"', async () => {
    await careersPage.clickJobLocations();
  });
  await test.step('Click — Select "Bengaluru, India" from "Job Locations"', async () => {
    await careersPage.clickBengaluruIndia();
  });
  await test.step('Click — Click "Search"', async () => {
    await careersPage.clickSearch();
  });
  await test.step('Click — Click "View Details"', async () => {
    await careersPage.clickViewDetails();
  });
  await test.step('Verify URL contains "/career-details/"', async () => {
    await careerDetailsPage.verifyOnPageUrl();
  });
  await test.step('Assert visible — Verify "QA Automation (9945)" is visible', async () => {
    await careerDetailsPage.expectQaAutomation9945Visible();
  });
  await test.step('Open new tab — open new tab and navigate to "https://google.com"', async () => {
    tabs.push(await page.context().newPage());
    await tabs[1].goto('https://google.com');
    await tabs[1].bringToFront();
  });
});
