/* @ds-bundle: {"format":4,"namespace":"Holubicak","components":[{"name":"Button"},{"name":"Tag"},{"name":"Card"},{"name":"Navbar"},{"name":"Hero"},{"name":"Field"},{"name":"Notice"}]} */
(function(){
  var h=window.React.createElement;
  function cx(){return Array.prototype.filter.call(arguments,Boolean).join(' ');}
  function Button(p){
    var cls=cx('hl-btn','hl-btn--'+(p.variant||'primary'),p.size&&'hl-btn--'+p.size,p.square&&'hl-btn--square',p.className);
    if(p.href&&!p.disabled)return h('a',{className:cls,href:p.href,'aria-label':p.ariaLabel},p.children);
    return h('button',{className:cls,type:p.type||'button',disabled:p.disabled,onClick:p.onClick,'aria-label':p.ariaLabel},p.children);
  }
  function Tag(p){return h('span',{className:cx('hl-tag','hl-tag--'+(p.tone||'neutral'),p.className)},p.children);}
  function Card(p){
    var media=p.image?h('div',{className:cx('hl-card__media',p.contain&&'hl-card__media--contain')},h('img',{src:p.image,alt:p.imageAlt||''})):null;
    var inner=[media,h('div',{className:'hl-card__body',key:'b'},
      p.kicker&&h('span',{className:'hl-label hl-card__kicker'},p.kicker),
      h('h3',{className:'hl-card__title'},p.title),
      p.children&&h('p',{className:'hl-card__text'},p.children),
      p.meta&&h('span',{className:'hl-card__meta'},p.meta))];
    return h(p.href?'a':'article',{className:cx('hl-card',p.className),href:p.href,style:p.href?{textDecoration:'none'}:undefined},inner);
  }
  function Navbar(p){
    return h('nav',{className:cx('hl-nav',p.className),'aria-label':'Hlavní navigace'},
      h('a',{className:'hl-nav__brand',href:p.homeHref||'#'},p.logo&&h('img',{src:p.logo,alt:''}),p.brand||'Holubičák'),
      h('ul',{className:'hl-nav__links'},(p.links||[]).map(function(l){return h('li',{key:l.label},h('a',{className:'hl-link',href:l.href||'#','aria-current':l.label===p.active?'page':undefined},l.label));})),
      p.cta&&h(Button,{variant:'primary',size:'sm',href:p.cta.href||'#'},p.cta.label));
  }
  function Hero(p){
    return h('section',{className:cx('hl-hero',p.className)},
      h('div',{className:'hl-hero__text'},
        p.kicker&&h('span',{className:'hl-label hl-hero__kicker'},p.kicker),
        h('h1',{className:'hl-hero__title'},p.title),
        p.lead&&h('p',{className:'hl-hero__lead'},p.lead),
        h('div',{className:'hl-hero__actions'},p.cta&&h(Button,{href:p.cta.href||'#'},p.cta.label),p.secondary&&h(Button,{variant:'ghost',href:p.secondary.href||'#'},p.secondary.label))),
      h('div',{className:cx('hl-hero__media',p.cover&&'hl-hero__media--cover')},p.image&&h('img',{src:p.image,alt:p.imageAlt||''})));
  }
  function Field(p){
    var id=p.id||('hl-'+String(p.label).replace(/\W+/g,'-'));
    return h('div',{className:cx('hl-field',p.error&&'hl-field--error',p.className)},
      h('label',{className:'hl-field__label',htmlFor:id},p.label),
      h('input',{className:'hl-field__input',id:id,type:p.type||'text',placeholder:p.placeholder,defaultValue:p.defaultValue,'aria-invalid':p.error?'true':undefined,'aria-describedby':id+'-d'}),
      h('span',{id:id+'-d',className:p.error?'hl-field__error':'hl-field__hint'},p.error?('Chyba: '+p.error):p.hint));
  }
  var WORDS={success:'Hotovo',danger:'Chyba',warning:'Pozor',info:'Info'};
  function Notice(p){
    var t=p.tone||'info';
    return h('div',{className:cx('hl-notice','hl-notice--'+t,p.className),role:t==='danger'?'alert':'status'},h('span',{className:'hl-notice__word'},p.word||WORDS[t]),h('span',null,p.children));
  }
  window.Holubicak={Button:Button,Tag:Tag,Card:Card,Navbar:Navbar,Hero:Hero,Field:Field,Notice:Notice};
})();
