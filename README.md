# Survey Version Balancer

Google Sheets-bound Google Apps Script for sequential or researcher-defined assignment of participants to 2+ survey versions.

## Files included in this repository

| File | Description |
|---|---|
| `README.md` | Step-by-step instructions for installing, setting up, and using Survey Version Balancer. |
| `Survey_Version_Balancer_Sheet_Template.xlsx` | Excel template containing the five spreadsheet tabs. Upload this file to Google Sheets to get started. |
| `Code.gs` | The Google Apps Script that assigns participants to survey versions and records assignments. |
| `Index.html` | The webpage participants see when they open the study link. |
| `appsscript.json` | Contains technical settings for Google Apps Script. You do not need to open, edit, or upload this file when following the beginner installation instructions. |
| `LICENSE` | The MIT license, which explains how others may use, share, and modify the tool. |

**Note:** When following the beginner installation instructions, you only need to copy `Code.gs` and `Index.html` into Google Apps Script. You can ignore `appsscript.json`, as Google Apps Script manages this file automatically.

## Getting started (step by step)

You need a Google account, two or more survey links, and the files in this repository. You do **not** need to know how to code.

### Option 1: Copy the ready-made Google Sheet (easiest)

This is my **Google Sheets master template with the script already attached**: https://docs.google.com/spreadsheets/d/1JsZU7-S4BrZvCdhXxXMaMur6th8GJsTeCtPycTd6j34/edit?usp=sharing
You can use it but make sure to change the details for your own study and later delete the Assignments log.

1. Open the shared Google Sheet.
2. Click **File > Make a copy**. Give your copy a name and click **Make a copy**.
3. Follow **Step 4: Set up your study** below.
4. Follow **Step 5: Publish your study link** below.

**Note:** Each person must make their own copy and publish their own web app. Do not enter real participant data into the shared master template.

### Option 2: Upload the Excel (.xlsx) template

Use this option if you downloaded the project from GitHub and do not have a ready-made Google Sheet to copy.

**Step 1: Upload the spreadsheet**

