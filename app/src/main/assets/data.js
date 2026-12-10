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
  ]
};
