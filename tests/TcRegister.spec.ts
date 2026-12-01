import {test} from '@playwright/test'
import { HomePage } from '../pageobjects/HomePage'
import { RegistrationPage } from '../pageobjects/RegistrationPage'

test('Registration', async({page})=>{
    const homepage =new HomePage(page)
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registrPage =new RegistrationPage(page)
    await registrPage.registerUser('manju', 'peter', 'delhi', 'saket', 'pune', '11223344','3322337766','432333', 'minu', 'aaa', 'aaa')
    await registrPage.clickOnRegisterbutton()
    
})