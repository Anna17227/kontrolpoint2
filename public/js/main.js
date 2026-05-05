const apiButton = document.querySelector('#apiButton');

if (apiButton) {
  apiButton.addEventListener('click', async () => {
    try {
      const response = await fetch('/api');
      const message = await response.text();

      if (response.ok && message === 'Запрос прошел успешно') {
        console.log(message);
      }
    } catch (error) {
      console.error('Ошибка при запросе к API:', error);
    }
  });
}
