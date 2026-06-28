function carregar() {
    let mensagem = document.querySelector('div#mensagem')
    let imagem = document.querySelector('img#imagem')
    let data = new Date()
    let hora = data.getHours()
    let body = document.querySelector('body')


    mensagem.innerHTML = `Agora são ${hora}:00 horas!`

    if (hora >= 0 && hora < 12) {
        mensagem.innerHTML = `Boa dia! Agora são ${hora}:00 da manha`
        imagem.src = 'image/manha.png'
        body.style.background = '#f1ed9d'
    } else if (hora >= 12 && hora <= 18) {
        mensagem.innerHTML = `Boa tarde! Agora são ${hora}:00 da tarde`
        imagem.src = 'image/tarde.png'
        body.style.background = '#D98D57'
    } else {
        mensagem.innerHTML = `Boa noite! Agora são ${hora}:00 da noite`
        imagem.src = 'image/noite.png'
        body.style.background = '#234079'
    }
}



carregar()