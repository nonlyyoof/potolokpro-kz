document.getElementById('tgbot-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  try {

    const name = form.querySelector('[type="name"]').value;
    const phone = form.querySelector('[type="phone"]').value;
    const question = form.querySelector('[type="question"]').value;

    const message = `
📢 Новая заявка:
—————————
▪ Имя: ${name}
▪ Телефон: ${phone}
▪ Вопрос: ${question || 'не указан'}
—————————
    `.trim();

    
    const botToken = '8239214054:AAHsuCTS2EG2e9Q_5qxwmy3sge-7ydXp38M';
    const chatId = '1043339237';

    
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest' 
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message
      })
    });


    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.description || 'Ошибка Telegram');
    }


    alert('✅ Заявка отправлена!');
    form.reset();

  } catch (error) {
    console.error('Ошибка:', error);
    alert('❌ Ошибка: ' + error.message);
  } finally {

    submitBtn.disabled = false;
    submitBtn.textContent = 'Отправить';
  }
});