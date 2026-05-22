// Função auxiliar para reindexar os labels
function reindexInputs() {
    $("#inputsCode .input-group").each(function (i) {
        $(this).find("label").text(`Pokémon Code ${i + 1}`);
    });
}

function createInputGroup(index, removable = true) {
    return `
        <div class="input-group mb-2 d-flex flex-column">
            <label class="form-label me-2">Pokémon Code ${index}</label>
            <div class="d-flex flex-row gap-2">
                <input type="text" class="form-control" name="pokemon[]">
                ${removable ? '<button type="button" class="btn btn-danger remove-input">X</button>' : ''}
            </div>
            <div class="invalid-feedback d-block text-danger small" style="display:none !important"></div>
        </div>
    `;
}

// Limpa todos os erros de validação
function clearValidationErrors() {
    $("input[name='pokemon[]']").each(function () {
        $(this).removeClass("is-invalid");
        $(this).closest(".input-group").find(".invalid-feedback").text("").hide();
    });
}

// Valida se todos os inputs estão preenchidos
// Retorna true se válido, false se houver erro
function validateInputs() {
    let isValid = true;

    $("input[name='pokemon[]']").each(function () {
        const value = $(this).val().trim();
        const feedback = $(this).closest(".input-group").find(".invalid-feedback");

        if (value === "") {
            $(this).addClass("is-invalid");
            feedback.text("This field is mandatory.").show();
            isValid = false;
        } else {
            $(this).removeClass("is-invalid");
            feedback.text("").hide();
        }
    });

    return isValid;
}

// Coleta os IDs do DataTable já existentes
function getExistingTableIds() {
    const table = $('#poketable_id').DataTable();
    const existingIds = [];

    table.rows().every(function () {
        existingIds.push(String(this.data().id));
    });

    return existingIds;
}

// Filtra e retorna apenas os pokemons que ainda não estão na tabela
// Exibe alerta caso algum já exista
function filterDuplicates(pokemons) {
    const existingIds = getExistingTableIds();
    const duplicates = pokemons.filter(id => existingIds.includes(String(id)));
    const newPokemons = pokemons.filter(id => !existingIds.includes(String(id)));

    if (duplicates.length > 0) {
        Swal.fire({
            title: 'Duplicated IDs!',
            text: `These follow IDs already in the table: ${duplicates.join(", ")}`,
            icon: 'warning',
            confirmButtonText: 'OK'
        });
    }

    return newPokemons;
}

// Adiciona os pokemons retornados pela API na DataTable
function addPokemonsToTable(pokemonList) {
    const table = $('#poketable_id').DataTable();

    pokemonList.forEach(function (pokemon) {
        let exists = false;

        table.rows().every(function () {
            if (this.data().id == pokemon.id) {
                exists = true;
            }
        });

        if (!exists) {
            table.row.add({
                id: pokemon.id,
                name: pokemon.name,
                type: pokemon.type,
                picture: pokemon.picture
            }).draw(false);
        }
    });
}

// Coleta os valores dos inputs
function collectInputValues() {
    const pokemons = [];

    $("input[name='pokemon[]']").each(function () {
        const value = $(this).val().trim();
        if (value !== "") {
            pokemons.push(value);
        }
    });

    return pokemons;
}

// ——— Eventos ———

$('#staticBackdrop').on('shown.bs.modal', function () {
    if ($("#inputsCode .input-group").length === 0) {
        $("#inputsCode").append(createInputGroup(1, false));
    }
});

$("#addInput").on("click", function () {
    const index = $("#inputsCode .input-group").length + 1;
    if (index - 1 >= 5) {
        Swal.fire({
            title: 'Limit ID!',
            text: 'You are only allowed to send 5 IDs at a time.',
            icon: 'info',
            confirmButtonText: 'OK'
        });
        return;
    }
    $("#inputsCode").append(createInputGroup(index));
});

$(document).on("click", ".remove-input", function () {
    $(this).closest(".input-group").remove();
    reindexInputs();
});

$('#staticBackdrop').on('hidden.bs.modal', function () {
    const container = $("#inputsCode");
    container.empty();
    container.append(createInputGroup(1, false));
});

$("#submit_id").on("click", function () {
    clearValidationErrors();

    if (!validateInputs()) return;

    const rawPokemons = collectInputValues();
    const pokemons = filterDuplicates(rawPokemons);

    if (pokemons.length === 0) return;

    $.ajax({
        url: "/pokemons",
        type: "POST",
        data: { "pokemons[]": pokemons },
        dataType: "json",
        success: function (response) {
            if (!response.success) {
                alert("Erro");
                return;
            }
            addPokemonsToTable(response.data);
            $("#staticBackdrop").modal("hide");
        }
    });
}); 

// Remove a linha do DataTable pelo ID do pokémon
function removePokemonFromTable(id) {
    const table = $('#poketable_id').DataTable();

    table.rows().every(function () {
        if (this.data().id == id) {
            this.remove();
        }
    });

    table.draw(false);
}

$(document).on('click', '.del-pokemon', function () {
    const id = $(this).data('id');

    Swal.fire({
        title: 'Remove Pokémon?',
        text: `Are you sure you want to remove ID #${id}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, remove',
        cancelButtonText: 'Cancel'
    }).then(function (result) {
        if (result.isConfirmed) {
            removePokemonFromTable(id);
        }
    });
});