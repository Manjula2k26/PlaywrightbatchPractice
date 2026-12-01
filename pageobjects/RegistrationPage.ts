import { Page, Locator, expect } from '@playwright/test'
export class RegistrationPage {
    private page: Page
    private firstName: Locator
    private lastName: Locator
    private Address: Locator
    private City: Locator
    private State: Locator
    private ZipCode: Locator
    private PhoneNumber: Locator
    private Ssn: Locator
    private UserName: Locator
    private Password: Locator
    private confirmPassword: Locator
    private RegisterButton: Locator

    constructor(page: Page) {
        this.page = page
        this.firstName = page.locator("//*[@id='customer.firstName']")
        this.lastName = page.locator("//*[@id='customer.lastName']")
        this.Address = page.locator("//*[@id='customer.address.street']")
        this.City = page.locator("//*[@id='customer.address.city']")
        this.State = page.locator("//*[@id='customer.address.state']")
        this.ZipCode = page.locator("//*[@id='customer.address.zipCode']")
        this.PhoneNumber = page.locator("//*[@id='customer.phoneNumber']")
        this.Ssn = page.locator("//*[@id='customer.ssn']")
        this.UserName = page.locator("//*[@id='customer.username']")
        this.Password = page.locator("//*[@id='customer.password']")
        this.confirmPassword = page.locator("//*[@id='repeatedPassword']")
        this.RegisterButton = page.locator("//input[@value='Register']")
    }

    async registerUser(
        fname: string, lname: string, address: string, city: string, state: string, zipcode: string,
        phonenumber: string, ssn: string, username: string, password: string, confirmPassword: string): Promise<void> {
        await this.firstName.fill(fname)
        await this.lastName.fill(lname)
        await this.Address.fill(address)
        await this.City.fill(city)
        await this.State.fill(state)
        await this.ZipCode.fill(zipcode)
        await this.PhoneNumber.fill(phonenumber)
        await this.Ssn.fill(ssn)
        await this.UserName.fill(username)
        await this.Password.fill(password)
        await this.confirmPassword.fill(confirmPassword)
    }

    async clickOnRegisterbutton(): Promise<void> {
        await this.RegisterButton.click()
        
    }

    
}
