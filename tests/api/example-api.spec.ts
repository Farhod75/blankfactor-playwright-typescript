import { test, expect } from '@playwright/test';

test.describe('API Tests Example', () => {
  test('GET request example', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
  });

  test('POST request example', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: 'Test Post',
        body: 'This is a test',
        userId: 1
      }
    });
    
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.title).toBe('Test Post');
  });
});