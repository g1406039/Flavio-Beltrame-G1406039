// Photo catalogue: one entry for each image. Local photos take priority.
// Sources and licences are listed on Photo credits.
const PHOTOS = {
  "big-ben.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/A_view_of_Big_Ben.jpg/960px-A_view_of_Big_Ben.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5d/A_view_of_Big_Ben.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_view_of_Big_Ben.jpg",
    "alt": "Elizabeth Tower and the Houses of Parliament",
    "author": "Antiquary",
    "licence": "BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "title": "A view of Big Ben.jpg"
  },
  "big-ben-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Big_Ben_Clock_Face.jpg/960px-Big_Ben_Clock_Face.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Big_Ben_Clock_Face.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Big_Ben_Clock_Face.jpg",
    "alt": "Close-up of the clock face of Elizabeth Tower",
    "author": "Colin",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "Big Ben Clock Face.jpg"
  },
  "big-ben-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Palace_of_Westminster_and_Big_Ben_viewed_from_Westminster_Bridge.jpg/960px-Palace_of_Westminster_and_Big_Ben_viewed_from_Westminster_Bridge.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/99/Palace_of_Westminster_and_Big_Ben_viewed_from_Westminster_Bridge.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Palace_of_Westminster_and_Big_Ben_viewed_from_Westminster_Bridge.jpg",
    "alt": "Palace of Westminster and Big Ben from Westminster Bridge",
    "author": "APK",
    "licence": "BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "title": "Palace of Westminster and Big Ben viewed from Westminster Bridge.jpg"
  },
  "tower-of-london.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Tower_of_London_White_Tower.jpg/960px-Tower_of_London_White_Tower.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Tower_of_London_White_Tower.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tower_of_London_White_Tower.jpg",
    "alt": "The White Tower at the Tower of London",
    "author": "Bernard Gagnon",
    "licence": "BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "title": "Tower of London White Tower.jpg"
  },
  "tower-of-london-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Exterior_of_Tower_of_London.jpg/960px-Exterior_of_Tower_of_London.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Exterior_of_Tower_of_London.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_Tower_of_London.jpg",
    "alt": "Exterior of the Tower of London fortress",
    "author": "SkyRose18",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "title": "Exterior of Tower of London.jpg"
  },
  "tower-of-london-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Exterior_of_the_White_Tower_in_Tower_of_London.jpg/960px-Exterior_of_the_White_Tower_in_Tower_of_London.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Exterior_of_the_White_Tower_in_Tower_of_London.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_the_White_Tower_in_Tower_of_London.jpg",
    "alt": "Exterior of the White Tower viewed from the grounds",
    "author": "SkyRose18",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "title": "Exterior of the White Tower in Tower of London.jpg"
  },
  "buckingham-palace.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Buckingham_Palace%3B_the_palace_fa%C3%A7ade.jpg/960px-Buckingham_Palace%3B_the_palace_fa%C3%A7ade.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Buckingham_Palace%3B_the_palace_fa%C3%A7ade.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Buckingham_Palace%3B_the_palace_fa%C3%A7ade.jpg",
    "alt": "Front façade of Buckingham Palace",
    "author": "Fatih Renkligil",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "Buckingham Palace; the palace façade.jpg"
  },
  "buckingham-palace-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/London._Westminster._Buckingham_Palace_and_Victoria_Memorial.jpg/960px-London._Westminster._Buckingham_Palace_and_Victoria_Memorial.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c8/London._Westminster._Buckingham_Palace_and_Victoria_Memorial.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:London._Westminster._Buckingham_Palace_and_Victoria_Memorial.jpg",
    "alt": "Buckingham Palace and the Victoria Memorial",
    "author": "Enrique Íñiguez Rodríguez (Qoan)",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "London. Westminster. Buckingham Palace and Victoria Memorial.jpg"
  },
  "buckingham-palace-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/London_UK_Buckingham-Palace-01.jpg/960px-London_UK_Buckingham-Palace-01.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/61/London_UK_Buckingham-Palace-01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:London_UK_Buckingham-Palace-01.jpg",
    "alt": "Ornate gate to Buckingham Palace",
    "author": "CEphoto, Uwe Aranas",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "London UK Buckingham-Palace-01.jpg"
  },
  "london-eye.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/London_Eye_Thames.JPG/960px-London_Eye_Thames.JPG",
    "original": "https://upload.wikimedia.org/wikipedia/commons/1/1b/London_Eye_Thames.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:London_Eye_Thames.JPG",
    "alt": "London Eye on the River Thames at sunset",
    "author": "Martin Falbisoner",
    "licence": "BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "title": "London Eye Thames.JPG"
  },
  "london-eye-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Thames_and_London_Eye.jpg/960px-Thames_and_London_Eye.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Thames_and_London_Eye.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Thames_and_London_Eye.jpg",
    "alt": "London Eye and County Hall from Westminster Bridge",
    "author": "Tristan Surtel",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "Thames and London Eye.jpg"
  },
  "london-eye-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/London_Eye%2C_River_Thames.jpg/960px-London_Eye%2C_River_Thames.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/1/17/London_Eye%2C_River_Thames.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:London_Eye%2C_River_Thames.jpg",
    "alt": "View of the London Eye on the South Bank",
    "author": "Fatih Renkligil",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "London Eye, River Thames.jpg"
  },
  "british-museum.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Exterior_of_the_British_Museum.JPG/960px-Exterior_of_the_British_Museum.JPG",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/87/Exterior_of_the_British_Museum.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_the_British_Museum.JPG",
    "alt": "Columned entrance to the British Museum",
    "author": "Joseolgon",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "Exterior of the British Museum.JPG"
  },
  "british-museum-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/British_Museum_Great_Court.jpg/960px-British_Museum_Great_Court.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/e6/British_Museum_Great_Court.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:British_Museum_Great_Court.jpg",
    "alt": "Interior of the British Museum Great Court",
    "author": "Andres Rueda",
    "licence": "BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "title": "British Museum Great Court.jpg"
  },
  "british-museum-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/British_Museum_Exterior.jpg/960px-British_Museum_Exterior.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/8b/British_Museum_Exterior.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:British_Museum_Exterior.jpg",
    "alt": "King Edward VII galleries and exterior of the British Museum",
    "author": "MrsEllacott",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "British Museum Exterior.jpg"
  },
  "hyde-park.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/The_Serpentine%2C_Hyde_Park.jpg/960px-The_Serpentine%2C_Hyde_Park.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/39/The_Serpentine%2C_Hyde_Park.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:The_Serpentine%2C_Hyde_Park.jpg",
    "alt": "The Serpentine lake and lido pavilion in Hyde Park",
    "author": "Tristan Surtel",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "The Serpentine, Hyde Park.jpg"
  },
  "hyde-park-2.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Hyde_Park_-_London.jpg/960px-Hyde_Park_-_London.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Hyde_Park_-_London.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hyde_Park_-_London.jpg",
    "alt": "Walking area in Hyde Park",
    "author": "Ladislav Luppa",
    "licence": "BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "title": "Hyde Park - London.jpg"
  },
  "hyde-park-3.jpg": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/London_-_Hyde_Park_-_View_NE_over_The_Serpentine.jpg/960px-London_-_Hyde_Park_-_View_NE_over_The_Serpentine.jpg",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/29/London_-_Hyde_Park_-_View_NE_over_The_Serpentine.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:London_-_Hyde_Park_-_View_NE_over_The_Serpentine.jpg",
    "alt": "View north-east over the Serpentine lake",
    "author": "Txllxt TxllxT",
    "licence": "BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "title": "London - Hyde Park - View NE over The Serpentine.jpg"
  }
};
