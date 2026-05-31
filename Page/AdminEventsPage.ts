import { Page, expect, Locator } from '@playwright/test';
export class AdminEventsPage  {
    page:Page
    eventsClick: Locator
    lastEvenTable: Locator
    deleteEvent: Locator
    confirmYes: Locator
    eventInput: Locator
    city: Locator
    venue: Locator
    eventDate: Locator
    price: Locator
    seats: Locator
    addEvent: Locator
    constructor(page: Page) {
        this.page = page;
        this.eventsClick = this.page.locator("a>button.items-center")
        this.lastEvenTable = this.page.locator('[data-testid="event-table-row"]').last()
        this.deleteEvent = this.page.locator("#delete-event-btn")
        this.confirmYes = this.page.locator("#confirm-dialog-yes")
        this.eventInput = this.page.locator("#event-title-input")
        this.city = this.page.locator("#city")
        this.venue = this.page.locator("#venue")
        this.eventDate = this.page.locator('input[id*="event-date"]')
        this.price = this.page.locator('input[id*="price"]')
        this.seats = this.page.locator("#total-seats")
        this.addEvent = this.page.locator("#add-event-btn")
       
    }

    async deleteFirstEvent(): Promise<void> {
        await this.eventsClick.click()
        await expect(this.lastEvenTable).toBeVisible()
        await this.deleteEvent.click()
        await this.confirmYes.click()
    }

    async CreateEvent(title: string, seats: number): Promise<void> {
        await this.eventsClick.click()
        await expect(this.lastEvenTable).toBeVisible()
        await this.eventInput.fill(title)
        await this.city.fill("Hyderabad")
        await this.venue.fill("Hyderabad")
        await this.eventDate.fill("2026-08-20T07:26")
        await this.price.fill("100")
        await this.seats.fill(seats.toString())
        await this.addEvent.click()
    }
    async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/events');
  }
}