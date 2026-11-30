// Adicionar tarefas
$('form').on('submit', function(e){
    e.preventDefault()

    let nomeTarefa = $('#nomeTarefa').val()

    let linha = $('<li>', {class: 'linha-tarefa'})
    let checkbox = $('<input>', {type: 'checkbox'})
    let texto = $('<span>').text(nomeTarefa)
    let btnRemover = $('<button>', {
        type: 'button',
        text: '❌',
        class: 'btn-remover'
    })

    $(linha).append(checkbox, texto, btnRemover)
    $('ul').append(linha)

    $('#nomeTarefa').val('')
})

// Concluir tarefas
$('ul').on('click', 'li', function(e){

    if ($(e.target).is('button')) {
        return
    }

    let checkbox = $(this).find('input[type="checkbox"]')
    let texto = $(this).find('span')

    if (!$(e.target).is('input[type="checkbox"]')) {
        checkbox.prop('checked', !checkbox.prop('checked'))
    }

    if (checkbox.prop('checked')) {
        texto.css('text-decoration', 'line-through')
    } else {
        texto.css('text-decoration', 'none')
    }
})

// Remover tarefas
$('ul').on('click', '.btn-remover', function(){
    $(this).closest('li').remove()
})