// Werking van de Lab023-startpagina: rooster opbouwen, zoeken, sneltoets voor
// het zoekveld, begroeting en volgorde op laatst bezocht.

/* ================================================================
   PAGINALIJST — hier een pagina toevoegen, aanpassen of verwijderen.
   Elke pagina heeft: id, naam (thema-woord, komt na "Mijn" op de kaart),
   domein (volledige URL), omschrijving, icoon (sleutel in ICONEN) en
   eventueel badge ("Afgeschermd" e.d.), extern (true = geen "Mijn"-voorvoegsel,
   voor een pagina die niet de eigen huisstijl gebruikt, zoals zigbee2mqtt)
   en lokaal (true = geen directe link, alleen bereikbaar binnen het eigen
   netwerk). Met categorie (id uit CATEGORIEEN) staat de kaart in een groep: op de
   startpagina is dan alleen de groepskaart te zien. Zonder categorie staat de
   kaart zelf op de startpagina.
   ================================================================ */
const PAGINAS = [
  { id: "weer",      naam: "Weer",      domein: "https://mijnweer.lab023.nl",      omschrijving: "Persoonlijke weersite op basis van locatie.", icoon: "weer", categorie: "weerstation" },
  { id: "radio",     naam: "Radio",     domein: "https://mijnradio.lab023.nl",     omschrijving: "Twaalf favoriete internetradiostations.", icoon: "radio", categorie: "muziek" },
  { id: "musicgrabber", naam: "MusicGrabber", domein: "https://mijnmusicgrabber.lab023.nl", omschrijving: "Losse nummers zoeken en downloaden naar de NAS.", icoon: "muziek", categorie: "muziek", badge: "Afgeschermd" },
  { id: "mornye",    naam: "Mornye",    domein: "https://mijnmornye.lab023.nl",    omschrijving: "Muziek ophalen met Mornye, naast MusicGrabber.", icoon: "mornye", categorie: "muziek", badge: "Afgeschermd" },
  { id: "navidrome", naam: "Navidrome", domein: "https://mijnnavidrome.lab023.nl", omschrijving: "Eigen muziekserver met de hele collectie, ook in apps.", icoon: "navidrome", categorie: "muziek", badge: "Afgeschermd" },
  { id: "nowplaying", naam: "NowPlaying", domein: "https://nowplaying.lab023.nl", omschrijving: "Kioskscherm met albumhoes en artiest van wat er nu speelt.", icoon: "nowplaying", categorie: "muziek", badge: "Afgeschermd" },
  { id: "eufy",      naam: "Eufy",      domein: "https://mijneufy.lab023.nl",      omschrijving: "Beeld van de deurbel, stilstaand en live.", icoon: "eufy", categorie: "homeautomation", badge: "Afgeschermd" },
  { id: "verbruik",  naam: "Verbruik",  domein: "https://mijnverbruik.lab023.nl",  omschrijving: "Energieverbruik per uur, dag en maand.", icoon: "verbruik", categorie: "homeautomation" },
  { id: "server",    naam: "Server",    domein: "https://mijnserver.lab023.nl",    omschrijving: "Serverprestaties: belasting, geheugen, schijf.", icoon: "server", categorie: "beheer", badge: "Afgeschermd" },
  { id: "radar",     naam: "Radar",     domein: "https://mijnradar.lab023.nl",     omschrijving: "Neerslagradar voor Nederland.", icoon: "radar", categorie: "weerstation" },
  { id: "onweer",    naam: "Onweer",    domein: "https://mijnonweer.lab023.nl",    omschrijving: "Bliksem in Nederland van de afgelopen twee uur.", icoon: "onweer", categorie: "weerstation" },
  { id: "wijn",      naam: "Wijn",      domein: "https://mijnwijn.lab023.nl",      omschrijving: "Overzicht van favoriete wijnen.", icoon: "wijn" },
  { id: "polderlicht", naam: "Polderlicht", domein: "https://polderlicht.lab023.nl", omschrijving: "Prototype van een bespreekomgeving.", icoon: "licht", categorie: "fotografie" },
  { id: "homeassistant", naam: "HomeAssistant", domein: "https://mijnhomeassistant.lab023.nl", omschrijving: "Bediening van de slimme stekkers en sensoren, met eigen inlog en app.", icoon: "homeassistant", categorie: "homeautomation", badge: "Eigen inlog" },
  { id: "zigbee",    naam: "Zigbee",    domein: "https://zigbee2mqtt.lab023.nl",   omschrijving: "Directe ingang naar de Zigbee2MQTT-beheerpagina.", icoon: "zigbee", categorie: "homeautomation", badge: "Afgeschermd" },
  { id: "pihole",    naam: "Pihole",    domein: "https://mijnpihole.lab023.nl",    omschrijving: "Blokkeert advertenties en volgers via DNS, voor het hele netwerk.", icoon: "pihole", categorie: "beheer", badge: "Afgeschermd" },
  { id: "verkeer",   naam: "Verkeer",   domein: "https://mijnverkeer.lab023.nl",   omschrijving: "Realtime dashboard van het websiteverkeer (GoAccess).", icoon: "verkeer", categorie: "beheer", badge: "Afgeschermd" },
  { id: "epaper",    naam: "EPaper",    domein: "https://mijnepaper.lab023.nl", omschrijving: "Bedient het ePaper-scherm aan de muur: schema per uur.", icoon: "epaper", categorie: "homeautomation", badge: "Afgeschermd" },
  { id: "kanban",    naam: "Kanban",    domein: "https://mijnkanban.lab023.nl",    omschrijving: "Taken op borden, gescheiden in werk en privé.", icoon: "kanban", badge: "Afgeschermd" },
  { id: "fitness",   naam: "Fitness",   domein: "https://mijnfitness.lab023.nl",   omschrijving: "Trainingen vastleggen en voortgang per oefening volgen.", icoon: "fitness", badge: "Afgeschermd" },
  { id: "tijdregistratie", naam: "Tijdregistratie", domein: "https://mijntijdregistratie.lab023.nl", omschrijving: "In- en uitchecken met een wisselende QR-code, met beheer en overzicht per week of maand.", icoon: "tijdregistratie" },
  { id: "agenda",    naam: "Agenda",    domein: "https://mijnagenda.lab023.nl",    omschrijving: "Foto-opdrachten met overzicht per mail.", icoon: "agenda", categorie: "fotografie", badge: "Afgeschermd" },
  { id: "portainer", naam: "Portainer", domein: "https://mijnportainer.lab023.nl", omschrijving: "Containerbeheer voor de servers lab023 en sdr.", icoon: "portainer", categorie: "beheer", badge: "Afgeschermd" },
  { id: "stickwissel", naam: "Stickwissel", domein: "https://mijnsdr.lab023.nl", omschrijving: "Stand van de ontvangers en de gedeelde stick wisselen.", icoon: "sdr", categorie: "sdr", badge: "Afgeschermd" },
  { id: "adsb", naam: "ADS-B", domein: "https://mijnadsb.lab023.nl", omschrijving: "Vliegtuigen volgen via ADS-B-signalen op 1090 MHz.", icoon: "adsb", categorie: "sdr", badge: "Afgeschermd" },
  { id: "rtl433", naam: "RTL433", domein: "https://mijnrtl433.lab023.nl", omschrijving: "Sensoren en meters uitlezen op de 433 MHz-band.", icoon: "rtl433", categorie: "sdr", badge: "Afgeschermd" },
  { id: "p2000", naam: "P2000", domein: "https://mijnp2000.lab023.nl", omschrijving: "Meldingen van de hulpdiensten via het P2000-netwerk.", icoon: "p2000", categorie: "sdr", badge: "Afgeschermd" },
  { id: "rtl433analyse", naam: "RTL433-analyse", domein: "https://mijnrtl433analyse.lab023.nl", omschrijving: "Omgevingsanalyse van de 433 MHz-ontvangst, met een verversknop.", icoon: "analyse", categorie: "sdr", badge: "Afgeschermd" },
  { id: "webrx", naam: "WebRX", domein: "https://mijnwebrx.lab023.nl", omschrijving: "Zelf afstemmen op de radiobanden, met waterval en geluid.", icoon: "webrx", categorie: "sdr", badge: "Afgeschermd" },
  { id: "ais", naam: "AIS", domein: "https://mijnais.lab023.nl", omschrijving: "Scheepsradar: schepen in de buurt via AIS op 162 MHz.", icoon: "ais", categorie: "sdr", badge: "Afgeschermd" },
  { id: "satelliet", naam: "Satelliet", domein: "https://mijnsatelliet.lab023.nl", omschrijving: "Weersatellieten ontvangen en de beelden decoderen op 137 MHz.", icoon: "satdump", categorie: "sdr", badge: "Afgeschermd" },
  { id: "historischhaarlem", naam: "HistorischHaarlem", domein: "https://mijnhistorischhaarlem.lab023.nl", omschrijving: "Oude en nieuwe foto's van Haarlem op een kaart, bij het huis of de straat.", icoon: "historisch", badge: "Afgeschermd" },
  { id: "recepten",  naam: "Recepten",  domein: "https://mijnrecepten.lab023.nl",  omschrijving: "Favoriete recepten en recepten om uit te proberen, met filter op ingrediënten.", icoon: "recept" },
  { id: "syncthing", naam: "Syncthing", domein: "https://mijnsyncthing.lab023.nl", omschrijving: "Synchroniseert de notitiekluis tussen server, pc en telefoon.", icoon: "syncthing", categorie: "beheer", badge: "Afgeschermd" },
  { id: "ah",        naam: "AH",        domein: "https://mijnah.lab023.nl",        omschrijving: "Koppeling met het Albert Heijn-account voor de AI-assistent.", icoon: "boodschappen", badge: "Afgeschermd" },
  { id: "retrogames", naam: "Retrogames", domein: "https://mijnretrogames.lab023.nl", omschrijving: "Verzameling retrospellen, speelbaar in de browser.", icoon: "retrogames", categorie: "games", badge: "Afgeschermd" },
  { id: "snake",     naam: "Snake",     domein: "https://mijnsnake.lab023.nl",     omschrijving: "Het spel Snake met een gedeelde ranglijst.", icoon: "snake", categorie: "games" },
  { id: "type",      naam: "Type",      domein: "https://mijntype.lab023.nl",      omschrijving: "Spelenderwijs blind leren typen, met top 20 per niveau.", icoon: "type", categorie: "games" },
  { id: "klaverjas", naam: "Klaverjas", domein: "https://mijnklaverjas.lab023.nl", omschrijving: "Amsterdams klaverjassen tegen drie computerspelers.", icoon: "klaverjas", categorie: "games" },
  { id: "meowdoku",  naam: "Meowdoku",  domein: "https://mijnmeowdoku.lab023.nl",  omschrijving: "Puzzel met katten: een per rij, kolom en kleur, met top 20.", icoon: "meowdoku", categorie: "games" },
  { id: "rekenen",   naam: "Rekenen",   domein: "https://mijnrekenen.lab023.nl",   omschrijving: "Sommenregen en Tijdrit: oefenen met plus, min, keer en delen, met top 20.", icoon: "rekenen", categorie: "games" },
  { id: "esp32",     naam: "ESP32",     domein: "https://mijnesp32.lab023.nl",     omschrijving: "Dertig lessen met de ESP32-starterkit, van eerste upload tot verbonden apparaat.", icoon: "esp32", badge: "Afgeschermd" },
  { id: "thuis",     naam: "Thuis",     domein: "https://mijnthuis.lab023.nl",     omschrijving: "Wie er thuis is, gezien door de bluetooth-proxy in de woonkamer.", icoon: "thuis", categorie: "homeautomation", badge: "Afgeschermd" },
  { id: "lab023",    naam: "Lab023",    domein: "https://mijnlab023.lab023.nl", omschrijving: "Uitleg over het platform zelf: twee servers, de antennes en alle pagina's.", icoon: "lab023", categorie: "beheer" }
];

