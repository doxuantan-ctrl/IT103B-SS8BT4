const player = [
    "Messi - Forward - 25",
    "Ronaldo - Forward - 30",
    "Neymar - Forward - 18",
    "De Bruyne - Midfielder - 8",
    "Kante - Midfielder - 2",
    "Van Dijk - Defender - 5",
    "Alisson - Goalkeeper - 0",
];

function getReversedNames(player) {
    return player.map((value) => value.split(" - ")[0]).reverse()
}

console.log(getReversedNames(player))