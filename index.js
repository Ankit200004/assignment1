import puppeteer from "puppeteer";

// Website URL we want to take screenshot of
const targetURL = "https://www.wionews.com";

// Name of the output file
const outputFile = "screenshot.png";

(async () => {
  // Start the browser in headless mode (no visible window)
  const browser = await puppeteer.launch({
    headless: true, 
    args: ["--no-sandbox", "--disable-setuid-sandbox"] // make it run in more systems safely
  });

  // Open a new tab in the browser
  const page = await browser.newPage();

  // Go to the target website and wait until it finishes loading
  await page.goto(targetURL, {
    waitUntil: "networkidle0", // wait until the page stops loading
    timeout: 60000 // wait max 60 seconds before giving up
  });

  // Take a screenshot of the full page (not just what we see)
  await page.screenshot({
    path: outputFile,
    fullPage: true 
  });

  // Show message in terminal
  console.log(`✅ Screenshot saved as ${outputFile}`);

  // Close the browser
  await browser.close();
})();
