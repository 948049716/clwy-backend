const articleFilterBody = (body) => {

    const { title, content } = body
    return { title, content }
}
module.exports = {
    articleFilterBody
}