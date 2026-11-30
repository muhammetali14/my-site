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
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
            
            if (!response.ok) {
                throw new Error('Ошибка сервера: ' + response.status);
            }

            const data = await response.json();
            const topMovies = data.slice(0, 6);

            topMovies.forEach(movie => {
                const card = document.createElement('div');
                card.className = 'movie-card';
                card.innerHTML = `
                    <h3>${movie.title}</h3>
                    <p>ID: ${movie.id}</p>
                    <p>Описание: ${movie.body.slice(0, 50)}...</p>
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