import { test } from '@playwright/test';
import dotenv from 'dotenv';
import { CommitmentPage } from '../pages/commitment.page';

dotenv.config();

test('Customer 6', async ({ page }) => {

test.setTimeout(120000);

const commitment = new CommitmentPage(page);

await commitment.login(
process.env.URL!,
process.env.EMAIL!,
process.env.PASSWORD!
);

await commitment.navigateToCommitment();

await commitment.createCommitment(
"Playwright Test 6",
"01-01-2025",
"12/31/2025"
);

await commitment.generalPage("Calendar Quarters + 1 (Quarterly (Feb - Apr))");

await commitment.eligibility("982001");

await commitment.calculation("20");

});





























// import { test } from '@playwright/test';
// import dotenv from 'dotenv';

// dotenv.config();

// test('Commitment Metrics', async ({ page }) => {

//   test.setTimeout(120000);  // Same timeout

//   await page.goto(process.env.URL!);

//   await page.getByRole('textbox', { name: 'Email Address' })
//     .fill(process.env.EMAIL!);

//   await page.getByRole('textbox', { name: 'Password' })
//     .fill(process.env.PASSWORD!);

//   await page.getByRole('button', { name: 'Sign In' }).click();

//   // Wait 1 (After Login)
//   await page.waitForLoadState('networkidle');


//   // Create Commitment Metrics page

//   await page.locator('#contract_compliance').click();
//   await page.getByRole('button', { name: 'Commitment Metrics' }).click();
//   await page.getByRole('button', { name: 'Contract Setup' }).click();

//   await page.getByRole('button', { name: 'Add' }).click();
//   await page.getByRole('button', { name: 'Open' }).click();

//   await page.getByRole('option', { name: 'IMA360 - Standard (ima-std)' }).click();

//   await page.getByRole('textbox').first().click();
//   await page.getByRole('textbox').first().fill('Playwright Test 6');

//   await page.getByRole('textbox', { name: 'mm/dd/yyyy' }).first().click();
//   await page.getByRole('textbox', { name: 'mm/dd/yyyy' }).first().fill('01-01-2025');

//   await page.getByRole('textbox', { name: 'mm/dd/yyyy' }).nth(1).click();
//   await page.getByRole('textbox', { name: 'mm/dd/yyyy' }).nth(1).fill('12/31/2025');

//   await page.locator('#create').click();


//   //General page

// // Calculation Frequency
//   await page.getByRole('button', { name: 'Open' }).nth(2).click(); 
//   await page.getByRole('option', { name: 'Calendar Quarters + 1 (Quarterly (Feb - Apr))' }).click();

//   await page.getByRole('button', { name: 'Open' }).nth(3).click();
//   await page.getByRole('option', { name: 'Active (01)' }).click();

//   await page.getByRole('button', { name: 'Open' }).nth(4).click();
//   await page.getByRole('option', { name: 'Direct (01)' }).click();

//   await page.getByRole('button', { name: 'Open' }).nth(5).click();
//   await page.getByRole('option', { name: 'Community Pharmacy (CPH)' }).click();

//   await page.getByRole('button', { name: 'Open', exact: true }).nth(5).click();
//   await page.getByRole('option', { name: 'Buying Group (BG)' }).click();

//   await page.locator('div:nth-child(8) > div > div:nth-child(2) > .MuiAutocomplete-root > .MuiFormControl-root > .MuiInputBase-root > .MuiButtonBase-root').click();
//   await page.getByRole('option', { name: 'Meet Competition Form (MCF)' }).click();

//   await page.getByRole('button', { name: 'Next Step' }).click();

//   //  Wait 2 (After Next Step)
//   await page.waitForLoadState('networkidle');

//   await page.getByRole('button', { name: 'Open', exact: true }).click();
//   await page.getByRole('option', { name: 'sales_org - (Sales Org)' }).click();

//   await page.locator('#sales_org_0').fill('8000');

//   await page.locator('#er_condition_id_add').fill('1');

//   await page.locator('#er_submit_add_button_add').click();

//   await page.getByRole('button', { name: 'Open', exact: true }).click();
//   await page.getByRole('option', { name: 'customer_number - (Customer' }).click();

//   await page.locator('#customer_number_0').fill('982001');

//   await page.getByRole('option', { name: 'CUSTOMER-982001 (982001)' }).click();

//   await page.locator('#er_condition_id_add').fill('2');

//   await page.locator('#er_submit_add_button_add').click();

//   await page.getByRole('button', { name: 'Next Step' }).click();


//   //  Wait 3 (Before Calculation Rules)
//   await page.waitForSelector('tr.ht__row_odd td');


//   // Calculation Rules
// await page.locator('tr.ht__row_odd td').first().click();

// await page.keyboard.type('788');
// await page.getByText('788 - (TIER_GCR: GX - FLU - FEE)', { exact: true }).click();

// await page.locator('tr.ht__row_odd td').nth(3).click();
// await page.keyboard.type('20');

// await page.locator('tr.ht__row_odd td').nth(4).click();
// await page.keyboard.type('%');

// await page.getByText('% - (%)', { exact: true }).click();

// });