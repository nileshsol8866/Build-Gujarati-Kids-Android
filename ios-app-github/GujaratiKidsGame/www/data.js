// Gujarati Kids Learning Game Dataset
// Includes Gujarati Numbers (0-10), Vowels (Svar), and Consonants (Kakko)

window.GUJARATI_DATA = {
  fonts: [
    { id: 'sans', label: 'Clean', guLabel: 'સરળ', cssClass: 'font-sans-guj' },
    { id: 'serif', label: 'Book', guLabel: 'પુસ્તક', cssClass: 'font-serif-guj' },
    { id: 'playful', label: 'Playful', guLabel: 'રમતિયાળ', cssClass: 'font-playful-guj' }
  ],

  numbers: [
    { char: '૦', value: 0, roman: 'Shunya', guName: 'શૂન્ય', enName: 'Zero', emoji: '🫧', color: '#FF9AA2' },
    { char: '૧', value: 1, roman: 'Ek', guName: 'એક', enName: 'One', emoji: '🍎', color: '#FFB7B2' },
    { char: '૨', value: 2, roman: 'Be', guName: 'બે', enName: 'Two', emoji: '🎈', color: '#FFDAC1' },
    { char: '૩', value: 3, roman: 'Tran', guName: 'ત્રણ', enName: 'Three', emoji: '⭐', color: '#E2F0CB' },
    { char: '૪', value: 4, roman: 'Char', guName: 'ચાર', enName: 'Four', emoji: '🦋', color: '#B5EAD7' },
    { char: '૫', value: 5, roman: 'Panch', guName: 'પાંચ', enName: 'Five', emoji: '🌸', color: '#C7CEEA' },
    { char: '૬', value: 6, roman: 'Chha', guName: 'છ', enName: 'Six', emoji: '🐥', color: '#FFD6A5' },
    { char: '૭', value: 7, roman: 'Saat', guName: 'સાત', enName: 'Seven', emoji: '🍓', color: '#FDFFB6' },
    { char: '૮', value: 8, roman: 'Aath', guName: 'આઠ', enName: 'Eight', emoji: '🍬', color: '#CAFFBF' },
    { char: '૯', value: 9, roman: 'Nav', guName: 'નવ', enName: 'Nine', emoji: '🐝', color: '#9BF6FF' },
    { char: '૧૦', value: 10, roman: 'Das', guName: 'દસ', enName: 'Ten', emoji: '🍪', color: '#BDB2FF' }
  ],

  vowels: [
    { char: 'અ', roman: 'A', word: 'અનાનસ', wordRoman: 'Ananas', enWord: 'Pineapple', emoji: '🍍', color: '#FFE066' },
    { char: 'આ', roman: 'Aa', word: 'આગગાડી', wordRoman: 'Aaggadi', enWord: 'Train', emoji: '🚂', color: '#FF9F1C' },
    { char: 'ઇ', roman: 'I', word: 'ઇયળ', wordRoman: 'Iyal', enWord: 'Caterpillar', emoji: '🐛', color: '#A8E6CF' },
    { char: 'ઈ', roman: 'Ee', word: 'ઈંટ', wordRoman: 'Eent', enWord: 'Brick', emoji: '🧱', color: '#FF8B94' },
    { char: 'ઉ', roman: 'U', word: 'ઉંદર', wordRoman: 'Undar', enWord: 'Mouse', emoji: '🐭', color: '#B8E0D2' },
    { char: 'ઊ', roman: 'Oo', word: 'ઊન', wordRoman: 'Oon', enWord: 'Wool', emoji: '🧶', color: '#D6EADF' },
    { char: 'એ', roman: 'E', word: 'એક', wordRoman: 'Ek', enWord: 'One', emoji: '1️⃣', color: '#EAC4D5' },
    { char: 'ઐ', roman: 'Ai', word: 'ઐરાવત', wordRoman: 'Airavat', enWord: 'Elephant', emoji: '🐘', color: '#95B8D1' },
    { char: 'ઓ', roman: 'O', word: 'ઓશિકું', wordRoman: 'Oshiku', enWord: 'Pillow', emoji: '🛏️', color: '#F7D6E0' },
    { char: 'ઔ', roman: 'Au', word: 'ઔષધ', wordRoman: 'Aushadh', enWord: 'Medicine', emoji: '💊', color: '#B2F7EF' }
  ],

  consonants: [
    { char: 'ક', roman: 'Ka', word: 'કમળ', wordRoman: 'Kamal', enWord: 'Lotus', emoji: '🪷', color: '#FFCAD4' },
    { char: 'ખ', roman: 'Kha', word: 'ખિસકોલી', wordRoman: 'Khiskoli', enWord: 'Squirrel', emoji: '🐿️', color: '#F4ACB7' },
    { char: 'ગ', roman: 'Ga', word: 'ગાય', wordRoman: 'Gaay', enWord: 'Cow', emoji: '🐄', color: '#D8E2DC' },
    { char: 'ઘ', roman: 'Gha', word: 'ઘર', wordRoman: 'Ghar', enWord: 'House', emoji: '🏠', color: '#FFE5D9' },
    { char: 'ચ', roman: 'Cha', word: 'ચકલી', wordRoman: 'Chakli', enWord: 'Sparrow', emoji: '🐦', color: '#BEE1E6' },
    { char: 'છ', roman: 'Chha', word: 'છત્રી', wordRoman: 'Chhatri', enWord: 'Umbrella', emoji: '☂️', color: '#CDDAFD' },
    { char: 'જ', roman: 'Ja', word: 'જહાજ', wordRoman: 'Jahaj', enWord: 'Ship', emoji: '🚢', color: '#A9DEF9' },
    { char: 'ઝ', roman: 'Jha', word: 'ઝાડ', wordRoman: 'Jhaad', enWord: 'Tree', emoji: '🌳', color: '#C1FBA4' },
    { char: 'ટ', roman: 'Ta', word: 'ટામેટું', wordRoman: 'Tametu', enWord: 'Tomato', emoji: '🍅', color: '#FF9AA2' },
    { char: 'ઠ', roman: 'Tha', word: 'ઠંડી', wordRoman: 'Thandi', enWord: 'Snow', emoji: '❄️', color: '#E0FBFC' },
    { char: 'ડ', roman: 'Da', word: 'ડમરું', wordRoman: 'Damaru', enWord: 'Damaru', emoji: '🥁', color: '#FFDAC1' },
    { char: 'ઢ', roman: 'Dha', word: 'ઢોલ', wordRoman: 'Dhol', enWord: 'Drum', emoji: '🪘', color: '#FFE6A7' },
    { char: 'ણ', roman: 'Na', word: 'બાણ', wordRoman: 'Baan', enWord: 'Arrow', emoji: '🏹', color: '#E2ECE9' },
    { char: 'ત', roman: 'Ta', word: 'તડબૂચ', wordRoman: 'Tadbuch', enWord: 'Watermelon', emoji: '🍉', color: '#B5EAD7' },
    { char: 'થ', roman: 'Tha', word: 'થાળી', wordRoman: 'Thali', enWord: 'Plate', emoji: '🍽️', color: '#C7CEEA' },
    { char: 'દ', roman: 'Da', word: 'દડો', wordRoman: 'Dado', enWord: 'Ball', emoji: '⚽', color: '#FDFFB6' },
    { char: 'ધ', roman: 'Dha', word: 'ધજા', wordRoman: 'Dhaja', enWord: 'Flag', emoji: '🚩', color: '#FFD6A5' },
    { char: 'ન', roman: 'Na', word: 'નળ', wordRoman: 'Nal', enWord: 'Tap', emoji: '🚰', color: '#9BF6FF' },
    { char: 'પ', roman: 'Pa', word: 'પતંગ', wordRoman: 'Patang', enWord: 'Kite', emoji: '🪁', color: '#CAFFBF' },
    { char: 'ફ', roman: 'Pha', word: 'ફૂલ', wordRoman: 'Phool', enWord: 'Flower', emoji: '🌸', color: '#FFC6FF' },
    { char: 'બ', roman: 'Ba', word: 'બસ', wordRoman: 'Bus', enWord: 'Bus', emoji: '🚌', color: '#FFADAD' },
    { char: 'ભ', roman: 'Bha', word: 'ભમરડો', wordRoman: 'Bhamardo', enWord: 'Spinning Top', emoji: '🪀', color: '#BDB2FF' },
    { char: 'મ', roman: 'Ma', word: 'માછલી', wordRoman: 'Machhli', enWord: 'Fish', emoji: '🐟', color: '#A0C4FF' },
    { char: 'ય', roman: 'Ya', word: 'યજ્ઞ', wordRoman: 'Yagna', enWord: 'Fire', emoji: '🔥', color: '#FFD6A5' },
    { char: 'ર', roman: 'Ra', word: 'રમકડું', wordRoman: 'Ramakdu', enWord: 'Toy', emoji: '🧸', color: '#FFCAD4' },
    { char: 'લ', roman: 'La', word: 'લાડુ', wordRoman: 'Ladu', enWord: 'Ladu Sweet', emoji: '🟡', color: '#FFE066' },
    { char: 'વ', roman: 'Va', word: 'વહાણ', wordRoman: 'Vahaan', enWord: 'Boat', emoji: '⛵', color: '#BEE1E6' },
    { char: 'શ', roman: 'Sha', word: 'શંખ', wordRoman: 'Shankh', enWord: 'Conch', emoji: '🐚', color: '#FDE2E4' },
    { char: 'ષ', roman: 'Sha', word: 'ષટકોણ', wordRoman: 'Shatkon', enWord: 'Hexagon', emoji: '⬡', color: '#E2ECE9' },
    { char: 'સ', roman: 'Sa', word: 'સસલું', wordRoman: 'Saslu', enWord: 'Rabbit', emoji: '🐰', color: '#D8E2DC' },
    { char: 'હ', roman: 'Ha', word: 'હાથી', wordRoman: 'Hathi', enWord: 'Elephant', emoji: '🐘', color: '#CDDAFD' },
    { char: 'ળ', roman: 'La', word: 'ફળ', wordRoman: 'Phal', enWord: 'Fruit', emoji: '🍇', color: '#E0BBE4' },
    { char: 'ક્ષ', roman: 'Ksha', word: 'ક્ષત્રિય', wordRoman: 'Kshatriya', enWord: 'Shield', emoji: '🛡️', color: '#FFDAC1' },
    { char: 'જ્ઞ', roman: 'Gna', word: 'જ્ઞાન', wordRoman: 'Gnaan', enWord: 'Book', emoji: '📖', color: '#B5EAD7' }
  ],

  engNumbers: [
    { char: '0', value: 0, lang: 'en', roman: 'Zero', guName: 'શૂન્ય', enName: 'Zero', emoji: '🫧', color: '#FF9AA2' },
    { char: '1', value: 1, lang: 'en', roman: 'One', guName: 'એક', enName: 'One', emoji: '🍎', color: '#FFB7B2' },
    { char: '2', value: 2, lang: 'en', roman: 'Two', guName: 'બે', enName: 'Two', emoji: '🎈', color: '#FFDAC1' },
    { char: '3', value: 3, lang: 'en', roman: 'Three', guName: 'ત્રણ', enName: 'Three', emoji: '⭐', color: '#E2F0CB' },
    { char: '4', value: 4, lang: 'en', roman: 'Four', guName: 'ચાર', enName: 'Four', emoji: '🦋', color: '#B5EAD7' },
    { char: '5', value: 5, lang: 'en', roman: 'Five', guName: 'પાંચ', enName: 'Five', emoji: '🌸', color: '#C7CEEA' },
    { char: '6', value: 6, lang: 'en', roman: 'Six', guName: 'છ', enName: 'Six', emoji: '🐥', color: '#FFD6A5' },
    { char: '7', value: 7, lang: 'en', roman: 'Seven', guName: 'સાત', enName: 'Seven', emoji: '🍓', color: '#FDFFB6' },
    { char: '8', value: 8, lang: 'en', roman: 'Eight', guName: 'આઠ', enName: 'Eight', emoji: '🍬', color: '#CAFFBF' },
    { char: '9', value: 9, lang: 'en', roman: 'Nine', guName: 'નવ', enName: 'Nine', emoji: '🐝', color: '#9BF6FF' },
    { char: '10', value: 10, lang: 'en', roman: 'Ten', guName: 'દસ', enName: 'Ten', emoji: '🍪', color: '#BDB2FF' }
  ],

  abcd: [
    { char: 'A', lang: 'en', roman: 'A', word: 'Apple', guWord: 'સફરજન', emoji: '🍎', color: '#FFADAD' },
    { char: 'B', lang: 'en', roman: 'B', word: 'Ball', guWord: 'દડો', emoji: '⚽', color: '#FFD6A5' },
    { char: 'C', lang: 'en', roman: 'C', word: 'Cat', guWord: 'બિલાડી', emoji: '🐱', color: '#FDFFB6' },
    { char: 'D', lang: 'en', roman: 'D', word: 'Dog', guWord: 'કૂતરો', emoji: '🐶', color: '#CAFFBF' },
    { char: 'E', lang: 'en', roman: 'E', word: 'Elephant', guWord: 'હાથી', emoji: '🐘', color: '#9BF6FF' },
    { char: 'F', lang: 'en', roman: 'F', word: 'Fish', guWord: 'માછલી', emoji: '🐟', color: '#A0C4FF' },
    { char: 'G', lang: 'en', roman: 'G', word: 'Grapes', guWord: 'દ્રાક્ષ', emoji: '🍇', color: '#BDB2FF' },
    { char: 'H', lang: 'en', roman: 'H', word: 'House', guWord: 'ઘર', emoji: '🏠', color: '#FFC6FF' },
    { char: 'I', lang: 'en', roman: 'I', word: 'Ice Cream', guWord: 'આઈસ્ક્રીમ', emoji: '🍦', color: '#FFCAD4' },
    { char: 'J', lang: 'en', roman: 'J', word: 'Juice', guWord: 'જ્યુસ', emoji: '🧃', color: '#FFDAC1' },
    { char: 'K', lang: 'en', roman: 'K', word: 'Kite', guWord: 'પતંગ', emoji: '🪁', color: '#E2F0CB' },
    { char: 'L', lang: 'en', roman: 'L', word: 'Lion', guWord: 'સિંહ', emoji: '🦁', color: '#FFE066' },
    { char: 'M', lang: 'en', roman: 'M', word: 'Mango', guWord: 'કેરી', emoji: '🥭', color: '#FFB7B2' },
    { char: 'N', lang: 'en', roman: 'N', word: 'Nest', guWord: 'માળો', emoji: '🪺', color: '#D8E2DC' },
    { char: 'O', lang: 'en', roman: 'O', word: 'Orange', guWord: 'નારંગી', emoji: '🍊', color: '#FFD6A5' },
    { char: 'P', lang: 'en', roman: 'P', word: 'Parrot', guWord: 'પોપટ', emoji: '🦜', color: '#B5EAD7' },
    { char: 'Q', lang: 'en', roman: 'Q', word: 'Queen', guWord: 'રાણી', emoji: '👑', color: '#F7D6E0' },
    { char: 'R', lang: 'en', roman: 'R', word: 'Rabbit', guWord: 'સસલું', emoji: '🐰', color: '#CDDAFD' },
    { char: 'S', lang: 'en', roman: 'S', word: 'Sun', guWord: 'સૂર્ય', emoji: '☀️', color: '#FFF3B0' },
    { char: 'T', lang: 'en', roman: 'T', word: 'Train', guWord: 'રેલગાડી', emoji: '🚂', color: '#A9DEF9' },
    { char: 'U', lang: 'en', roman: 'U', word: 'Umbrella', guWord: 'છત્રી', emoji: '☂️', color: '#E0BBE4' },
    { char: 'V', lang: 'en', roman: 'V', word: 'Van', guWord: 'વાન', emoji: '🚐', color: '#BEE1E6' },
    { char: 'W', lang: 'en', roman: 'W', word: 'Watch', guWord: 'ઘડિયાળ', emoji: '⌚', color: '#FFE5D9' },
    { char: 'X', lang: 'en', roman: 'X', word: 'Xylophone', guWord: 'ઝાયલોફોન', emoji: '🎶', color: '#C7CEEA' },
    { char: 'Y', lang: 'en', roman: 'Y', word: 'Yo-yo', guWord: 'યો-યો', emoji: '🪀', color: '#FDE2E4' },
    { char: 'Z', lang: 'en', roman: 'Z', word: 'Zebra', guWord: 'ઝીબ્રા', emoji: '🦓', color: '#E2ECE9' }
  ],

  colors: [
    { char: '❤️', swatch: '#ef4444', kind: 'color', guName: 'લાલ', roman: 'Laal', enName: 'Red', color: '#FFE5E5' },
    { char: '💙', swatch: '#3b82f6', kind: 'color', guName: 'વાદળી', roman: 'Vadali', enName: 'Blue', color: '#E5F0FF' },
    { char: '💚', swatch: '#22c55e', kind: 'color', guName: 'લીલો', roman: 'Lilo', enName: 'Green', color: '#E6FAEE' },
    { char: '💛', swatch: '#eab308', kind: 'color', guName: 'પીળો', roman: 'Pilo', enName: 'Yellow', color: '#FFFBE0' },
    { char: '🧡', swatch: '#f97316', kind: 'color', guName: 'કેસરી', roman: 'Kesari', enName: 'Orange', color: '#FFF0E5' },
    { char: '💜', swatch: '#a855f7', kind: 'color', guName: 'જાંબલી', roman: 'Jambli', enName: 'Purple', color: '#F5E8FF' },
    { char: '🩷', swatch: '#ec4899', kind: 'color', guName: 'ગુલાબી', roman: 'Gulabi', enName: 'Pink', color: '#FFE8F4' },
    { char: '🖤', swatch: '#1f2937', kind: 'color', guName: 'કાળો', roman: 'Kalo', enName: 'Black', color: '#ECEEF2' },
    { char: '🤍', swatch: '#ffffff', kind: 'color', guName: 'સફેદ', roman: 'Safed', enName: 'White', color: '#F4F7FB' },
    { char: '🤎', swatch: '#92400e', kind: 'color', guName: 'કથ્થઈ', roman: 'Kaththai', enName: 'Brown', color: '#F6EDE6' }
  ],

  animals: [
    { char: '🦁', kind: 'picture', guName: 'સિંહ', roman: 'Sinh', enName: 'Lion', color: '#FFE8B3' },
    { char: '🐘', kind: 'picture', guName: 'હાથી', roman: 'Hathi', enName: 'Elephant', color: '#DCE8FF' },
    { char: '🐯', kind: 'picture', guName: 'વાઘ', roman: 'Vagh', enName: 'Tiger', color: '#FFD8B8' },
    { char: '🐄', kind: 'picture', guName: 'ગાય', roman: 'Gaay', enName: 'Cow', color: '#E8F5E9' },
    { char: '🐶', kind: 'picture', guName: 'કૂતરો', roman: 'Kutro', enName: 'Dog', color: '#FFF3D6' },
    { char: '🐱', kind: 'picture', guName: 'બિલાડી', roman: 'Biladi', enName: 'Cat', color: '#FFE4EC' },
    { char: '🐒', kind: 'picture', guName: 'વાંદરો', roman: 'Vandro', enName: 'Monkey', color: '#F5E2D3' },
    { char: '🐰', kind: 'picture', guName: 'સસલું', roman: 'Saslu', enName: 'Rabbit', color: '#FCE4EC' },
    { char: '🐴', kind: 'picture', guName: 'ઘોડો', roman: 'Ghodo', enName: 'Horse', color: '#EFE2D8' },
    { char: '🐪', kind: 'picture', guName: 'ઊંટ', roman: 'Unt', enName: 'Camel', color: '#FFF0C2' },
    { char: '🐐', kind: 'picture', guName: 'બકરી', roman: 'Bakri', enName: 'Goat', color: '#E2ECE9' },
    { char: '🐻', kind: 'picture', guName: 'રીંછ', roman: 'Rinchh', enName: 'Bear', color: '#EAD8CE' }
  ],

  birds: [
    { char: '🦚', kind: 'picture', guName: 'મોર', roman: 'Mor', enName: 'Peacock', color: '#D6F5EE' },
    { char: '🦜', kind: 'picture', guName: 'પોપટ', roman: 'Popat', enName: 'Parrot', color: '#DCFAD8' },
    { char: '🐦', kind: 'picture', guName: 'ચકલી', roman: 'Chakli', enName: 'Sparrow', color: '#E3F2FD' },
    { char: '🕊️', kind: 'picture', guName: 'કબૂતર', roman: 'Kabutar', enName: 'Pigeon', color: '#EEF2F7' },
    { char: '🦆', kind: 'picture', guName: 'બતક', roman: 'Batak', enName: 'Duck', color: '#FFF7CC' },
    { char: '🐔', kind: 'picture', guName: 'મરઘી', roman: 'Marghi', enName: 'Hen', color: '#FFE5D9' },
    { char: '🦉', kind: 'picture', guName: 'ઘુવડ', roman: 'Ghuvad', enName: 'Owl', color: '#EFE3D8' },
    { char: '🦢', kind: 'picture', guName: 'હંસ', roman: 'Hans', enName: 'Swan', color: '#E8F7FF' },
    { char: '🦅', kind: 'picture', guName: 'ગરુડ', roman: 'Garud', enName: 'Eagle', color: '#F3E8DF' },
    { char: '🐦‍⬛', kind: 'picture', guName: 'કાગડો', roman: 'Kagdo', enName: 'Crow', color: '#E4E7EC' }
  ],

  daily: [
    { char: '🏠', kind: 'picture', guName: 'ઘર', roman: 'Ghar', enName: 'House', color: '#FFE8DC' },
    { char: '🛏️', kind: 'picture', guName: 'પલંગ', roman: 'Palang', enName: 'Bed', color: '#E8ECFF' },
    { char: '🪑', kind: 'picture', guName: 'ખુરશી', roman: 'Khurshi', enName: 'Chair', color: '#F5E6D8' },
    { char: '📖', kind: 'picture', guName: 'પુસ્તક', roman: 'Pustak', enName: 'Book', color: '#E0F7EE' },
    { char: '✏️', kind: 'picture', guName: 'પેન્સિલ', roman: 'Pencil', enName: 'Pencil', color: '#FFF6CC' },
    { char: '🥛', kind: 'picture', guName: 'દૂધ', roman: 'Doodh', enName: 'Milk', color: '#EFF6FF' },
    { char: '🥄', kind: 'picture', guName: 'ચમચી', roman: 'Chamchi', enName: 'Spoon', color: '#EDF2F7' },
    { char: '🧼', kind: 'picture', guName: 'સાબુ', roman: 'Sabu', enName: 'Soap', color: '#FFE6F2' },
    { char: '⏰', kind: 'picture', guName: 'ઘડિયાળ', roman: 'Ghadiyal', enName: 'Clock', color: '#FFE5E5' },
    { char: '☂️', kind: 'picture', guName: 'છત્રી', roman: 'Chhatri', enName: 'Umbrella', color: '#EFE3FF' },
    { char: '👓', kind: 'picture', guName: 'ચશ્મા', roman: 'Chashma', enName: 'Glasses', color: '#E0F2FE' },
    { char: '👟', kind: 'picture', guName: 'જૂતા', roman: 'Juta', enName: 'Shoes', color: '#DCFCE7' },
    { char: '📱', kind: 'picture', guName: 'ફોન', roman: 'Phone', enName: 'Phone', color: '#E5E7EB' },
    { char: '🪥', kind: 'picture', guName: 'બ્રશ', roman: 'Brush', enName: 'Toothbrush', color: '#CCFBF1' }
  ]
};
