# 프롬프트 템플릿

> **Version**: 1.0
> **Purpose**: 실험에 사용할 표준화된 프롬프트 템플릿

---

## 템플릿 A: Flux 2 최적화

### 구조

```
[Core] + [Style] + [Color] + [Technical] + [Frame] + [Mood]
```

### 템플릿

```
Tarot card illustration of {subject}, {pose_action}, {objects_symbols}, {background}, {atmosphere}.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: {suit_color_primary} with antique gold (#C4A962) accents, deep midnight background (#14141F), warm gold highlights (#D4B96C).

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation, gold decorative frame with {suit} symbols.

Mood: {mood_keywords}.
```

### 예시: The Fool (00_fool)

```
Tarot card illustration of a young traveler standing at the edge of a cliff,
wearing colorful medieval clothing, holding a white rose in one hand and
carrying a small bundle on a stick over shoulder, a small white dog jumping
at their feet, mountains in the background with a bright sun in the sky,
serene and hopeful atmosphere.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Antique gold (#C4A962) with warm gold highlights (#D4B96C),
deep midnight background (#14141F), touches of emerald and sapphire.

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with celestial symbols (sun, stars, moon).

Mood: Innocent, adventurous, free-spirited, new beginnings.
```

---

## 템플릿 B: Imagen 4 최적화

### 구조

```
[Scene Description] + [Art Direction] + [Visual Elements] + [Color Scheme] + [Composition] + [Atmosphere]
```

### 템플릿

```
A tarot card featuring {subject} in {pose_action}, holding {objects}, surrounded by {environment}.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style with organic flowing lines, Byzantine geometric patterns, rich jewel tones.

Visual elements: Elaborate gold leaf decorations, intricate floral motifs, {suit}-themed ornamental border, {element} symbolic imagery.

Color scheme: Dominated by {suit_color} ({hex}), complemented by antique gold (#C4A962), set against deep midnight blue (#14141F) background.

Composition: Vertical 2:3 tarot card format, subject centered, ornate golden frame with corner decorations, {suit} symbol at top and bottom.

Atmosphere: {atmosphere_description}.
```

### 예시: The Fool (00_fool)

```
A tarot card featuring a young traveler standing at the edge of a cliff,
one foot lifted as if about to step into the void, holding a white rose
in their right hand and a bundle on a stick over their left shoulder,
surrounded by a playful white dog and distant mountains under a radiant sun.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones.

Visual elements: Elaborate gold leaf decorations forming clouds and sun rays,
intricate floral motifs (roses and lilies) along the borders, Major Arcana-themed
ornamental border with celestial symbols (stars, moon, sun), mountain peaks
rendered in mosaic style.

Color scheme: Dominated by antique gold (#C4A962) and warm yellows, complemented
by emerald green for the cliff grass and sapphire blue for the sky, set against
deep midnight blue (#14141F) border background.

Composition: Vertical 2:3 tarot card format, traveler centered slightly right,
ornate golden frame with art nouveau corner decorations featuring spiral motifs,
"0 - THE FOOL" text in elegant font at bottom, sun symbol at top.

Atmosphere: Innocent, carefree, optimistic, filled with potential and new
beginnings, a sense of divine protection despite the apparent danger.
```

---

## 5장 실험 카드 프롬프트

### 1. The Fool (00_fool)

#### 기본 정보
- **Subject**: Young traveler at cliff edge
- **Objects**: White rose, bundle on stick
- **Companions**: Small white dog
- **Background**: Mountains, bright sun
- **Mood**: Innocent, adventurous, new beginnings

#### 템플릿 A (Flux 2)
```
Tarot card illustration of a young traveler standing at the edge of a cliff,
wearing colorful medieval clothing, holding a white rose in one hand and
carrying a small bundle on a stick over shoulder, a small white dog jumping
at their feet, mountains in the background with a bright sun in the sky,
serene and hopeful atmosphere.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Antique gold (#C4A962) with warm gold highlights (#D4B96C),
deep midnight background (#14141F), touches of emerald and sapphire.

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with celestial symbols (sun, stars, moon).

Mood: Innocent, adventurous, free-spirited, new beginnings.
```