1. Download `Survey_Version_Balancer_Sheet_Template.xlsx` from this repository.
2. Open [Google Sheets](https://sheets.google.com) and sign in.
3. Click **Blank spreadsheet**.
4. In the top menu, click **File > Import**.
5. Select **Upload**, then **Browse**, and choose the downloaded `.xlsx` file. You can also drag the file into the upload window.
6. When asked how to import it, choose **Replace spreadsheet** and click **Import data**.
7. Check that you can see these five tabs at the bottom: **Setup**, **Versions**, **Counterbalancing**, **Dashboard**, and **Assignments**.
8. Rename the Google spreadsheet if you wish.

**Step 2: Add the script**

The Excel file contains the spreadsheet tabs, but **not** the working script. Add it once:

1. In your new Google spreadsheet, click **Extensions > Apps Script**. A new browser tab opens.
2. In the Apps Script editor, click `Code.gs` on the left.
3. Delete the code already shown there.
4. Open `Code.gs` from the downloaded project folder. Copy all of its contents and paste them into the Apps Script editor.
5. Click **Save** (the disk icon).
6. On the left, next to **Files**, click **+**, then choose **HTML**.
7. Type `Index` as the file name and click **Enter**. You should now see `Index.html`.
8. Open `Index.html` from the downloaded project folder. Copy all of its contents and paste them into the new HTML file in Apps Script.
9. Click **Save** again.

**Step 3: Check that the script is connected**

1. Go back to your Google spreadsheet and refresh the page.
2. A new menu named **Survey Version Balancer** should appear at the top.
3. Do not worry if **Check configuration** reports missing survey URLs yet. You will add these next.

### Step 4: Set up your study

1. Open **Setup**. Replace `[your study title here]`, `[your welcome heading here]`, `[your welcome message here]`, and `[your instructions here]` with your own text.
2. In **Setup**, choose the **Assignment method**:
   - **Sequential**: The app gives out the surveys in the order listed in **Versions**, then starts again.
   - **Custom**: The app follows the order listed in **Counterbalancing**, then starts again.
3. Open **Versions**. Enter a name and a complete survey link for each version. You need **at least two** versions. If you copied the online master template, you may see two example survey links already entered. **Replace them with your own links before recruiting participants.** If you imported the `.xlsx` file, the example URL cells may be empty: paste your own links into them.
4. If you chose **Custom**, open **Counterbalancing**. Enter `1`, `2`, `3`, etc. in **Assignment position** and the matching survey names from **Versions** in **Version name**. You can add notes in the last column. For a two-version example, use `1 / Version A` and `2 / Version B`.
5. To create more complex orders, we recommend the [CitationEasy Latin Square Counterbalancing Generator](https://www.citationeasy.com/en/tools/latin-square-generator). Create a separate survey form for each generated order, add its link to **Versions**, and list the forms in **Counterbalancing**. The app chooses which **whole survey** a person receives; it does not rearrange questions inside a survey.
6. From the top menu, click **Survey Version Balancer > Check configuration**. If you see an error, check that all survey links begin with `https://` and that names in **Counterbalancing** match those in **Versions**.

### Step 5: Publish your study link

1. In the Google spreadsheet, click **Extensions > Apps Script**.
2. In Apps Script, click **Deploy > New deployment**.
3. Click the gear icon next to **Select type**, then choose **Web app**.
4. Under **Execute as**, choose **Me**.
5. Under **Who has access**, choose **Anyone** (if your Google account allows it).
6. Click **Deploy**. If asked, sign in and allow the requested permissions.
7. Copy the **Web app URL** ending in `/exec`. This is the link you give to participants.
8. Open the link yourself to test it. Click **Start questionnaire**, then **Continue to questionnaire**. Check that the correct survey opens and that a new row appears in **Assignments**.
9. Test the other versions as well. **Before collecting real data**, remove the test rows from **Assignments** so the next assignment starts from 1. Do not remove rows once recruitment begins.

**You only need to deploy once for a study.** Later changes to text and settings in the spreadsheet appear without deploying again. If you change the **script code**, you must select **Deploy > Manage deployments > Edit > New version > Deploy**.

### Step 6: Check your results

- **Assignments** records the survey version given to each person and the date and time.
- **Dashboard** shows how many assignments each version has received. It does **not** show how many surveys were completed.
- If **Configured versions** in `Dashboard!B3` shows `#NAME?` after importing the Excel file, replace its formula with `=COUNTA(Versions!B2:B)`.




**What happens:** participant 1 gets A, participant 2 gets B, participant 3 gets A, and so on. Both survey URLs remain visible as an immediately usable demonstration. The dashboard and assignment log record whichever version was assigned.

**Instructions for students/researchers:**
1. Make a copy of the master Google Sheet. The two example surveys and the two-position custom pattern are there to illustrate how the tool works.
2. Try the example if desired, then **replace the example URLs with your own study's survey URLs before recruiting participants**. Do not accidentally send real participants to the example forms.
3. For a simple A/B study, leave the two-row counterbalancing cycle unchanged. For more versions, add rows to Versions and update the Counterbalancing cycle accordingly. Alternatively choose `Sequential` in Setup, which ignores the Counterbalancing tab and cycles through all configured Versions in row order.
4. If using a Latin square, generate orders using [CitationEasy](https://www.citationeasy.com/en/tools/latin-square-generator), create one survey form per order, add the forms in Versions, and replace the example counterbalancing rows with the chosen cycle. Ensure the version names match exactly.
5. Run **Check configuration**, test the web app, and clear only the test assignment records before starting recruitment. Keep the configuration fixed during recruitment.

The supplied example is **simple A/B alternation**, not a Latin square for multi-condition stimulus ordering.

## Spreadsheet tabs

- **Setup**: Replace `[your welcome message here]` and other placeholders. Set **Assignment method** to `Sequential` or `Custom`.
- **Versions**: Enter unique survey version names and HTTPS URLs (minimum 2).
- **Counterbalancing**: Used in Custom mode only. Enter consecutive assignment positions 1, 2, 3..., exact version names from Versions, and optional condition-order notes. This cycle repeats indefinitely.
- **Dashboard**: Live assignment counts and shares.
- **Assignments**: Automatic record of assignment number, timestamp, version, URL, method, cycle position, and notes.

## Recommended external generator

Use [CitationEasy Latin Square Counterbalancing Generator](https://www.citationeasy.com/en/tools/latin-square-generator). Select **Balanced (Williams)** for position and first-order carryover balance, or **Simple cyclic** for position balance only. Copy its generated condition orders. Create one survey form for each order, add the forms' URLs to Versions, and list their names in Counterbalancing in the desired repeating assignment order. The script assigns whole survey forms; it cannot rearrange questions inside Microsoft Forms or Google Forms.

Example: generator outputs `ABDC`, `BCAD`, `CDBA`, `DACB`. Create four survey versions named `Order 1` to `Order 4`. In Counterbalancing use `1 | Order 1 | ABDC`, `2 | Order 2 | BCAD`, `3 | Order 3 | CDBA`, `4 | Order 4 | DACB`. Every four assignments the cycle repeats. Custom patterns can repeat versions and need not be balanced.

## Use and limitations

Reload Google Sheets after attaching the script, then select **Survey Version Balancer > Check configuration**. Test the deployed `/exec` URL. Clear test assignments before recruitment. Do not alter the Versions or Counterbalancing sequence once recruitment starts. Counts represent **assignments, not completions**. Returning participants can be assigned again. Allocation is predictable, **not randomized**. Google Apps Script's iframe restrictions mean participants click **Continue to questionnaire** after being assigned.

## AI-Assisted Development

Survey Version Balancer was developed using a vibe-coding approach with Microsoft Copilot, powered by the GPT-6 reasoning model.
The software was created through iterative natural-language prompts, with Microsoft Copilot assisting in generating, modifying, and documenting the Google Apps Script code, HTML interface, and Google Sheets configuration.

## License

MIT; see LICENSE.
