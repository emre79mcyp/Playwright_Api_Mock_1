import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json';
import { request } from 'http';

test.beforeEach(async ({ page }) => {
    await page.route('https://*-**/api/tags', async (route) => {
        await route.fulfill({
            body: JSON.stringify(tags),
        });
    });

    await page.goto('https://conduit.bondaracademy.com/', {
        waitUntil: 'networkidle',
    });
    await page.getByText('Sign in').click();
    await page.getByRole('textbox', { name: 'Email' }).fill('emre66@emre.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
    await page.getByRole('button').click();
});
test('has title', async ({ page }) => {
    await page.route(
        'https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
        async (route) => {
            const respone = await route.fetch();
            const responeBody = await respone.json();
            responeBody.articles[0].title = 'This is a MOCK test title';
            responeBody.articles[0].description = 'This is a MOCK description';

            await route.fulfill({
                body: JSON.stringify(responeBody),
            });
        }
    );
    await page.getByText('Global Feed').click();
    await expect(page.locator('.navbar-brand')).toHaveText('conduit');
    await expect(page.locator('app-article-list h1').first()).toContainText(
        'This is a MOCK test title'
    );
    await expect(page.locator('app-article-list p').first()).toContainText(
        'This is a MOCK description'
    );
});

test('delete article', async ({ page, request }) => {
    const response = await request.post(
        'https://conduit-api.bondaracademy.com/api/users/login',
        {
            data: {
                user: { email: 'emre66@emre.com', password: '12345678' },
            },
        }
    );
    const responseBody = await response.json();
    const accessToken = responseBody.user.token;

    const articleResponse = await request.post(
        'https://conduit-api.bondaracademy.com/api/articles/',
        {
            data: {
                article: {
                    title: 'thweeee mmmmmmm',
                    description: 'reeeee',
                    body: 'ceeeeee',
                    tagList: [],
                },
            },
            headers: {
                Authorization: `Token ${accessToken}`,
            },
        }
    );
    expect(articleResponse.status()).toEqual(201);
    await page.getByText('Global Feed').click();
    await page.getByText('thweeee mmmmmmm').click();
    await page.getByRole('button', { name: 'Delete Article' }).first().click();
    await expect(page.locator('app-article-list h1').first()).not.toContainText(
        'thweeee mmmmmmm'
    );
});

test('create article', async ({ page }) => {
    await page.getByText('New Article').click();
    await page
        .getByRole('textbox', { name: 'Article Title' })
        .fill('Playwright is awesome');
    await page
        .getByRole('textbox', { name: "What's this article about?" })
        .fill('About the Playwright');
    await page
        .getByRole('textbox', {
            name: 'Write your article (in markdown)',
        })
        .fill('Playwright for automation');

    await page.getByRole('button', { name: 'Publish Article' }).click();

    await expect(page.locator('.article-page h1')).toContainText(
        'Playwright is awesome'
    );

    await page.getByText('Home').click();
    await page.getByText('Global Feed').click();
    await expect(page.locator('app-article-list h1').first()).toContainText(
        'Playwright is awesome'
    );
});
