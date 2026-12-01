import {Page, Locator, LocatorScreenshotOptions} from '@playwright/test'

export class OpenAccountPage{
    private page:Page
    private openNewAccountLink:Locator
    private accountTypedropdown: Locator
    private depositAmount:Locator
    private openAccountButton:Locator

    constructor(page:Page)
    {
        this.page=page
        this.openNewAccountLink=page.getByRole('link', {name: 'Open New Account'})
        this.accountTypedropdown=this.page.locator('#type') 
        this.depositAmount=this.page.locator("#fromAccountId")
        
        this.openAccountButton= page.getByRole('button',{name:'Open New Account'})
    }

    async clickOnCreateAccountlink():Promise<void>
    {
      await this.openNewAccountLink.click()
    }

    async selectAccountType()
    {
      await  this.accountTypedropdown.selectOption({label: 'SAVINGS'})
    }

    async addDepositAmout()
    {
        await this.depositAmount.selectOption('51639')
    }
    async clickopenAccountButton()
    {
        await this.openAccountButton.click()
    }

}