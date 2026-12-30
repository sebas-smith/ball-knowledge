// Two background photos for each World Cup, in photos/: YEAR-won.webp shows the winners, YEAR-place.webp the stadium of the final.
// Each is [caption, photographer, licence as in worldcups.js, file name on Wikimedia Commons, what to keep in view (x% y%)].
// Licences read on each photo's page on 29 December 2026. Most need the credit, which shows with the caption and on the credits screen.
import { LAW_PHOTOS } from "./lawphotos.js";
import { LEAGUE_PHOTOS } from "./leaguephotos.js";
import { EXTRA_PHOTOS } from "./extraphotos.js";
export const CUP_PHOTOS = {
  "1962-won": ["Brazil’s team at the 1962 World Cup", "Correio da Manhã", "", "Seleção_Brasileira_de_Futebol_na_Copa_do_Mundo_de_1962.tiff", "45% 40%"],
  "1962-place": ["Estadio Nacional in Santiago, where the 1962 final was played", "Unknown photographer", "", "Estadio_Nacional_Julio_Martínez_Prádanos_1962.jpg", "50% 60%"],
  "1966-won": ["Bobby Moore leads England out for the 1966 final", "El Gráfico", "", "England_germany_entering_pitch.jpg", "90% 50%"],
  "1966-place": ["The old Wembley Stadium, where the 1966 final was played", "Adrian Cable", "by-sa/2.0", "The_old_Wembley_Stadium_(cropped).jpg", "50% 50%"],
  "1970-won": ["Brazil’s team at the 1970 World Cup", "El Gráfico", "", "Brazil_1970.JPG", "50% 30%"],
  "1970-place": ["Estadio Azteca in Mexico City, where the 1970 final was played", "Pinjm2000", "by-sa/3.0", "Estadio_Azteca_(2011-09-25).jpg", "45% 50%"],
  "1974-won": ["West Germany against the Netherlands in the 1974 final", "Rainer Mittelstädt, Bundesarchiv", "by-sa/3.0", "Bundesarchiv_Bild_183-N0716-0314,_Fußball-WM,_BRD_-_Niederlande_2-1.jpg", "45% 40%"],
  "1974-place": ["The Olympiastadion in Munich, where the 1974 final was played", "Brendan Williams", "by-sa/2.5", "Munich_olympic_soccer.JPG", "50% 40%"],
  "1978-won": ["Mario Kempes scores for Argentina in the 1978 final", "El Gráfico", "", "Kempes_versus_Holanda3.JPG", "70% 20%"],
  "1978-place": ["The River Plate stadium in Buenos Aires, where the 1978 final was played", "El Gráfico", "", "EstadioMonumental1978FIFA.png", "50% 50%"],
  "1982-won": ["Paolo Rossi, who scored in the 1982 final for Italy", "El Gráfico", "", "Paolo_rossi_elgrafico_1982_(cropped).jpg", "50% 22%"],
  "1982-place": ["The Santiago Bernabéu in Madrid, where the 1982 final was played", "uggboy", "by/2.0", "The_Santiago_Bernabeu_Stadium_-_U-g-g-B-o-y.jpg", "50% 50%"],
  "1986-won": ["Jorge Burruchaga scores Argentina’s winner in the 1986 final", "El Gráfico", "", "Burruchaga_goal_germany.jpg", "38% 60%"],
  "1986-place": ["Estadio Azteca in Mexico City in 1986, the year it held the final", "Karl Oppolzer", "by-sa/3.0", "Mexico_stadium_1986.jpg", "50% 50%"],
  "1990-won": ["Lothar Matthäus, West Germany’s captain in 1990, photographed in 1995", "Übrigens", "by-sa/3.0", "Lothar_Matthäus_1995.jpg", "50% 25%"],
  "1990-place": ["The Stadio Olimpico in Rome, where the 1990 final was played", "Andrew", "by-sa/3.0", "Stadio_Olimpico_2008.JPG", "50% 50%"],
  "1994-won": ["Music at Brazil’s camp during the 1994 World Cup", "Milly barzellai", "by-sa/4.0", "Salvaromariobrasil.jpg", "50% 45%"],
  "1994-place": ["The Rose Bowl in Pasadena, where the 1994 final was played", "Ted Eytan", "by-sa/2.0", "2018.06.17_Over_the_Rose_Bowl,_Pasadena,_CA_USA_0040_(42855674681).jpg", "50% 50%"],
  "1998-won": ["France’s 1998 winners visit the president after the World Cup", "Présidence de la République, Archives nationales", "zero/1.0", "Réception_de_l'équipe_de_France_de_football_à_l'Elysée_1998.jpg", "42% 35%"],
  "1998-place": ["The Stade de France, where the 1998 final was played", "Eric Salard", "by-sa/2.0", "Euro_2016_stade_de_France_France-Roumanie_(27307532960).jpg", "50% 40%"],
  "2002-won": ["Ronaldo in 2002, when he scored both of Brazil’s goals in the final", "Milly barzellai, cropped by Blackcat", "by-sa/4.0", "Ronaldo_2002_cropped.jpg", "50% 30%"],
  "2002-place": ["The stadium in Yokohama where the 2002 final was played", "WAKA77", "", "NISSANSTADIUM20080608.JPG", "50% 50%"],
  "2006-won": ["Buffon, Materazzi and Perrotta celebrate for Italy in 2006", "Olaf Nordwich, edited by Danyele", "by-sa/2.0", "2006_FIFA_World_Cup_-_Italy_-_Buffon,_Materazzi_and_Perrotta_(edited).jpg", "50% 25%"],
  "2006-place": ["The Olympiastadion in Berlin during the 2006 final", "Pixel-Sepp", "zero/1.0", "Football-stadium-berlin.jpg", "50% 50%"],
  "2010-won": ["Spain line up with the Netherlands before the 2010 final", "Antonio Olmedo", "by-sa/2.0", "FIFA_World_Cup_2010_Final_Line-ups.jpg", "38% 60%"],
  "2010-place": ["Soccer City in Johannesburg on the day of the 2010 final", "2010 World Cup - Shine 2010", "by/2.0", "Soccer_City_final_match_closing_ceremony.jpg", "42% 70%"],
  "2014-won": ["Mario Götze scores Germany’s winner in the 2014 final", "Marcello Casal Jr/Agência Brasil", "by/3.0", "Goldegotze.jpg", "72% 40%"],
  "2014-place": ["The Maracanã in Rio de Janeiro, where the 2014 final was played", "Arthur Boppré", "by/2.0", "Maracanã_Stadium_in_Rio_de_Janeiro.jpg", "50% 60%"],
  "2018-won": ["France’s team before the 2018 final", "Russian Presidential Press and Information Office", "by/4.0", "France_WC2018_final.jpg", "45% 30%"],
  "2018-place": ["The Luzhniki Stadium in Moscow, where the 2018 final was played", "mos.ru", "by/4.0", "Luzhniki_Stadium1.jpg", "50% 40%"],
  "2022-won": ["Gonzalo Montiel’s winning penalty for Argentina in the 2022 final", "Sebas on YouTube", "by/3.0", "Argentina_3-3_Francia_-_Copa_Mundial_2022_-_Montiel_patea_el_penal_de_la_victoria.jpg", "28% 40%"],
  "2022-place": ["The Lusail Stadium during the 2022 final", "Sebas on YouTube", "by/3.0", "2022_wc_final_06.jpg", "45% 50%"],
  "2026-won": ["Ferran Torres in the 2026 final, which he won for Spain", "Bryan Berlin", "by-sa/4.0", "Ferran_Torres_Argentina_v_Spain_19_July_2026-233.jpg", "55% 40%"],
  "2026-place": ["MetLife Stadium near New York, where the 2026 final was played", "MiracleMiles", "by/4.0", "MetLife_Stadium_Exterior,_2026_FIFA_World_Cup_(June_20,_2026)_(cropped).jpg", "50% 45%"],
};

/** Every question photo, by its name in photos/. */
export const PHOTOS = { ...CUP_PHOTOS, ...LAW_PHOTOS, ...LEAGUE_PHOTOS, ...EXTRA_PHOTOS };

const licence = (cc) => cc === "credit" ? "free to use with this credit" : cc ? `<a href="https://creativecommons.org/${cc.startsWith("zero") ? "publicdomain" : "licenses"}/${cc}/" target="_blank" rel="noopener">${cc.startsWith("zero") ? "CC0" : "CC " + cc.replaceAll("/", " ").toUpperCase()}</a>` : "public domain";
/** "by NAME, LICENCE", with links to the photo and the licence. */
export const credit = (name, by, cc, file) => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${name}</a>, ${by === "Unknown photographer" ? "photographer unknown" : `by ${by}`}, ${licence(cc)}`;
