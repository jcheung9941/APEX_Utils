async function insert(node) {
    let output
    await fetch(`snippets/${node}.html`)
        .then(response => {return response.text()})
        .then(html => {output = new DOMParser().parseFromString(html, 'text/html').querySelector(node)})
    return output
}
insert('nav').then(e =>{
    document.querySelector('nav').replaceWith(e)
})
insert('footer').then(e =>{
    document.querySelector('footer').replaceWith(e)
})