/* Categorieën (groepen). Elke groep is op de startpagina één kaart "Mijn" + naam
   en opent een eigen weergave (start.lab023.nl/#<id>) met de kaarten van de groep. */
const CATEGORIEEN = [
  { id: "weerstation", naam: "Weerstation", omschrijving: "Weer, neerslagradar en onweer bij elkaar.", icoon: "weer" },
  { id: "homeautomation", naam: "HomeAutomation", omschrijving: "Slimme stekkers, sensoren, camera, energieverbruik en het scherm aan de muur.", icoon: "homeassistant" },
  { id: "muziek", naam: "Muziek", omschrijving: "Internetradio, muziek ophalen en wat er nu speelt.", icoon: "muziek" },
  { id: "games", naam: "Games", omschrijving: "Kaartspel, puzzels en oefenspellen met een ranglijst.", icoon: "retrogames" },
  { id: "fotografie", naam: "Fotografie", omschrijving: "Foto-opdrachten en de bespreekomgeving Polderlicht.", icoon: "licht" },
  { id: "beheer", naam: "Beheer", omschrijving: "Server, containers, websiteverkeer, netwerkfilter, synchronisatie en uitleg over het platform.", icoon: "server" },
  { id: "sdr", naam: "SDR", omschrijving: "Ontvangst met de SDR-sticks: vliegtuigen, schepen, hulpdiensten, sensoren en satellieten.", icoon: "sdr" }
];

