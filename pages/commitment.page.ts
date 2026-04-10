import { Page } from '@playwright/test';

export class CommitmentPage {

constructor(private page: Page){}

async login(url:string,email:string,password:string){

await this.page.goto(url);

await this.page.getByRole('textbox', { name: 'Email Address' }).fill(email);
await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
await this.page.getByRole('button', { name: 'Sign In' }).click();

await this.page.waitForLoadState('networkidle');

}

async navigateToCommitment(){

await this.page.locator('#contract_compliance').click();
await this.page.getByRole('button', { name: 'Commitment Metrics' }).click();
await this.page.getByRole('button', { name: 'Contract Setup' }).click();

}

async createCommitment(name:string,startDate:string,endDate:string){

await this.page.getByRole('button', { name: 'Add' }).click();
await this.page.getByRole('button', { name: 'Open' }).click();
await this.page.getByRole('option', { name: 'IMA360 - Standard (ima-std)' }).click();

await this.page.getByRole('textbox').first().fill(name);

await this.page.getByRole('textbox', { name: 'mm/dd/yyyy' }).first().fill(startDate);

await this.page.getByRole('textbox', { name: 'mm/dd/yyyy' }).nth(1).fill(endDate);

await this.page.locator('#create').click();

}

async generalPage(frequency:string){

await this.page.getByRole('button', { name: 'Open' }).nth(2).click();
await this.page.getByRole('option', { name: frequency }).click();

await this.page.getByRole('button', { name: 'Open' }).nth(3).click();
await this.page.getByRole('option', { name: 'Active (01)' }).click();

await this.page.getByRole('button', { name: 'Open' }).nth(4).click();
await this.page.getByRole('option', { name: 'Direct (01)' }).click();

await this.page.getByRole('button', { name: 'Open' }).nth(5).click();
await this.page.getByRole('option', { name: 'Community Pharmacy (CPH)' }).click();

await this.page.getByRole('button', { name: 'Open', exact: true }).nth(5).click();
await this.page.getByRole('option', { name: 'Buying Group (BG)' }).click();

await this.page.locator('div:nth-child(8) > div > div:nth-child(2) > .MuiAutocomplete-root > .MuiFormControl-root > .MuiInputBase-root > .MuiButtonBase-root').click();

await this.page.getByRole('option', { name: 'Meet Competition Form (MCF)' }).click();

await this.page.getByRole('button', { name: 'Next Step' }).click();

await this.page.waitForLoadState('networkidle');

}

async eligibility(customer:string){

await this.page.getByRole('button', { name: 'Open', exact: true }).click();
await this.page.locator('#attribute-select-level-option-7 > .MuiButtonBase-root > .PrivateSwitchBase-input').check();

// await this.page.getByRole('button', { name: 'Open', exact: true }).click();
// await this.page.getByRole('option', { name: 'sales_org - (Sales Org)' }).click();

await this.page.locator('#sales_org_0').fill('8000');

await this.page.locator('#er_condition_id_add').fill('1');

await this.page.locator('#er_submit_add_button_add').click();

await this.page.getByRole('button', { name: 'Open', exact: true }).click();
await this.page.getByRole('option', { name: 'Customer Number (' }).click();


// await this.page.getByRole('button', { name: 'Open', exact: true }).click();
// await this.page.getByRole('option', { name: 'customer_number - (Customer' }).click();

await this.page.locator('#customer_number_0').fill(customer);

await this.page.getByRole('option', { name: `CUSTOMER-${customer} (${customer})` }).click();

await this.page.locator('#er_condition_id_add').fill('2');

await this.page.locator('#er_submit_add_button_add').click();

await this.page.getByRole('button', { name: 'Next Step' }).click();

await this.page.waitForSelector('tr.ht__row_odd td');

}

async calculation(percent:string){

await this.page.locator('tr.ht__row_odd td').first().click();

await this.page.keyboard.type('788');

await this.page.getByText('788 - (TIER_GCR: GX - FLU - FEE)', { exact: true }).click();

await this.page.locator('tr.ht__row_odd td').nth(3).click();

await this.page.keyboard.type(percent);

await this.page.locator('tr.ht__row_odd td').nth(4).click();

await this.page.keyboard.type('%');

await this.page.getByText('% - (%)', { exact: true }).click();

await this.page.getByRole('button', { name: 'Save', exact: true }).click();

}

}