#### 템플릿 B (Imagen 4)
```
A tarot card featuring a young traveler standing at the edge of a cliff,
one foot lifted as if about to step into the void, holding a white rose
in their right hand and a bundle on a stick over their left shoulder,
surrounded by a playful white dog and distant mountains under a radiant sun.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones.

Visual elements: Elaborate gold leaf decorations forming clouds and sun rays,
intricate floral motifs (roses and lilies) along the borders, Major Arcana-themed
ornamental border with celestial symbols (stars, moon, sun), mountain peaks
rendered in mosaic style.

Color scheme: Dominated by antique gold (#C4A962) and warm yellows, complemented
by emerald green for the cliff grass and sapphire blue for the sky, set against
deep midnight blue (#14141F) border background.

Composition: Vertical 2:3 tarot card format, traveler centered slightly right,
ornate golden frame with art nouveau corner decorations featuring spiral motifs,
"0 - THE FOOL" text in elegant font at bottom, sun symbol at top.

Atmosphere: Innocent, carefree, optimistic, filled with potential and new
beginnings, a sense of divine protection despite the apparent danger.
```

---

### 2. The Magician (01_magician)

#### 기본 정보
- **Subject**: Robed magician at a table
- **Objects**: 4 elemental tools (wand, cup, sword, pentacle)
- **Symbols**: Infinity symbol above head, roses and lilies
- **Pose**: One hand raised to sky (holding wand), other pointing to earth
- **Mood**: Manifestation, mastery, focus

#### 템플릿 A (Flux 2)
```
Tarot card illustration of a robed magician standing at a table displaying
four elemental tools (a wand, a golden cup, a sword, and a pentacle),
one hand raised to the sky holding a wand, the other hand pointing downward
to the earth, infinity symbol floating above their head, wearing a red cloak
over white robes, roses and lilies surrounding the table, golden mystical
background with light rays.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Antique gold (#C4A962) with deep red accents, white highlights,
deep midnight background (#14141F), jewel tones for the four elements
(amber for fire, sapphire for water, amethyst for air, emerald for earth).

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with infinity symbol motifs.

Mood: Powerful, focused, masterful, manifesting will into reality.
```

#### 템플릿 B (Imagen 4)
```
A tarot card featuring a magician in ornate robes standing behind a wooden table,
right hand raised skyward holding a glowing wand, left hand pointing to the ground,
four elemental tools arranged on the table (wand upright, chalice filled with light,
sword gleaming, pentacle engraved), infinity symbol hovering as a golden halo,
surrounded by blooming roses and white lilies.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones,
emphasis on the "as above, so below" gesture.

Visual elements: Elaborate gold leaf decorations forming the infinity symbol
and radiating light, intricate floral motifs (red roses symbolizing passion,
white lilies symbolizing purity), Major Arcana-themed ornamental border with
the four elemental symbols in each corner.

Color scheme: Dominated by antique gold (#C4A962) and deep crimson red for
the cloak, white for the inner robe, each elemental tool glowing with its
respective color (amber wand, sapphire cup, amethyst sword, emerald pentacle),
set against deep midnight blue (#14141F) background.

Composition: Vertical 2:3 tarot card format, magician centered, table at lower
third, ornate golden frame with art nouveau corner decorations featuring
serpent eating its tail (ouroboros), "I - THE MAGICIAN" text at bottom,
infinity symbol at top.

Atmosphere: Intentional, focused, radiating potential and mastery, bridging
heaven and earth, perfect balance of will and manifestation.
```

---

### 3. Ace of Wands (01_wand)