/* Lijnicoontjes, 24×24, zelfde stijl als de rest van het platform. */
const ICONEN = {
  adsb: '<path d="M10.5 20l1.5-5.5L17 10c1.2-1.2 2-2.8 1.5-3.5S15.7 6.3 14.5 7.5L10 12 4.5 13.5 3 15l4 1 1 4 1.5-1.5.5-3z"></path>',
  rtl433: '<path d="M12 12v9"></path><circle cx="12" cy="11" r="1.2" fill="currentColor"></circle><path d="M8.5 14.5a5 5 0 0 1 0-7M15.5 7.5a5 5 0 0 1 0 7"></path><path d="M6 17a9 9 0 0 1 0-12M18 5a9 9 0 0 1 0 12"></path>',
  p2000: '<rect x="5" y="7" width="14" height="10" rx="2"></rect><path d="M8 11h5M8 14h8"></path><circle cx="16.5" cy="10.5" r=".7" fill="currentColor"></circle>',
  analyse: '<path d="M4 20V4M4 20h16"></path><rect x="7" y="12" width="3" height="5"></rect><rect x="12" y="8" width="3" height="9"></rect><rect x="17" y="5" width="3" height="12"></rect>',
  ais: '<path d="M4 16h16l-2.2 4H6.2L4 16z"></path><path d="M7.5 16v-4h5.5l3.5 4"></path><path d="M12 12V8"></path><circle cx="12" cy="7.4" r=".9" fill="currentColor"></circle><path d="M9.7 5.6a3.2 3.2 0 0 1 4.6 0"></path><path d="M7.9 3.6a5.8 5.8 0 0 1 8.2 0"></path>',
  webrx: '<path d="M2 13h2.5l1.5-4 2.5 8 2.5-11 2.5 13 2-6h3"></path><path d="M21 6v3"></path>',
  satdump: '<g transform="rotate(-45 12 12)"><rect x="10" y="9.5" width="4" height="5" rx="1"></rect><rect x="3.5" y="10" width="5.5" height="4" rx=".6"></rect><rect x="15" y="10" width="5.5" height="4" rx=".6"></rect></g><path d="M4 20a5 5 0 0 1 5-5"></path>',
  thuis: '<path d="M4 11 12 4l8 7"></path><path d="M6 10.5V19h12v-8.5"></path><circle cx="12" cy="13" r="1.3" fill="currentColor"></circle><path d="M12 14.3V16.6M10.6 18.4 12 16.6l1.4 1.8"></path>',
  esp32: '<rect x="6" y="6" width="12" height="12" rx="1.5"></rect><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"></path><circle cx="12" cy="12" r="1.1" fill="currentColor"></circle>',
  epaper: '<rect x="3" y="5" width="18" height="13" rx="1.5"></rect><path d="M6 9h7M6 12h5M6 15h8"></path><circle cx="17" cy="9.5" r="1.6"></circle>',
  weer: '<circle cx="9" cy="15" r="4"></circle><path d="M13 15h4a3 3 0 0 0 0-6 5 5 0 0 0-9.6-1.5"></path>',
  radio: '<circle cx="12" cy="15" r="2"></circle><path d="M7 11a7 7 0 0 1 10 0M4 8a11 11 0 0 1 16 0"></path>',
  muziek: '<path d="M9 18V5l11-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="17" cy="16" r="3"></circle>',
  nowplaying: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.2" fill="currentColor"></circle>',
  eufy: '<rect x="6" y="2" width="12" height="20" rx="6"></rect><circle cx="12" cy="8" r="2.5"></circle><circle cx="12" cy="16" r="2"></circle><circle cx="12" cy="8" r="0.8" fill="currentColor"></circle>',
  navidrome: '<circle cx="12" cy="12" r="9"></circle><path d="M10 8.5v7l6-3.5-6-3.5z"></path>',
  mornye: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"></path><rect x="3" y="14" width="4" height="6" rx="1.5"></rect><rect x="17" y="14" width="4" height="6" rx="1.5"></rect>',
  verbruik: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"></path>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"></rect><rect x="4" y="14" width="16" height="6" rx="1.5"></rect><circle cx="8" cy="7" r=".6" fill="currentColor"></circle><circle cx="8" cy="17" r=".6" fill="currentColor"></circle>',
  radar: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.2" fill="currentColor"></circle><path d="M12 3v3M21 12h-3"></path>',
  onweer: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"></path>',
  wijn: '<path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3z"></path><path d="M12 13v6M9 21h6"></path>',
  licht: '<path d="M9 18h6M10 21h4"></path><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.44 1 1.15 1 1.9V16h5v-.2c0-.75.4-1.46 1-1.9A6 6 0 0 0 12 3z"></path>',
  homeassistant: '<path d="M4 11 12 4l8 7"></path><path d="M6 10v9h12v-9"></path><circle cx="12" cy="13.5" r="1.1" fill="currentColor"></circle><path d="M12 13.5 9.3 16.6M12 13.5l2.7 3.1"></path><circle cx="9.3" cy="16.9" r=".7" fill="currentColor"></circle><circle cx="14.7" cy="16.9" r=".7" fill="currentColor"></circle>',
  zigbee: '<circle cx="6" cy="18" r="2"></circle><circle cx="12" cy="6" r="2"></circle><circle cx="18" cy="18" r="2"></circle><path d="M7.5 16.5 10.5 7.5M13.5 7.5 16.5 16.5M8 18h8"></path>',
  pihole: '<path d="M12 3l7 3v5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-3z"></path><path d="M9 12h6"></path>',
  verkeer: '<path d="M3 13h3l2-6 4 12 3-9 2 3h4"></path>',
  kanban: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M9 4v16M15 4v16"></path><path d="M5 8h2M11 8h2M11 11h2M17 8h2"></path>',
  fitness: '<path d="M7 12h10"></path><rect x="4" y="8" width="3" height="8" rx="1"></rect><rect x="17" y="8" width="3" height="8" rx="1"></rect><path d="M2.5 10.5v3M21.5 10.5v3"></path>',
  tijdregistratie: '<circle cx="12" cy="13" r="7"></circle><path d="M12 13V9.5"></path><path d="M10 3h4M12 3v3"></path><path d="M18.5 6.5l1.5-1.5"></path>',
  agenda: '<rect x="4" y="5" width="16" height="15" rx="2"></rect><path d="M8 3v4M16 3v4M4 10h16"></path><circle cx="12" cy="15" r=".8" fill="currentColor"></circle>',
  portainer: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"></path><path d="M4 7.5l8 4.5 8-4.5M12 12v9"></path>',
  sdr: '<path d="M12 12v9"></path><circle cx="12" cy="11" r="1.2" fill="currentColor"></circle><path d="M8.5 14.5a5 5 0 0 1 0-7M15.5 7.5a5 5 0 0 1 0 7"></path><path d="M6 17a9 9 0 0 1 0-12M18 5a9 9 0 0 1 0 12"></path>',
  historisch: '<rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M8 8l1.5-3h5L16 8"></path><circle cx="12" cy="14" r="3.2"></circle>',
  recept: '<path d="M6 3v7a3 3 0 0 0 6 0V3M9 3v18"></path><path d="M17 3c-1.5 1-2.5 3-2.5 5.5S15.5 13 17 14v7"></path>',
  syncthing: '<path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3"></path><path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3"></path><path d="M17.5 3.2v3.5H14M6.5 20.8v-3.5H10"></path>',
  boodschappen: '<path d="M4 8h16l-1.4 11.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 8z"></path><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"></path><path d="M9.5 12v4M14.5 12v4"></path>',
  retrogames: '<rect x="2.5" y="7" width="19" height="10" rx="5"></rect><path d="M7 10v4M5 12h4"></path><circle cx="16" cy="11" r=".9" fill="currentColor"></circle><circle cx="18.5" cy="13.5" r=".9" fill="currentColor"></circle>',
  lab023: '<rect x="3" y="14" width="18" height="6" rx="1.5"></rect><circle cx="6.5" cy="17" r=".6" fill="currentColor"></circle><path d="M12 14V4"></path><path d="M9.5 6.5h5M10.5 9h3"></path>',
  snake: '<path d="M5 6h5.5a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h5"></path><circle cx="15.5" cy="18" r="2.2"></circle><circle cx="16.4" cy="17.4" r=".55" fill="currentColor"></circle><circle cx="19" cy="6.5" r="1.4" fill="currentColor"></circle>',
  type: '<rect x="2.5" y="6" width="19" height="12" rx="2"></rect><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 13h.01M18 13h.01M8 15h8"></path><path d="M10.5 13h3"></path>',
  klaverjas: '<rect x="5" y="3" width="14" height="18" rx="2"></rect><circle cx="12" cy="9.3" r="1.9"></circle><circle cx="9.7" cy="12.8" r="1.9"></circle><circle cx="14.3" cy="12.8" r="1.9"></circle><path d="M12 12.5v4.3M10.4 16.8h3.2"></path>',
  meowdoku: '<path d="M5 11L6 4l4.5 3.5h3L18 4l1 7"></path><ellipse cx="12" cy="14" rx="7.5" ry="6"></ellipse><circle cx="9.5" cy="13.5" r=".9"></circle><circle cx="14.5" cy="13.5" r=".9"></circle>',
  rekenen: '<rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 6v4.5M5.75 8.25h4.5M13.75 8.25h4.5M14.5 14l3 3M17.5 14l-3 3M5.75 14.5h4.5M5.75 17h4.5"></path>'
};

