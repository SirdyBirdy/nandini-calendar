# Nandini's booking calendar (Mindworks Counselling)

Clients pick a time and a location (Viman Nagar or Online), pay by UPI or bank transfer, and the session lands on Nandini's Google Calendar. Slots already taken or blocked in her calendar never show. Payments are confirmed by hand in the admin.

How it is wired: the booking script and the admin script both run in **Armeet's** Google account. They read and write **Nandini's** calendar, which she shares with him once (step 1). The site is static, hosted on GitHub Pages.

## What you need

- Armeet's Google account (`armeet@mindworkscounselling.com`) and Nandini's (`nandini@mindworkscounselling.com`).
- A GitHub account.
- `js/qrcode.min.js` copied from the `armeet-calendar` repo. It is not in this zip.
- Nandini's Viman Nagar clinic address (the files say `Viman Nagar, Pune` for now).
- Nandini's Google Meet link for online sessions, if she uses one standing link.

## Setup

### 1. Nandini shares her calendar with Armeet (one time, 2 minutes)

1. Nandini opens Google Calendar, clicks the gear, Settings.
2. Under **Settings for my calendars**, she clicks her own calendar, then **Share with specific people or groups**, **Add people and groups**.
3. She adds `armeet@mindworkscounselling.com` with the permission **Make changes to events**, and sends.
4. Armeet opens Google Calendar and checks her calendar appears under **Other calendars**.

Armeet's account can then see and edit everything on her calendar, including private events. The scripts only read event times and write bookings. If that is not acceptable, run the whole setup in Nandini's account instead (see "Other ways to set this up").

### 2. The site on GitHub

1. Create a public repo, for example `nandini-calendar`.
2. Upload everything in `site/` (`index.html`, `qr-mindworks.png`, `css/`, `js/`). Add `js/qrcode.min.js`.
3. Settings, Pages, publish the main branch. The address is `https://<user>.github.io/nandini-calendar/`.
4. Put that address, ending in `/`, in `siteUrl` in both `Code.gs` files.

### 3. The admin script

1. At script.google.com, signed in as Armeet, create a project called "Mindworks admin".
2. Paste `apps-script-admin/Code.gs`. Add an HTML file named `Admin` and paste `Admin.html` into it.
3. Run `authorize` and accept the permissions.
4. Deploy, New deployment, Web app. Execute as **Me**. Who has access: **Anyone within mindworkscounselling.com**. Copy the link.
5. Open the link. On the Availability tab press **Create settings sheet**. It creates the "Booking settings" sheet with Nandini's weekly times already in it. Copy the sheet ID it shows.

Only the accounts listed in `allowedUsers` (Armeet and Nandini) get in. Everyone else sees a "no access" message.

### 4. The booking script

1. Create a second project called "Mindworks booking".
2. Paste `apps-script-public/Code.gs`. Put the sheet ID in `sheetId`.
3. Run `authorize`. Then run `installTriggers` once. It runs every 10 minutes, releases unpaid holds after 60 minutes, and sends reminders.
4. Deploy, New deployment, Web app. Execute as **Me**. Who has access: **Anyone**. Copy the web app URL.
5. Paste that URL into `apiUrl` in `site/js/config.js` and upload the file to GitHub.

`seedSlots` is only needed if the settings sheet has no Slots tab. Step 3 already filled it.

### 5. Test

1. Open the site link and book a time using a different email address.
2. Check: the event is on Nandini's calendar (yellow, titled `Name with Mindworks (Online)` or similar), the client got the confirmation email and a calendar invite, and Nandini got a "New booking" email.
3. In the admin, mark it paid (the event turns green), then cancel it.
4. Open the site again in a private window to see the first-visit tour.

## Her settings

