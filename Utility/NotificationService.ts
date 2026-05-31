import { request } from "@playwright/test"

    export async function sendConfirmationEmail(bookingRef: string): Promise < void> {
    const API_BASE_URL = "https://api.eventhub.rahulshettyacademy.com/api/"
        const loginPayload = { email: "prasannarao.leo@gmail.com", password: "Dvithi@123456" }
        // calls an internal API to trigger confirmation email
        console.log(`Verify sending email for bookingRef: ${bookingRef}`);
    const apiContext = await request.newContext({
        baseURL: API_BASE_URL, extraHTTPHeaders: {
            'Content-type': "application/json"
        }
    })
        const response = await apiContext.post("auth/login", { data: loginPayload })
        const jsonResp = await response.json()
        const token = jsonResp.token
        console.log(token)

        const notificationContext = await apiContext.get("bookings", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
        const json = await notificationContext.json()
        const details = json.data.find((m: any) => m.bookingRef === bookingRef)
        console.log(details)
}