const OPSLAG_BEZOCHT = "start.laatstbezocht";
const $ = (id) => document.getElementById(id);
const TITEL_START = document.title;

/* Begroeting op basis van het tijdstip van de dag */
function zetGroet() {
  const uur = new Date().getHours();
  let groet;
  if (uur < 6) groet = "Goedenacht";
  else if (uur < 12) groet = "Goedemorgen";
  else if (uur < 18) groet = "Goedemiddag";
  else groet = "Goedenavond";
  $("groet").textContent = groet + " — overzicht van alle pagina's op het platform.";
}

/* Klok bovenin, elke minuut bijgewerkt */
function zetKlok() {
  const nu = new Date();
  $("klok").textContent = nu.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })
    + " · " + nu.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
}

/* Bezoek onthouden, voor de volgorde van het rooster */
function laadBezocht() {
  try { return JSON.parse(localStorage.getItem(OPSLAG_BEZOCHT)) || {}; }
  catch (e) { return {}; }
}
function bewaarBezoek(id) {
  const bezocht = laadBezocht();
  bezocht[id] = Date.now();
  try { localStorage.setItem(OPSLAG_BEZOCHT, JSON.stringify(bezocht)); } catch (e) {}
}
function gesorteerd(lijst) {
  const bezocht = laadBezocht();
  return [...lijst].sort((a, b) => (bezocht[b.id] || 0) - (bezocht[a.id] || 0));
}

