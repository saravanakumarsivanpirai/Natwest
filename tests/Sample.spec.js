import { test } from '@playwright/test';
import { Loginmethod } from './testmethods/Loginmethod';
import { logindata } from './testdata/Logindata';


test('Sample', async ({ page }) => {

   
    const loginMethod = new Loginmethod(page);

    await loginMethod.navigateToGoogle();   
    await loginMethod.getUserName(logindata.username);
    await loginMethod.getPassword(logindata.password);
    await loginMethod.getSubmit();
   // await page.pause();
})
