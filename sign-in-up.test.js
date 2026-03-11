const puppeteer = require("puppeteer");
const path = require("path");

jest.setTimeout(30000); 

let browser;
let page;

describe("Automation tests for Sign In / Sign Up page", () => {
    
    beforeAll(async () => {
        browser = await puppeteer.launch({
            headless: true, // Required for GitHub Actions
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        page = await browser.newPage();

        // Resolves the path to your specific HTML file
        const filePath = "file://" + path.resolve(__dirname, "./client/src/sing-in-up/sign-in-up.html");
        await page.goto(filePath, { waitUntil: "load" });
    });

    afterAll(async () => {
        if (browser) await browser.close();
    });

    test("page title should be correct", async () => {
        const title = await page.title();
        // Matches the <title> tag in your HTML exactly
        expect(title).toBe("Modern login page"); 
    });

    test("sign up form inputs should exist", async () => {
        const nameInput = await page.$("input[name='userName']");
        const emailInput = await page.$(".sign-up input[name='userEmail']");
        const passwordInput = await page.$(".sign-up input[name='userPassword']");
        
        expect(nameInput).not.toBeNull();
        expect(emailInput).not.toBeNull();
        expect(passwordInput).not.toBeNull();
    });

    test("sign in form inputs should exist", async () => {
        const emailInput = await page.$(".sign-in input[name='userEmail']");
        const passwordInput = await page.$(".sign-in input[name='userPassword']");
        
        expect(emailInput).not.toBeNull();
        expect(passwordInput).not.toBeNull();
    });

    test("toggle buttons for sign in/up panels should exist", async () => {
        const loginToggleBtn = await page.$("#login");
        const registerToggleBtn = await page.$("#register");
        
        expect(loginToggleBtn).not.toBeNull();
        expect(registerToggleBtn).not.toBeNull();
    });
});