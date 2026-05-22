$(document).ready(function () {
    $('#poketable_id').DataTable({
        scrollY: '400px',
        scrollCollapse: true,
        columns: [
            { data: 'id' },
            { data: 'name' },
            { data: 'type' },
            {
                data: 'picture',
                render: function (url) {
                    return `<img src="${url}" width="70">`;
                }
            },
            {
                data: null,
                render: function (row) {
                    return `<button class="btn btn-sm del-pokemon" data-id="${row.id}">
                                <img class ="pokeball-icon"src="/public/assets/img/openpokeball.png">
                            </button>`;
                }
            }
        ],
        language: {
            emptyTable: "No Pokémon found",
            zeroRecords: "No Pokémon found"
        }
    });
});

$(document).on('click', '.view-pokemon', function () {
    const id = $(this).data('id');
    console.log('Pokémon selecionado:', id);
});