| Setting | Value |
|---|---|
| Hours | Tue and Thu 11:00 to 7:30 PM, Wed 11:00 to 7:45 PM, Fri 11:00 to 6:15 PM, Sat 11:00 to 5:00 PM. Sun and Mon closed. |
| Session and gap | 60 minutes with a 15 minute gap. This is built into the slot times. |
| Blocked every week | Wed 5:30 to 6:30 PM and Fri 6:30 to 7:30 PM. No slot is set there, so they never show. Any calendar event there also blocks. |
| Bookings per day | 5, counting bookings made through this system (`maxPerDay`). When a day has 5, it stops showing. Events she adds by hand do not count, but they do block the time they overlap. |
| Hold | 60 minutes to pay, then the slot is released automatically (`holdHours`). |
| Notice | 12 hours before a session (`minNoticeHours`). |
| Reschedule or cancel | Clients can move their own session until 24 hours before, twice, to the same location. |
| Locations | Viman Nagar and Online. The same slots are offered at both, and the client picks. |

All the numbers live in the `CFG` block at the top of the booking script. The weekly times are edited in the admin, not in code.

## Payments

The payment page shows the UPI QR (`qr-mindworks.png`), a Pay with UPI button, and a collapsed bank transfer block with a Copy details button. Bank transfer helps clients abroad. The same lines are in the confirmation email. Details are in `config.js` (`payments`) and the booking script (`practices`).

## Day to day

- **Admin tour:** shown once to each person who opens the admin, with a Tour button to replay it.
- **Upcoming tab:** Mark paid when the money arrives. WhatsApp opens a ready message. Reschedule moves a session to any time. Cancel asks for a reason.
- **Availability tab:** the booking link at the top, the weekly times under All locations, then Viman Nagar and Online. Press **Save** after any change. Nothing changes for clients until then.
- **Meeting link for online sessions:** put Nandini's Google Meet link in the Online location's Address field. It appears in emails and the calendar event.
- **Clinic address:** fix the Viman Nagar address in the same way.

## Emails

Emails go out from the account running the script, which is Armeet's, under the name "Nandini (Mindworks Counselling)". Replies go to Nandini. To send from Nandini's address instead:

1. In Armeet's Gmail, Settings, Accounts, **Send mail as**, add `nandini@mindworkscounselling.com`. A confirmation email goes to Nandini, who clicks the link.
2. Set `fromAlias: 'nandini@mindworkscounselling.com'` in both `Code.gs` files.
3. Run `authorize` in each script (it asks for Gmail permission) and deploy new versions.

The calendar invite is sent by Google Calendar, not by the script. Check how the first invite looks.

## Changing things

After any code change: Deploy, Manage deployments, pencil, New version, Deploy. Do not use New deployment, because the URL changes. The page versions shown in the admin footer should match.

## If something goes wrong

- **A slot is not showing:** in the booking script run `diagnose` and read the Execution log. It says for every slot whether it is offered, blocked by a named calendar event, full for the day, inside the notice window, or an ignored sheet row.
- **"Cannot read properties of null" when running `authorize`:** Nandini's calendar is not shared with Armeet yet, or the `calendarId` is wrong.
- **Nandini sees "no access":** her address is not in `allowedUsers` in the admin script, or the admin was not deployed to "Anyone within the domain". If that option is missing, the domain is not Google Workspace. Tell Armeet.
- **Tour appears again or never:** the admin tour is remembered per person. Change `TOUR_VERSION` in the admin script to show it again. The client tour is remembered per device. Change `TOUR_KEY` and `PAY_KEY` in `app.js`.
- **The booking page shows demo times:** `apiUrl` in `config.js` is empty.

## Other ways to set this up

- **Everything in Nandini's account:** she creates both projects herself, with `calendarId: 'primary'` and the admin deployed as "Only myself". Emails then come from her address with no alias, and nothing needs sharing. Armeet can be added as an editor on each project to help with updates.
- **A unique Google Meet link for each online booking:** not included. It needs the Advanced Calendar service in the booking script. Say if you want it.

## Files

```
site/            the booking page (upload to GitHub)
apps-script-public/Code.gs   the booking script, deployed with access "Anyone"
apps-script-admin/           the admin: Code.gs and Admin.html
```
