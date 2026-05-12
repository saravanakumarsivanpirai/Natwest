import { loginlocator } from "../pagelocator/loginlocator.js";
import { cartlocator } from "../pagelocator/cartlocator.js";


export class Loginmethod {

 
constructor(page) {
    this.page = page;
}
    
     async navigateToGoogle() {
        console.log("Navigating to login page");
        await this.page.goto('https://www.saucedemo.com/')
    }
    

   async getUserName(text) {
    
        await this.page.fill(loginlocator.username, text);
    }

    
    async getPassword(text) {
        
        await this.page.fill(loginlocator.password, text);

    }

    async getSubmit() {
        await this.page.click(loginlocator.submit);
    }

    async addItemToCart() {
        console.log("Adding item to cart");
        await this.page.click(cartlocator.addToCart);
    }

    async goToCart() {
        console.log("Going to cart");
        await this.page.click(cartlocator.cartLink);
        await this.page.waitForTimeout(1000);
    }

    async clickCheckout() {
        console.log("Clicking checkout button");
        await this.page.click(cartlocator.checkoutButton);
        await this.page.waitForTimeout(1000);
    }

    async fillCheckoutInfo(firstName, lastName, zip) {
        console.log("Filling checkout information");
        await this.page.fill(cartlocator.firstName, firstName);
        await this.page.fill(cartlocator.lastName, lastName);
        await this.page.fill(cartlocator.zipCode, zip);
    }

    async clickContinue() {
        console.log("Clicking continue button");
        await this.page.click(cartlocator.continueButton);
        await this.page.waitForTimeout(1000);
    }

    async clickFinish() {
        console.log("Clicking finish button");
        await this.page.click(cartlocator.finishButton);
        await this.page.waitForTimeout(1000);
    }

    async backToHome() {
        console.log("Going back to home");
        await this.page.click(cartlocator.backToHome);
        await this.page.waitForTimeout(1000);
    }


}
