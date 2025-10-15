function(instance, properties) {
    instance.canvas.empty()
    //Background Image for Element
    const icon = new Image(properties.bubble.width(), properties.bubble.height() -5 )
    icon.src = 'https:////meta-q.cdn.bubble.io/f1718583190131x192996194478766140/Brandarrow%20-%20Bubble.io%20Plugin%20-%20BBCode%20to%20Markdown%20-%20Logo.png'
    instance.canvas.append(icon)
}