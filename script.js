document.addEventListener('DOMContentLoaded', () => {
    const loadBtn = document.getElementById('load-btn');
    const container = document.getElementById('movie-container');
    const loadingText = document.getElementById('loading-text');
    const errorText = document.getElementById('error-text');

    async function fetchMovies() {
        loadingText.style.display = 'block';
        errorText.style.display = 'none';
        container.innerHTML = '';
        loadBtn.disabled = true;

        try {
            const response = await fetch('https://api.tvmaze.com/shows?page=0');
            
            if (!response.ok) {
                throw new Error('Ошибка сервера: ' + response.status);
            }

            const data = await response.json();
            const topMovies = data.slice(0, 6);

            topMovies.forEach(movie => {
                const card = document.createElement('div');
                card.className = 'movie-card';
                card.innerHTML = `
                    <h3>${movie.name}</h3>
                    <p>Рейтинг: ${movie.rating.average || 'Нет данных'}</p>
                    <p>Год: ${movie.premiered ? movie.premiered.split('-')[0] : 'Неизвестно'}</p>
                `;
                container.appendChild(card);
            });

        } catch (error) {
            console.error(error);
            errorText.style.display = 'block';
            errorText.textContent = '❌ Ошибка: ' + error.message;
        } finally {
            loadingText.style.display = 'none';
            loadBtn.disabled = false;
        }
    }

    loadBtn.addEventListener('click', fetchMovies);
    fetchMovies();
});