/* Eén kaart opbouwen */
function maakKaart(pagina) {
  const kaart = document.createElement(pagina.lokaal ? "div" : "a");
  kaart.className = "kaart pagina-kaart" + (pagina.lokaal ? " uitgeschakeld" : "");
  if (!pagina.lokaal) {
    kaart.href = pagina.domein;
    if (!pagina.groep) {
      kaart.target = "_blank";
      kaart.rel = "noopener";
    }
    kaart.dataset.id = pagina.id;
  }
  kaart.dataset.naam = pagina.naam.toLowerCase();
  kaart.dataset.omschrijving = pagina.omschrijving.toLowerCase();

  const kop = document.createElement("div");
  kop.className = "pagina-kop";

  const icoon = document.createElement("div");
  icoon.className = "pagina-icoon";
  icoon.innerHTML = `<svg viewBox="0 0 24 24">${ICONEN[pagina.icoon] || ""}</svg>`;

  kop.appendChild(icoon);

  const naam = document.createElement("div");
  naam.className = "pagina-naam";
  naam.innerHTML = pagina.extern ? `<em>${pagina.naam}</em>` : `Mijn<em>${pagina.naam}</em>`;

  const omschrijving = document.createElement("div");
  omschrijving.className = "pagina-omschrijving";
  omschrijving.textContent = pagina.omschrijving;

  kaart.appendChild(kop);
  kaart.appendChild(naam);
  kaart.appendChild(omschrijving);

  if (pagina.badge) {
    const badge = document.createElement("span");
    badge.className = "badge" + (pagina.badge === "Lokaal" ? " badge-lokaal" : "");
    badge.textContent = pagina.badge;
    kaart.appendChild(badge);
  }

  if (!pagina.lokaal) {
    kaart.addEventListener("click", () => {
      bewaarBezoek(pagina.id);
      if (pagina.categorie) bewaarBezoek("groep:" + pagina.categorie);
    });
  }
  return kaart;
}

