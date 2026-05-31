import { test } from "@playwright/test"
import { BookingPage } from "../Page/BookingPage"
import { AdminEventsPage } from "../Page/AdminEventsPage"
import { LoginPage } from "../Page/LoginPage"
import { sendConfirmationEmail } from "../Utility/NotificationService"
test("Main test", async ({ page }) => {
    const loginpage: LoginPage = new LoginPage(page)
    await loginpage.navigate()
    await loginpage.login("prasannarao.leo@gmail.com", "Dvithi@123456")

    // const usereventObj: UserEventsPage = new UserEventsPage(page)
    // await usereventObj.navigate()
    // const count: number = await usereventObj.getCardCount()
    // console.log(count)
    // await usereventObj.bookFirstEvent();

    const admineventObj: AdminEventsPage = new AdminEventsPage(page)
    await admineventObj.navigate()
    await admineventObj.CreateEvent("Mine", 100)
    await admineventObj.navigate()
    const bookingPage: BookingPage = new BookingPage(page)
    const bookref: string = await bookingPage.bookEvent("Prasanna", "prasannarao.leo@gmail.com")
    await sendConfirmationEmail(bookref)
    await bookingPage.navigate()
    await bookingPage.cancelBooking()
    await admineventObj.navigate()
    await admineventObj.deleteFirstEvent()
    await admineventObj.navigate()

})