#### 기본 정보
- **Subject**: Hand emerging from clouds holding a wand
- **Element**: Fire 🔥
- **Symbols**: Sprouting leaves, distant castle, mountains
- **Suit Color**: Amber (#F59E0B)
- **Mood**: Creative spark, potential, inspiration

#### 템플릿 A (Flux 2)
```
Tarot card illustration of a hand emerging from white clouds, firmly grasping
a wooden wand with fresh green leaves sprouting from it, distant castle on a hill
in the background, mountains on the horizon, rays of light emanating from the wand,
energetic and inspiring atmosphere.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Amber (#F59E0B) as primary fire element color, with antique gold
(#C4A962) accents, warm orange and yellow highlights, deep midnight background
(#14141F), emerald green for the sprouting leaves.

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with fire and wand symbols, salamanders (fire creatures)
in corners.

Mood: Creative, inspired, passionate, new beginnings in action or creativity.
```

#### 템플릿 B (Imagen 4)
```
A tarot card featuring a strong hand emerging from billowing white clouds,
grasping a sturdy wooden wand from which fresh green leaves and small buds
are sprouting, a distant medieval castle perched on a hill with mountains
beyond, rays of golden light radiating from the wand tip.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones,
emphasis on the fire element and creative potential.

Visual elements: Elaborate gold leaf decorations forming flame-like patterns
around the wand, intricate leafy motifs along the borders, Wands suit-themed
ornamental border with salamander symbols (fire elementals) in the corners,
clouds rendered in soft mosaic style.

Color scheme: Dominated by amber (#F59E0B) and fiery oranges, complemented
by antique gold (#C4A962) for the frame and light rays, emerald green for
the sprouting leaves, set against deep midnight blue (#14141F) border background.

Composition: Vertical 2:3 tarot card format, hand and wand centered vertically,
castle and mountains in upper background, ornate golden frame with art nouveau
corner decorations featuring flame spirals, "ACE of WANDS" text at bottom,
wand symbol at top.

Atmosphere: Dynamic, energetic, filled with creative potential and passion,
the spark of inspiration about to ignite.
```

---

### 4. Five of Cups (05_cup)

#### 기본 정보
- **Subject**: Cloaked figure standing before spilled cups
- **Element**: Water 💧
- **Objects**: 3 spilled cups (foreground), 2 upright cups (behind)
- **Background**: River, bridge
- **Suit Color**: Sapphire (#3B82F6)
- **Mood**: Loss, grief, but hope remains

#### 템플릿 A (Flux 2)
```
Tarot card illustration of a cloaked figure in dark robes standing with bowed head,
looking down at three golden cups spilled on the ground with liquid pouring out,
two upright cups standing behind them (unnoticed), a river flowing in the
background with a stone bridge, overcast sky, melancholic but contemplative atmosphere.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Sapphire blue (#3B82F6) as primary water element color, with
antique gold (#C4A962) for the cups, muted grays and blues for the cloak and sky,
deep midnight background (#14141F), silver-blue highlights for the water.

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with water and cup symbols, undines (water spirits) in corners.

Mood: Grief, loss, disappointment, yet with a subtle hint of hope (the two
upright cups behind), emotional depth.
```

#### 템플릿 B (Imagen 4)
```
A tarot card featuring a figure draped in a long dark cloak, head bowed in sorrow,
standing before three golden chalices lying on their sides with water spilling out,
while two more chalices remain upright and full behind the figure (unseen),
a flowing river and arched stone bridge in the misty background.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones,
emphasis on the water element and emotional depth.

Visual elements: Elaborate gold leaf decorations forming water ripples and
tear-like patterns, intricate wave motifs along the borders, Cups suit-themed
ornamental border with undine symbols (water elementals) in the corners,
spilled water rendered in flowing mosaic style.

Color scheme: Dominated by sapphire blue (#3B82F6) and deep azure tones,
complemented by antique gold (#C4A962) for the chalices, muted gray-blue
for the cloak, silver highlights for the river, set against deep midnight
blue (#14141F) border background.

Composition: Vertical 2:3 tarot card format, cloaked figure centered slightly
forward, three spilled cups in foreground, two upright cups subtly visible
behind, bridge in upper background, ornate golden frame with art nouveau
corner decorations featuring water spirals, "FIVE of CUPS" text at bottom,
cup symbol at top.

Atmosphere: Melancholic, introspective, heavy with loss and regret, yet with
a subtle undercurrent of hope and resilience (the two standing cups represent
what remains).
```

---

### 5. Knight of Swords (knight_sword)

#### 기본 정보
- **Subject**: Knight on horseback charging forward
- **Element**: Air 🌬️
- **Objects**: Raised sword, flowing cape
- **Background**: Stormy clouds, wind-swept trees
- **Suit Color**: Amethyst (#8B5CF6)
- **Mood**: Decisive, swift, intellectual force

#### 템플릿 A (Flux 2)
```
Tarot card illustration of a knight in shining armor riding a powerful horse
at full gallop, holding a raised sword high in the air, cape billowing behind
in the wind, stormy gray clouds and bent trees in the background, birds scattered
by the charging knight, dynamic and forceful atmosphere.

Style: Gustav Klimt art nouveau fusion, golden leaf patterns, Byzantine mosaic
elements, jewel-toned colors, ornate decorative borders, mystical yet not vague.

Color palette: Amethyst purple (#8B5CF6) as primary air element color, with
antique gold (#C4A962) accents, silver for the armor and sword blade, stormy
grays and whites for clouds, deep midnight background (#14141F), wind-swept
motion lines.

Technical: Portrait aspect ratio 2:3, high detail, intricate ornamentation,
gold decorative frame with air and sword symbols, sylphs (air spirits) in corners.

Mood: Swift, decisive, intellectual, charging forward with determination and focus.
```

#### 템플릿 B (Imagen 4)
```
A tarot card featuring an armored knight mounted on a galloping white horse,
sword raised high overhead pointing skyward, purple cape streaming behind,
stormy clouds swirling in the sky, bare trees bending in the fierce wind,
small birds fleeing the knight's path.

Art direction: Inspired by Gustav Klimt's golden period, art nouveau style
with organic flowing lines, Byzantine geometric patterns, rich jewel tones,
emphasis on the air element and dynamic motion.

Visual elements: Elaborate gold leaf decorations forming wind swirls and
feather-like patterns, intricate cloud motifs along the borders, Swords
suit-themed ornamental border with sylph symbols (air elementals) in the
corners, motion lines rendered in flowing mosaic style to convey speed.

Color scheme: Dominated by amethyst purple (#8B5CF6) for the cape and sky,
complemented by antique gold (#C4A962) for the armor details, silver for
the sword and armor plates, stormy gray-white for clouds and horse, set
against deep midnight blue (#14141F) border background.

Composition: Vertical 2:3 tarot card format, knight and horse centered in
dynamic diagonal composition (lower left to upper right), stormy sky in
upper background, bent trees at lower corners, ornate golden frame with
art nouveau corner decorations featuring wind spirals and sword motifs,
"KNIGHT of SWORDS" text at bottom, sword symbol at top.

Atmosphere: Intense, rapid, intellectually forceful, charging ahead with
unwavering determination, cutting through obstacles with clarity and speed,
the embodiment of swift decisive action.
```

---

## 변수 치환 가이드

프롬프트 생성 시 다음 변수를 치환합니다:

| 변수 | 값 (예시) |
|-----|----------|
| `{subject}` | "a young traveler", "a robed magician" |
| `{pose_action}` | "standing at cliff edge", "raising hands" |
| `{objects_symbols}` | "white rose, bundle", "four elemental tools" |
| `{background}` | "mountains and sun", "roses and lilies" |
| `{atmosphere}` | "serene and hopeful", "powerful and focused" |
| `{suit_color_primary}` | "Amber (#F59E0B)", "Sapphire (#3B82F6)" |
| `{suit}` | "Wands", "Cups", "Swords", "Pentacles", "Major Arcana" |
| `{element}` | "Fire", "Water", "Air", "Earth", "Mixed" |
| `{mood_keywords}` | "innocent, adventurous", "grief, loss, hope" |

---

## 사용 방법

1. 카드 선택 (5장 중 1장)
2. 템플릿 선택 (A: Flux 2 / B: Imagen 4)
3. 변수 치환
4. 생성 파라미터 설정:
   - 해상도: 512×768, 768×1152, 또는 1024×1536
   - Seed: 고정값 (예: 42) - 재현성 확보
5. API 호출 및 이미지 생성
6. 평가 및 기록

---

## References

- [실험 계획](./04-prompt-engineering-experiment.md)
- [평가 기준](./evaluation-criteria.md)
- [기존 프롬프트 분석](../research/internal/01-zenga-docs-analysis.md#22-샘플-프롬프트)
