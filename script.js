// Basic recipe data (you can expand these or load from a JSON file later)
const RECIPES = {
	1: {
		title: 'Shakshuka',
		ingredients: [
			'2 tbsp olive oil',
			'1 onion, sliced',
			'2 garlic cloves, minced',
			'1 red pepper, sliced',
			'1 can chopped tomatoes',
			'4-6 eggs',
			'spices: cumin, paprika, salt, pepper',
		],
		steps: ['Sauté onion and pepper', 'Add garlic and spices', 'Pour tomatoes and simmer', 'Crack eggs and poach until set']
	},
	2: {
		title: 'Herb Roast Chicken',
		ingredients: ['1 whole chicken', 'butter', 'fresh herbs', 'salt, pepper', 'lemon'],
		steps: ['Preheat oven', 'Rub chicken with butter and herbs', 'Roast until internal temp 75°C/165°F', 'Rest before carving']
	},
	3: {
		title: 'Chocolate Olive Oil Cake',
		ingredients: ['flour', 'cocoa', 'sugar', 'olive oil', 'eggs', 'espresso powder'],
		steps: ['Mix dry ingredients', 'Whisk wet ingredients', 'Combine and bake', 'Cool and serve']
	}
};

document.addEventListener('DOMContentLoaded', () => {
	// Modal behavior
	const modal = document.getElementById('recipeModal');
	const modalBody = document.getElementById('modalBody');
	const closeBtn = document.querySelector('.modal-close');

	function openModal(content) {
		modalBody.innerHTML = content;
		modal.setAttribute('aria-hidden', 'false');
	}

	function closeModal() {
		modal.setAttribute('aria-hidden', 'true');
		modalBody.innerHTML = '';
	}

	document.querySelectorAll('.open-recipe').forEach(btn => {
		btn.addEventListener('click', (e) => {
			const card = e.target.closest('.card');
			const id = card.getAttribute('data-recipe-id');
			const recipe = RECIPES[id];
			if (!recipe) return;
			const html = `
				<h2>${recipe.title}</h2>
				<h4>Ingredients</h4>
				<ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
				<h4>Method</h4>
				<ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
			`;
			openModal(html);
		});
	});

	closeBtn.addEventListener('click', closeModal);
	modal.addEventListener('click', (e) => {
		if (e.target === modal) closeModal();
	});

	// Contact form
	const form = document.getElementById('contactForm');
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const data = new FormData(form);
		const name = data.get('name').trim();
		const email = data.get('email').trim();
		const message = data.get('message').trim();
		if (!name || !email || !message) {
			alert('Please fill all fields.');
			return;
		}
		// For a portfolio, we'll just show a thank-you message. Replace with fetch() to send to a server.
		form.reset();
		alert('Thanks, ' + name + '! Your message has been noted.');
	});

	// Smooth scrolling for nav
	document.querySelectorAll('.main-nav a').forEach(a => {
		a.addEventListener('click', (e) => {
			e.preventDefault();
			const id = a.getAttribute('href').slice(1);
			const el = document.getElementById(id);
			if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
		});
	});
});

