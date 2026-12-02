import { test, expect } from '@support/fixtures';
import env from '@support/env';

test('quarks career page recording', { tag: ["@recorder-import","@P1","@case-record-from-recorder-1796232822018","@req-1a446ada-2e7b-4b5b-bc0b-f62b5ea95e2b"] }, async ({ page, careersPage }) => {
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
