# Survey Version Balancer

**Version 1.0.0** · A Google Sheets-based tool for assigning participants to two or more survey versions using sequential or researcher-defined assignment patterns. No programming knowledge is needed to configure a study.

Check a 2-survey version live demonstration here: https://script.google.com/macros/s/AKfycbx72GbWe076cvsPox7hD083ASCQcAGxmKZWRpxABUoqrA11vvLy-8fh1sHlVyOc2GW8/exec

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

Open the [Google Sheets master template](https://docs.google.com/spreadsheets/d/1JsZU7-S4BrZvCdhXxXMaMur6th8GJsTeCtPycTd6j34/edit?usp=sharing). It contains the spreadsheet tabs and an attached script. Make your own copy before editing anything.

1. Open the shared Google Sheet.
2. Click **File > Make a copy**. Give your copy a name and click **Make a copy**.
3. Continue with **Step 4: Set up your study** and **Step 5: Publish your study link** below. Both options use these same steps.

**Note:** Each researcher needs their own copy and must publish their own web app. Never enter participant data into the shared template. Do not enter real participant data into the shared master template.

### Option 2: Upload the Excel (.xlsx) template

Use this option if you downloaded the project from GitHub and do not have a ready-made Google Sheet to copy.

#### Step 1: Upload the spreadsheet

1. Download `Survey_Version_Balancer_Sheet_Template.xlsx` from this repository.
2. Open [Google Sheets](https://sheets.google.com) and sign in.
3. Click **Blank spreadsheet**.
4. In the top menu, click **File > Import**.
5. Select **Upload**, then **Browse**, and choose the downloaded `.xlsx` file. You can also drag the file into the upload window.
6. When asked how to import it, choose **Replace spreadsheet** and click **Import data**.
7. Check that you can see these five tabs at the bottom: **Setup**, **Versions**, **Counterbalancing**, **Dashboard**, and **Assignments**.
8. Rename the Google spreadsheet if you wish.

#### Step 2: Add the script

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

#### Step 3: Check that the script is connected

1. Go back to your Google spreadsheet and refresh the page.
2. A new menu named **Survey Version Balancer** should appear at the top.
3. Do not worry if **Check configuration** reports missing survey URLs yet. You will add these next.

### Step 4: Set up your study (both options)

1. Open **Setup**. Replace `[your study title here]`, `[your welcome heading here]`, `[your welcome message here]`, and `[your instructions here]` with your own text.
2. In **Setup**, choose the **Assignment method**:
   - **Sequential**: The app gives out the surveys in the order listed in **Versions**, then starts again.
   - **Custom**: The app follows the order listed in **Counterbalancing**, then starts again.
3. Open **Versions**. Enter a name and a complete survey link for each version. You need **at least two** versions. If you copied the online master template, you may see two example survey links already entered. **Replace them with your own links before recruiting participants.** If you imported the `.xlsx` file, the example URL cells may be empty: paste your own links into them.
4. If you chose **Custom**, open **Counterbalancing**. Enter `1`, `2`, `3`, etc. in **Assignment position** and the matching survey names from **Versions** in **Version name**. You can add notes in the last column. For a two-version example, use `1 / Version A` and `2 / Version B`.
5. To create more complex orders, we recommend the [CitationEasy Latin Square Counterbalancing Generator](https://www.citationeasy.com/en/tools/latin-square-generator). Create a separate survey form for each generated order, add its link to **Versions**, and list the forms in **Counterbalancing**. The app chooses which **whole survey** a person receives; it does not rearrange questions inside a survey.
6. From the top menu, click **Survey Version Balancer > Check configuration**. If you see an error, check that all survey links begin with `https://` and that names in **Counterbalancing** match those in **Versions**.

### Step 5: Publish your study link (both options)

1. In the Google spreadsheet, click **Extensions > Apps Script**.
2. In Apps Script, click **Deploy > New deployment**.
3. Click the gear icon next to **Select type**, then choose **Web app**.
4. Under **Execute as**, choose **Me**.
5. Under **Who has access**, choose **Anyone** (if your Google account allows it).
6. Click **Deploy**. If asked, sign in and allow the requested permissions.
7. Copy the **Web app URL** ending in `/exec`. This is the link you give to participants.
8. Open the link yourself to test it. Click **Start questionnaire**, then **Continue to questionnaire**. Check that the correct survey opens and that a new row appears in **Assignments**.
9. Test the other versions as well. **Before collecting real data**, remove only the test rows from **Assignments**. Do not remove assignment records once recruitment begins.

**You only need to deploy once for a study.** Later changes to text and settings in the spreadsheet appear without deploying again. If you change the **script code**, you must select **Deploy > Manage deployments > Edit > New version > Deploy**.
### Step 6: Check your results (both options)

1. Open **Assignments** to see the assignment number, date and time, and assigned survey version.
2. Open **Dashboard** to see the total number of assignments and how many were assigned to each version.
3. Remember that these numbers show **assignments, not completed questionnaires**. The tool does not know whether someone finished a survey.

**Spreadsheet troubleshooting:** If **Configured versions** in `Dashboard!B3` shows `#NAME?` after importing the Excel file, replace the formula with `=COUNTA(Versions!B2:B)`. This counts nonempty URL cells, not necessarily valid URLs. If your Google Sheets uses a different locale, you may need to adjust formula separators in other formulas.

## Example surveys

The online master template may contain two example surveys (Version A and Version B). These are for testing only. The downloadable Excel file may not include their URLs.

1. Open **Versions** and replace the example links with your own survey links before recruiting anyone.
2. Add or remove versions as needed (minimum two).
3. If you use **Custom**, update **Counterbalancing** so its version names match **Versions**. If you use **Sequential**, the Counterbalancing tab is ignored.
4. Check the configuration and test each survey link. Remove test assignment rows before recruitment.

For a two-version study, the repeating assignment cycle can be A, B, A, B, ... . This is simple alternation, **not** a Latin square for stimulus order.

## Spreadsheet tabs

- **Setup**: Replace `[your welcome message here]` and other placeholders. Set **Assignment method** to `Sequential` or `Custom`.
- **Versions**: Enter unique survey version names and HTTPS URLs (minimum 2).
- **Counterbalancing**: Used in Custom mode only. Enter consecutive assignment positions 1, 2, 3..., exact version names from Versions, and optional condition-order notes. This cycle repeats indefinitely.
- **Dashboard**: Live assignment counts and shares.
- **Assignments**: Automatic record of assignment number, timestamp, version, URL, method, cycle position, and notes.

## Custom counterbalancing and recommended generator

Use [CitationEasy Latin Square Counterbalancing Generator](https://www.citationeasy.com/en/tools/latin-square-generator). Select **Balanced (Williams)** for position and first-order carryover balance, or **Simple cyclic** for position balance only. Copy its generated condition orders. Create one survey form for each order, add the forms' URLs to Versions, and list their names in Counterbalancing in the desired repeating assignment order. The script assigns whole survey forms; it cannot rearrange questions inside Microsoft Forms or Google Forms. The researcher must create a separate survey for each desired stimulus order. A custom pattern is not automatically statistically balanced.

Example: generator outputs `ABDC`, `BCAD`, `CDBA`, `DACB`. Create four survey versions named `Order 1` to `Order 4`. In Counterbalancing use `1 | Order 1 | ABDC`, `2 | Order 2 | BCAD`, `3 | Order 3 | CDBA`, `4 | Order 4 | DACB`. Every four assignments the cycle repeats. Custom patterns can repeat versions and need not be balanced.

## Research limitations

- The tool counts **assignments, not completed surveys**.
- The same person may receive another assignment if they start again. The tool does not identify participants or prevent repeat entries.
- Assignment order is predictable and **not randomized**.
- Do not change the version list or counterbalancing pattern during recruitment, because doing so can change the assignment balance.
- Participants click **Start questionnaire**, followed by **Continue to questionnaire**. The second click is needed because Google Apps Script does not reliably support automatic redirects.
- Each study owner is responsible for testing the links and following applicable research ethics and data-protection requirements.


## How to cite

If you use Survey Version Balancer in a thesis, research project, or publication, please cite the software:

Witczak, O. (2026). *Survey Version Balancer* (Version 1.0.0) [Computer software]. GitHub. https://github.com/owitczak/Survey-Version-Balancer/

**In-text citation:** (Witczak, 2026)

For reproducibility, cite the software version used in your study. If a versioned GitHub release is available, you can also link directly to that release.

## AI-Assisted Development

Survey Version Balancer was developed by Olga Witczak using a vibe-coding approach with Microsoft Copilot, powered by the GPT-6 reasoning model.
The software was created through iterative natural-language prompts, with Microsoft Copilot assisting in generating, modifying, and documenting the Google Apps Script code, HTML interface, and Google Sheets configuration.

## License

This project is distributed under the MIT License. See [`LICENSE`](LICENSE).
