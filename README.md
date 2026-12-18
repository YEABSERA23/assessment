# Nurse Assess

A phone-friendly nursing assessment app. Add a patient with the **+** button, then write that patient's history, vital signs, inspection, palpation, percussion and auscultation findings, laboratory and other tests, and a full nursing care plan (assessment, diagnosis, planning, implementation, evaluation). Each patient has a separate space. Everything is saved on the device, in the browser. There is no server and no account.

It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page |
| `css/styles.css` | Look and layout |
| `js/data.js` | History questions, exam items, vital signs, laboratory panels and reference ranges. Edit this to add or change questions |
| `js/nanda.js` | NANDA-I diagnosis lists, conditions, sample care plans, newer labels |
| `js/care.js` | Care plan screen |
| `js/app.js` | Patients, saving, screens, summary report |
| `manifest.webmanifest`, `sw.js`, `icons/` | Make it installable and usable offline |
| `.github/workflows/pages.yml` | Publishes the app on GitHub Pages every time you push |

## Put it on GitHub with GitHub Desktop (on your PC)

1. Unzip this folder somewhere easy, for example `Documents\nurse-assess`.
2. Open **GitHub Desktop** and sign in.
3. Choose **File > Add local repository**, pick the folder. If it says it is not a repository, click **create a repository**, keep the name `nurse-assess`, and click **Create repository**.
4. In the left panel you will see all the files. Write a summary such as `First version` and click **Commit to main**.
5. Click **Publish repository**. Untick *Keep this code private* only if you want others to see it. (GitHub Pages on a private repository needs a paid plan, so make it public for a free link.)
6. On github.com open the repository, then **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
7. Open the **Actions** tab and wait for *Deploy to GitHub Pages* to turn green (about a minute). Your app is now at `https://YOUR-USERNAME.github.io/nurse-assess/`.
8. Open that link on your phone. In Chrome choose **Install app** or **Add to Home screen**.

### Changing the app later

Edit a file (for example add a question in `js/data.js`), then in GitHub Desktop write a summary, click **Commit to main**, then **Push origin**. The site updates by itself. If the phone still shows the old version, change `CACHE = "nurse-assess-v3"` in `sw.js` to `v4`, commit and push again.

### Real APK file

Open [pwabuilder.com](https://www.pwabuilder.com), paste your GitHub Pages link, choose **Package for stores > Android**, set **Signing key** to **New**, and download the zip. Install the file that ends in `signed.apk`. Keep the keystore file and its password: you need them for every update.

## Your data and many patients

Patients are stored in the browser's IndexedDB on the device you use, one record per patient, so only the patient you edit is rewritten. It was tested with 1,000 filled patients: the list opens instantly, shows 40 at a time, and has search and sort (recent, name, most abnormal). Clearing browser data deletes everything, so use **Backup or restore** on the home screen. **Download backup file** saves a .json file, and the same screen restores from a file.

The app is static, so any number of people can use the same link. Each person's patients stay on their own device. Nothing is shared between users, and there is no server.

## Laboratory ranges

The ranges in `js/data.js` are typical adult values to help flag results. Children, pregnancy and each laboratory differ. Follow the ranges printed on the laboratory report.

## NANDA-I labels

The app keeps every label from your course slides and assignment, and adds newer labels:

- NANDA-I 2021-2023 (12th edition) labels from its table of contents.
- NANDA-I 2024-2026 (13th edition) new and renamed labels, from nandaenfermeria.com.
- Labels retired in 2024-2026 are still shown, marked as retired.
- When an older label has a newer name, the diagnosis card shows a suggested newer label. These suggestions are matched by the app and may not be exact, so check your NANDA-I book.
- Any diagnosis you type yourself is added to your own library.

Labels are shown by name only. Definitions and defining characteristics are in the NANDA-I book.
