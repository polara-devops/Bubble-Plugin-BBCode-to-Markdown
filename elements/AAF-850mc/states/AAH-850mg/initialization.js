function(properties, context) {
  const text = properties.bbcode_text;

  const replacements = [
    { regex: /\[b\](.*?)\[\/b\]/g, replacement: '**$1**' },
    { regex: /\[i\](.*?)\[\/i\]/g, replacement: '*$1*' },
    { regex: /\[u\](.*?)\[\/u\]/g, replacement: '<u>$1</u>' },
    { regex: /\[s\](.*?)\[\/s\]/g, replacement: '~~$1~~' },
    { regex: /\[url\](.*?)\[\/url\]/g, replacement: '[$1]($1)' },
    { regex: /\[url=(.*?)\](.*?)\[\/url\]/g, replacement: '[$2]($1)' },
    { regex: /\[img\](.*?)\[\/img\]/g, replacement: '![]($1)' },
    { regex: /\[quote\](.*?)\[\/quote\]/g, replacement: '> $1' },
    { regex: /\[quote=(.*?)\](.*?)\[\/quote\]/g, replacement: '> **$1**: $2' },
    { regex: /\[code\](.*?)\[\/code\]/g, replacement: '```\n$1\n```' },
    { regex: /\[color=(.*?)\](.*?)\[\/color\]/g, replacement: '<span style="color:$1">$2</span>' },
    { regex: /\[size=(.*?)\](.*?)\[\/size\]/g, replacement: '<span style="font-size:$1">$2</span>' },
    { regex: /\[list\](.*?)\[\/list\]/gs, replacement: function(match, p1) {
      const items = p1.split('[*]').filter(function(item) {
        return item.trim().length > 0;
      });
      return items.map(function(item) {
        return '- ' + item.trim();
      }).join('\n');
    }},
    { regex: /\[list=1\](.*?)\[\/list\]/gs, replacement: function(match, p1) {
      const items = p1.split('[*]').filter(function(item) {
        return item.trim().length > 0;
      });
      return items.map(function(item, index) {
        return (index + 1) + '. ' + item.trim();
      }).join('\n');
    }},
  ];

  let markdown = text;

  replacements.forEach(function(replacement) {
    markdown = markdown.replace(replacement.regex, replacement.replacement);
  });

  return('markdown', markdown);
}