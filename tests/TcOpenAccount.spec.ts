import { customtest as test} from "../fixture/testfixture";
import { LoginPage } from "../pageobjects/LoginPage";
import { HomePage } from "../pageobjects/HomePage";
import { OpenAccountPage } from "../pageobjects/OpenAccountPage";


test('Create Account', async({page, testdataForregistration}) =>{
const loginpage = new LoginPage(page)
const openAccountpage = new OpenAccountPage(page)
const homepage =new HomePage(page)
await homepage.goTo()
await loginpage.loginToApplication(testdataForregistration.username, testdataForregistration.password) 
await loginpage.clickOnloginbutton()

await openAccountpage.clickOnCreateAccountlink()
await openAccountpage.selectAccountType()
await openAccountpage.addDepositAmout()
await openAccountpage.clickopenAccountButton()

})