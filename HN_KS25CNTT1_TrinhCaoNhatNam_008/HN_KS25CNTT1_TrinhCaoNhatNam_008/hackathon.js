const allowedTypes = ["Electric", "Fire", "Water", "Psychic", "Normal"];
let pokemonTeam = [
    { id: "P001", name: "Pikachu", type: "Electric", level: 25, hp: 35 },
    { id: "P004", name: "Charmander", type: "Fire", level: 18, hp: 39 },
    { id: "P007", name: "Squirtle", type: "Water", level: 20, hp: 44 },
    { id: "P025", name: "Bulbasaur", type: "Grass", level: 22, hp: 45 }
];
function isValidLevel(level) {
    return Number.isInteger(level) && level >= 1 && level <= 100;
}
function isValidHP(hp) {
    return typeof hp === "number" && hp > 0;
}
function isValidType(type) {
    return allowedTypes.includes(type);
}
function addPokemon() {
    let idPokemon = +prompt("Nhập vào id Pokemon muốn thêm:")
    if (pokemonTeam.some(p => p.id === idPokemon.id)) {
        console.log("ID đã tồn tại, vui lòng chọn ID khác.");
        return;
    }
    let namePokemon = +prompt("Nhập vào tên Pokemon muốn thêm:")
    if (pokemonTeam.some(p => p.name === namePokemon.name)) {
        console.log("Tên Pokémon đã có trong đội.");
        return;
    }
    let levelPokemon = +prompt("Nhập vào cấp độ Pokemon:")
    if (isValidLevel(levelPokemon.level)) {
        console.log("Cấp độ phải là số nguyên từ 1 đến 100.");
        return;
    }
}
function deletePokemon(oldPokemon){
    if(pokemonTeam.some(p => p.name.toLowerCase() !== oldPokemon.name.toLowerCase())){
        console.log("Pokémon không có trong đội.")
    }
}
function displayTeam() {
    if (pokemonTeam.length === 0) {
        console.log("Đội hình trống.");
        return;
    }

    const sortedTeam = [...pokemonTeam].sort((a, b) => b.level - a.level);

    console.table(sortedTeam);
}

let choice = +prompt("1.Đội hình Pokemon\n 2.Thêm Pokemon\n 3.Xóa Pokemon\n 4.HIển thị danh sách đội\n 5.Cập nhật thông tin Pokemon\n 6.Tìm kiếm Pokemon\n 7.Lọc Pokemon theo hệ\n 8.Tính tổng sức mạnh đội hình\n 9.Sắp xếp đội hình theo cấp độ\n 10.Kiểm tra độ cân bằng đội hình theo hệ ")
switch(choice){
    case 1:
        break;
    case 2:
        addPokemon();
        break;
    case 3:
        deletePokemon(oldPokemon);
        break;
    case 4:
        displayTeam()
        break;
}while(choice !== 0);
