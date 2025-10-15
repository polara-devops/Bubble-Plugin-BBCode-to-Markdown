function(properties, context) {
  const text = properties.markdown_text;

  const replacements = [
    { regex: /\*\*(.*?)\*\*/g, replacement: '[b]$1[/b]' },
    { regex: /\*(.*?)\*/g, replacement: '[i]$1[/i]' },
    { regex: /<u>(.*?)<\/u>/g, replacement: '[u]$1[/u]' },
    { regex: /~~(.*?)~~/g, replacement: '[s]$1[/s]' },
    { regex: /\[(.*?)\]\((.*?)\)/g, replacement: '[url=$2]$1[/url]' },
    { regex: /!\[\]\((.*?)\)/g, replacement: '[img]$1[/img]' },
    { regex: /^> (.*?)/gm, replacement: '[quote]$1[/quote]' },
    { regex: /^> \*\*(.*?)\*\*: (.*?)/gm, replacement: '[quote=$1]$2[/quote]' },
    { regex: /```(.*?)```/gs, replacement: '[code]$1[/code]' },
    { regex: /<span style="color:(.*?)">(.*?)<\/span>/g, replacement: '[color=$1]$2[/color]' },
    { regex: /<span style="font-size:(.*?)">(.*?)<\/span>/g, replacement: '[size=$1]$2[/size]' },
    { regex: /^- (.*?)/gm, replacement: '[list]\n[*]$1\n[/list]' },
    { regex: /^(\d+)\. (.*?)/gm, replacement: '[list=1]\n[*]$2\n[/list]' }
  ];

  let bbcode = text;

  replacements.forEach(function(replacement) {
    bbcode = bbcode.replace(replacement.regex, replacement.replacement);
  });

  return('bbcode', bbcode);
}