Používej tento systém pro web **Lukostřelecké stezky Holubičák**: veselý, lesní, trochu rozpustilý web o 3D lukostřelbě, jehož tváří je holub s lukem. Začni tady, pak čti `tokens.json` a komponenty v `components/`.

## Tón a texty

- Piš česky, krátce a s úsměvem. Heslo značky je **„Dobří holubi se vracejí !!!“** – použij ho v hero, patičce a na odznacích přesně takto; vykřičníky patří jen jemu.
- Tykej návštěvníkům („Projdi si stezku“, „Napiš nám“). Žádný korporátní tón.
- Nadpisy v `display` písmu píš normální větou s velkým začátkem; nadpisky (`label`), štítky a tlačítka VERZÁLKAMI.
- Tlačítka mají 1–3 slova a sloveso nebo cíl: „Zobrazit stezku“, „Kontakt“. Bez emoji.
- Nevymýšlej fakta. Ceny, termíny a délky tratí patří jen z podkladů spolku.

## Barva

- Značka stojí na zelené z písmen v logu: `leaf` pro výplně a velké plochy, `leaf-text` pro zelený text a odkazy (je tmavší, aby splnil 4,5:1).
- Stránka je `surface` (krémová); střídavé sekce `surface-sunken`; karty `surface-raised`; text `ink`, doplňkový `ink-muted`.
- Tmavé „lesní“ sekce, hero a patičku dělej na `forest`; text na ní jen `on-forest`, `on-forest-muted`, `amber`, `lime`.
- `amber` je barva výzvy k akci (tlačítka, šipky, zvýrazněné číslo), `lime` je zvýraznění (podtržení odkazu, štítek). Na `amber`, `lime` a `leaf` patří tmavý text `on-amber`, `on-lime`, `on-leaf`, nikdy bílý.
- `orange`, `bark`, `slate`, `stone` jsou barvy maskota (toulec, boty, peří): ilustrace a dekor, ne text.
- Sezónní odznaky mají vlastní podklady `season-jaro`, `season-leto`, `season-podzim`, `season-zima` s textem `on-season`. Na hlavní stránce střídej odznak podle ročního období.
- Stavy `success`, `danger`, `warning`, `info` vždy doprovoď slovem nebo ikonou; barva sama nestačí.
- Tmavé téma `les` přepíná stejné názvy tokenů; nikdy nepiš hex přímo do komponent.

## Písmo

- Nadpisy v `display` (Abril Fatface, kontrastní patková): `display-xl` pro hero, `display-lg`, `h1`, `h2`, `h3`. Nikdy tučně, nikdy kurzívou; písmo je už samo tučné.
- Alternativa bez patek: když patková `display` nesedí, přepni nadpisy na `display-sans` (Rubik 700, doporučená) nebo `display-sport` (Barlow Condensed 700, jen krátké nadpisy VERZÁLKAMI) atributem `data-display="sans"` / `"sport"` na kořenovém elementu; styly `display-xl-sans` … `h3-sans` mají stejné velikosti. Variant nemíchej na jednom webu. Rubik i Barlow Condensed mají českou diakritiku: `https://fonts.googleapis.com/css2?family=Rubik:wght@700&family=Barlow+Condensed:wght@700&display=swap`.
- Text v `body` (Mulish) 17/28; úvodní věta `lead`; popisky `body-sm`; nadpisky a štítky `label` (800, rozestup .14em, verzálky).
- Obě písma načti z Google Fonts a přidej fallbacky z `type.families`: `https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Mulish:wght@400;700;800&display=swap`. Obě podporují českou diakritiku; u `display` nesnižuj `lineHeight` pod 1,05 (háčky nad Ř a Č).

## Rozestupy, tvary, stíny

- Rozestupy jen z `space-*`; svislé odsazení sekcí `space-24` na desktopu, `space-16` na mobilu.
- Rohy: karty a tlačítka `radius-md`, pole a štítky `radius-sm`/`radius-pill`, panely `radius-lg`. Kruh `radius-round` je tvar značky (odznak): používej ho pro odznaky, avatary a dekorativní terče.
- Stín `shadow-card` pro karty v klidu, `shadow-lift` pro hover a pro panel, který přesahuje přes fotku. Nic dalšího nestínuj.
- Okraje jsou hairline `line`; jen okraje polí a ovládacích prvků jsou `line-strong`.
- Obrys focusu: 2px solid `focus` (na `forest` `focus-inverse`), offset 2px, vždy viditelný.

## Rozložení a fotografie

- Hero je půlený: vlevo světlý panel s textem, vpravo tmavá `forest` plocha s odznakem nebo fotkou; panel může mírně přesahovat se stínem `shadow-lift`.
- Fotky jsou z lesa, trati a zvířat, plnobarevné a bez filtrů; text na fotce vždy na tmavém překryvu `forest`. Obrázky v kartách mají poměr 16:10.
- Obsah drž ve sloupci do 1200px; text v odstavcích do 70 znaků.
- Pohyb jen jemný: změna barvy a stínu 150–200 ms, žádné animace při načtení.

## Logo a maskot

- Hlavní podoba je holub se zelenou čepicí a zelenými conversky: `holub-profil.png` (s heslem, na světlé pozadí), `holub-silueta.svg` (jednobarevná). Odznaky `odznak-*` jsou sezónní a hero.
- Logo nikdy nepřebarvuj, nepřekresluj, nenatahuj. Kolem nechej volné místo alespoň výšky čepice; nejmenší výška lišty 44px.
- Verze s čelenkou (`odznak-indian.png`) a s kovbojským kloboukem (`holub-lukem-zlatem.png`) používej jen tam, kde už jsou zavedené.

## Ikony

- Používej sadu `assets/Ikony/` (19 obrysových ikon z 3D lukostřelby: terč, šíp, luk, toulec, pohár, registrace, stezka, místo, kalendář, jelen, strom, holub s čepicí, skupina holubů, stopky, výsledky, kontakt, pravidla, ceník, šipka). Na tmavých plochách `forest` a v tmavém tématu `les` bereš `assets/Ikony-svetle/`.
- Velikost 24px nebo 48px, čára 1,5px; ikonu nepřebarvuj, neškáluj pod 20px a nestav ji bez slova vedle; žádná emoji.
- Doporučené významy: `zavody` pro závody a výsledky turnajů, `registrace` pro přihlášku, `stezka` pro trať, `misto` pro mapu a příjezd, `terc` pro kategorie a obecně lukostřelbu, `holub-capice` pro maskota a `holubi` pro tým a členy spolku.

## Použití na webu (WordPress)

- Hodnoty z `tokens.json` převeď na CSS proměnné (`--leaf`, `--surface`, `--space-4`, `--radius-md` …) a načti je globálně; názvy proměnných drž stejné jako názvy tokenů, aby šly beze změn přenést do globálních stylů v Oxygen Builderu.
- Třídy komponent mají prefix `hl-` (`hl-btn`, `hl-card`, `hl-hero`); vlastní CPT a meta klíče pojmenuj podle konvence projektu s prefixem `sk_`.
