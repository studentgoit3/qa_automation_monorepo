import { test } from '@playwright/test';

test('тестові дані для перевірки логіну', async () => {
    const testEmails = [
        'user@example.com',
        'admin.test@domain.org',
        'invalid-email.com',
        'user@',
        '',
    ];

    console.log(`Початкові testEmails:`, testEmails);

    testEmails.push(`another@example.com`);

    console.log(`Після push testEmails:`, testEmails);

    // let, бо значення лічильника буде переприсвоюватися в Кроці 4 (const забороняє переприсвоєння)
    let checksPassed = 0;
});

test('перевірка кількості знайдених рецептів', async () => {
    const recipesFoundText = '7';
    const recipesFound = Number(recipesFoundText);
    const expectedCount =12;

    if (recipesFound === 0) {
        console.log(`Рецептів не знайдено`);
        } else if (recipesFound === expectedCount) {
        console.log(`Знайдено очікувану кількість рецептів: ${recipesFound}`);   
        } else{
                console.log(`Знайдено іншу кількість рецептів: ${recipesFound}`);
    }

    const recipeAuthor = null;
    console.log(`Автор: ${recipeAuthor || 'Автор невідомий'}`);
  });

  test('перебір email через continue і break', async () => {
    const testEmails = [
        'user@example.com',
        '',
        'admin.test@domain.org',
        'invalid-email.com',
        'user@',
        '',
        'another@example.com',
        'extra@example.com',
    ];

    let checksPassed = 0;

    for (const email of testEmails) {
        if (email === ''){
            console.log('Пропускаємо порожній email');
            continue;
        }

        if (email === 'another@example.com') {
            console.log(`Зупиняємо цикл на цільовому email: ${email}`);
            break;
        }

        checksPassed += 1;
        console.log(`Перевірено email: ${email} | checksPassed: ${checksPassed}`);
    }
    console.log('Підсумковий checksPassed:', checksPassed);
  });

  test('Зменшення часу приготування через цикли',  async () => {
    // Цикл while
    let cookingTimeWhile = 90;
    
    while (cookingTimeWhile >=30) {
        console.log(`while - час приготування: ${cookingTimeWhile} хв`);
        cookingTimeWhile -= 10; //рядок, який гарантовано наближає умову до завершення
    }
    console.log(`while завершено, перше значення менше за 30: ${cookingTimeWhile}`);

    // Цикл do...while
    let cookingTimeDoWhile = 90;

    do {
        console.log(`do...while - час приготування: ${cookingTimeDoWhile} хв`);
        cookingTimeWhile -= 10; // рядок, який гарантовано наближає умову до завершення
    } while (cookingTimeWhile >= 30);

// Результати while і do...while розійдуться, якщо початкове значення вже менше за 30 (наприклад, 20): while не виконається жодного разуб а do...while виконається один раз і зменьшить значення до 10
console.log(`do...while завершено, перше значення менше 30: ${cookingTimeDoWhile}`);
    });

