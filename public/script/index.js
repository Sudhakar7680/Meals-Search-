document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('searchButton');
    const searchMeal = document.getElementById('searchMeal');
    const mealInfo = document.getElementById('meal-info');
    const errorMessage = document.getElementById('error-message');

    
    async function fetchMealData(mealName) {
        const apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.meals) {
                displayMealInfo(data.meals);
                errorMessage.classList.add('d-none');
            } else {
                
                errorMessage.classList.remove('d-none');
                mealInfo.innerHTML = '';
            }
        } catch (error) {
            console.error('Error fetching meal data:', error);
        }
    }

   
    function displayMealInfo(meals) {
        mealInfo.innerHTML = ''; 

        meals.forEach(meal => {
            const ingredients = getIngredients(meal);
            const measures=getMeasures(meal);
            const mealHTML = `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                        <div class="card-body">
                            <h5 class="card-title">${meal.strMeal}</h5>
                            <p class="card-text"><strong>Category:</strong> ${meal.strCategory || 'N/A'}</p>
                            <p class="card-text"><strong>Area:</strong> ${meal.strArea || 'N/A'}</p>
                            <p class="card-text"><strong>Instructions:</strong> ${meal.strInstructions}</p>
                            <p class="card-text"><strong>Ingredients:</strong></p>
                            <ul>${ingredients}</ul>
                            <p class="card-text"><strong>Measures:</strong></p>
                            <ul>${measures}</ul>
                            <button class="btn btn-primary" onclick="window.open('${meal.strYoutube}', '_blank')">Watch Recipe</button>
                        </div>
                    </div>
                </div>
            `;
            mealInfo.innerHTML += mealHTML;
        });
    }

    
    function getIngredients(meal) {
        let ingredientsHTML = '';
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            
            if (ingredient) {
                ingredientsHTML += `<li>${ingredient} </li>`;
            }
        }
        return ingredientsHTML || '<li>No ingredients found.</li>';
    }
    
    function getMeasures(meal) {
        let measuresHTML = '';
        for (let i = 1; i <= 20; i++) {
            const measure = meal[`strMeasure${i}`];
            if (measure) {
                measuresHTML += `<li> ${measure}</li>`;
            }
        }
        return measuresHTML  || '<li>No measures found.</li>';
    }

    
    searchButton.addEventListener('click', () => {
        const mealName = searchMeal.value.trim();
        if (mealName) {
            fetchMealData(mealName);
        } else {
            alert('Please enter a meal name');
        }
    });
});
