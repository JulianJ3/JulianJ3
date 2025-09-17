//Pokemon Type Weakness and Resistance
const pokemonData = [
	{
		name: 'Pikachu',
		types: ['Electric'],
		weaknesses: ['Ground'],
		resistances: ['Flying', 'Steel', 'Electric']
	},
	{
		name: 'Charizard',
		types: ['Fire', 'Flying'],
		weaknesses: ['Water', 'Electric', 'Rock'],
		quadWeaknesses: ['Rock'], 
		resistances: ['Fire', 'Grass', 'Fighting', 'Bug', 'Steel', 'Fairy']
	},
	{
		name: 'Bulbasaur',
		types: ['Grass', 'Poison'],
		weaknesses: ['Fire', 'Ice', 'Flying', 'Psychic'],
		resistances: ['Water', 'Electric', 'Grass', 'Fighting', 'Fairy']
	},
    {
        name: 'Rotom',
        types: ['Electric', 'Ghost'],
        weaknesses: ['Dark', 'Ghost', 'Ground'],
        resistances: ['Electric', 'Flying', 'Poison', 'Bug'],
        immunities: ['Normal', 'Fighting']
    },
    {
        name: 'Spiritomb',
        types: ['Ghost', 'Dark'],
        weaknesses: ['Fairy', 'Ghost', 'Dark'],
        resistances: ['Poison', 'Bug'],
        immunities: ['Normal', 'Fighting', 'Psychic']
    },
    {
        name: 'Ivysaur',
        types: ['Grass', 'Poison'],
        weaknesses: ['Fire', 'Ice', 'Flying', 'Psychic'],
        resistances: ['Water', 'Electric', 'Grass', 'Fighting', 'Fairy']
    },
    {
        name: 'Gengar',
    types: ['Ghost', 'Poison'],
    weaknesses: ['Ghost', 'Dark', 'Ground'],
    resistances: ['Grass', 'Poison', 'Bug', 'Fairy'],
    immunities: ['Normal', 'Fighting']
    },
    {
        name: 'Onix',
        types: ['Rock', 'Ground'], 
        weaknesses: ['Water', 'Grass', 'Ice', 'Fighting', 'Ground', 'Steel'],
        resistances: ['Normal', 'Fire', 'Poison', 'Flying'],
        immunities: ['Electric']
    },
    {
        name: 'Scizor',
        types: ['Bug', 'Steel'],    
        weaknesses: ['Fire'],
        resistances: ['Normal', 'Grass', 'Ice', 'Flying', 'Psychic', 'Bug', 'Rock', 'Dragon', 'Steel', 'Fairy'],
        immunities: ['Poison']
    },
    {
        name: 'Tyranitar',
        types: ['Rock', 'Dark'],    
        weaknesses: ['Fighting', 'Ground', 'Bug', 'Steel', 'Fairy'],
        resistances: ['Normal', 'Fire', 'Poison', 'Flying', 'Ghost', 'Dark'],
        immunities: ['Psychic']
    },
    {
        name: 'Garchomp',
        types: ['Dragon', 'Ground'],
        weaknesses: ['Ice', 'Dragon', 'Fairy'],
        resistances: ['Fire', 'Poison', 'Rock', 'Electric'],
        immunities: ['Electric']
    },
    {
        name: 'Lucario',
        types: ['Fighting', 'Steel'],
        weaknesses: ['Fire', 'Fighting', 'Ground'],
        resistances: ['Normal', 'Grass', 'Ice', 'Flying', 'Psychic', 'Bug', 'Rock', 'Dragon', 'Steel', 'Fairy'],
        immunities: ['Poison']
    },
    {
        name: 'Aegislash',
        types: ['Steel', 'Ghost'],
        weaknesses: ['Fire', 'Dark', 'Ghost', 'Ground'],
        resistances: ['Normal', 'Grass', 'Ice', 'Flying', 'Psychic', 'Bug', 'Rock', 'Dragon', 'Steel', 'Fairy'],
        immunities: ['Poison','Fighting','Normal']
    }
];

// Search
function searchPokemon() {
	const input = document.getElementById('searchInput').value.trim().toLowerCase();
	const result = pokemonData.find(p => p.name.toLowerCase() === input);
	const resultDiv = document.getElementById('result');
	if (result) {
        let html = `
            <h2>${result.name}</h2>
            <strong>Type:</strong> ${result.types.join(', ')}<br>
            <strong>Weaknesses:</strong> ${result.weaknesses.join(', ')}<br>
        `;
		if (result.quadWeaknesses && result.quadWeaknesses.length > 0) {
			html += `<strong style="color:#c0392b">4x Weaknesses:</strong> ${result.quadWeaknesses.join(', ')}<br>`;
		}
		html += `<strong>Resistances:</strong> ${result.resistances.join(', ')}`;
		if (result.immunities && result.immunities.length > 0) {
			html += `<br><strong style=\"color:#800080\">Immunities:</strong> ${result.immunities.join(', ')}`;
		}
		resultDiv.innerHTML = html;
	} else {
		resultDiv.innerHTML = '<span>Pokémon not found. Try another name.</span>';
	}
}

// Enter
window.onload = function() {
    document.getElementById('searchInput').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') searchPokemon();
    });
    // my Pokémon counter
    const counterDiv = document.getElementById('pokemonCounter');
    if (counterDiv) {
        counterDiv.textContent = `Currently Available Pokémon: ${pokemonData.length}`;
    }
};
