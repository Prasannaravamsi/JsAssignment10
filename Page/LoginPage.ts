import { Page, Locator ,expect} from '@playwright/test';

//class is a blueprint. Which is used to create object. It defines properties (class variables) and functionalities (methods). Page Object is a specific application of this concept where every webpage is written as a class
export class LoginPage {
  private page:Page
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private browseEvent:Locator;

  constructor(page:Page){
    this.page=page
    this.emailInput=page.locator("#email")
    this.passwordInput=page.locator("#password")
    this.loginButton=page.locator("#login-btn")
    this.browseEvent=page.locator("span:has-text('Browse Events →')")
  }
 
  async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/login');
  }
  async login(email: string, password: string){
    await this.emailInput.fill(email)
    await this.passwordInput.fill(password)
    await this.loginButton.click()
    await expect(this.browseEvent).toBeVisible()
  }
}

