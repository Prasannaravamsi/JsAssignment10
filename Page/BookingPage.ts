import { Locator, Page, expect } from "@playwright/test";

export class BookingPage {
    page: Page
    name: Locator
    email: Locator
    customerPhone: Locator
    confirmBooking: Locator
    bookingref: Locator
    eventCards: Locator
    constructor(page: Page) {
        this.page = page
        this.name = page.getByLabel('Full Name')
        this.email = page.locator('#customer-email')
        this.customerPhone = page.locator("#phone")
        this.confirmBooking = page.locator('.confirm-booking-btn')
        this.bookingref = page.locator(".booking-ref")
        this.eventCards = page.locator('[data-testid="event-card"]');
    }
    async bookEvent(name: string, email: string): Promise<string> {
        await this.eventCards.filter({ hasText: "Mine" }).locator('[data-testid="book-now-btn"]').click();
        await expect(this.confirmBooking).toBeVisible()
        await this.name.fill(name);
        await this.email.fill(email);
        await this.customerPhone.fill("9898989898")
        await this.confirmBooking.click();
        const ref = await this.bookingref.textContent()
        if (!ref) {
            throw new Error("reference not found")
        }
        return ref
    }
    async navigate(): Promise<void> {
        await this.page.goto('https://eventhub.rahulshettyacademy.com/bookings');
    }
    async cancelBooking(): Promise<void> {
        await this.page.locator("#cancel-booking-btn").click()
        await this.page.locator('#confirm-dialog-yes').click()
    }
}