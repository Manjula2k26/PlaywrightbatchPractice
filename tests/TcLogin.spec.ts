
import { LoginPage } from '../pageobjects/LoginPage'
import {customtest as test} from '../fixture/testfixture'


test('Login', async ({page, testdataForregistration}) =>{
    const loginpage = new LoginPage(page)

    await loginpage.loginToApplication(testdataForregistration.username, testdataForregistration.password)
    await loginpage.clickOnloginbutton()
   


})