/* Een groep als kaart voor de startpagina */
function groepAlsKaart(categorie) {
  const aantal = PAGINAS.filter((p) => p.categorie === categorie.id).length;
  return {
    id: "groep:" + categorie.id,
    naam: categorie.naam,
    domein: "#" + categorie.id,
    omschrijving: categorie.omschrijving,
    icoon: categorie.icoon,
    badge: aantal + " pagina's",
    groep: true
  };
}

function categorieNaam(pagina) {
  const categorie = CATEGORIEEN.find((c) => c.id === pagina.categorie);
  return categorie ? categorie.naam.toLowerCase() : "";
}

function huidigeGroep() {
  const id = location.hash.replace(/^#/, "");
  return CATEGORIEEN.find((c) => c.id === id) || null;
}

/* Kop boven de kaarten als een groep open staat, met een link terug */
function zetGroepkop(groep) {
  const blok = $("groepkop");
  if (!groep) {
    blok.hidden = true;
    blok.innerHTML = "";
    document.title = TITEL_START;
    return;
  }
  blok.innerHTML = `<a class="terug" href="#">\u2190 Alle pagina's</a>`
    + `<h2 class="groep-kop">Mijn<em>${groep.naam}</em></h2>`
    + `<p class="groep-omschrijving">${groep.omschrijving}</p>`;
  blok.hidden = false;
  document.title = "Mijn" + groep.naam + " | Lab023";
}

/* Rooster tonen. Met een zoekterm: alle pagina's die passen, ook die in een groep.
   Zonder zoekterm: de inhoud van de open groep, of de startpagina met
   groepskaarten en losse kaarten. Volgorde: laatst bezocht. */
function toonRooster() {
  const term = $("zoekveld").value.trim().toLowerCase();
  const groep = huidigeGroep();
  let kaarten;
  if (term) {
    kaarten = gesorteerd(PAGINAS).filter((p) => p.naam.toLowerCase().includes(term)
      || p.omschrijving.toLowerCase().includes(term)
      || categorieNaam(p).includes(term));
  } else if (groep) {
    kaarten = gesorteerd(PAGINAS.filter((p) => p.categorie === groep.id));
  } else {
    const groepen = CATEGORIEEN.filter((c) => PAGINAS.some((p) => p.categorie === c.id)).map(groepAlsKaart);
    const losse = PAGINAS.filter((p) => !CATEGORIEEN.some((c) => c.id === p.categorie));
    kaarten = gesorteerd([...groepen, ...losse]);
  }
  const rooster = $("rooster");
  rooster.innerHTML = "";
  kaarten.forEach((pagina) => rooster.appendChild(maakKaart(pagina)));
  zetGroepkop(term ? null : groep);
  $("geenResultaat").hidden = kaarten.length !== 0;
}

/* Sneltoets: "/" focust het zoekveld, Escape maakt het weer leeg */
function zetSneltoetsen() {
  document.addEventListener("keydown", (e) => {
    if (e.target === $("zoekveld")) {
      if (e.key === "Escape") { $("zoekveld").value = ""; toonRooster(); $("zoekveld").blur(); }
      return;
    }
    if (e.key === "/") {
      e.preventDefault();
      $("zoekveld").focus();
      return;
    }
  });
}

/* Opbouwen */
zetGroet();
zetKlok();
setInterval(zetKlok, 60000);
toonRooster();
$("zoekveld").addEventListener("input", toonRooster);
window.addEventListener("hashchange", () => { toonRooster(); window.scrollTo(0, 0); });
zetSneltoetsen();
