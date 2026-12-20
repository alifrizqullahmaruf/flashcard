import type { GroupCatalog } from '@/lib/learn/card-groups'
import { numberGroups } from './number-groups'

export const DE_GROUPS: GroupCatalog = {
  'a1/zahlen': numberGroups,
  'a1/person': [
    {
      slug: 'identitas-usia', title: 'Identitas & usia',
      terms: ['Name', 'Vorname', 'Familienname', 'Alter', 'Geburtstag', 'Ausweis', 'Formular', 'alt', 'jung'],
    },
    {
      slug: 'alamat-tempat-tinggal', title: 'Alamat & tempat tinggal',
      terms: ['Adresse', 'Straße', 'Hausnummer', 'Postleitzahl', 'Telefonnummer', 'Stadt', 'wohnen'],
    },
    {
      slug: 'asal-bahasa', title: 'Asal & bahasa',
      terms: ['Land', 'Deutschland', 'Deutsche', 'deutsch', 'Europa', 'Europäer', 'europäisch', 'Sprache', 'kommen', 'aus'],
    },
    {
      slug: 'pekerjaan-minat', title: 'Pekerjaan & minat',
      terms: ['Beruf', 'Hobby', 'Student', 'Studentin', 'sein', 'haben'],
    },
    {
      slug: 'sapaan-perkenalan', title: 'Sapaan & perkenalan',
      terms: ['Herr', 'heißen', 'sprechen', 'buchstabieren', 'Hallo', 'Guten Tag', 'Guten Morgen', 'Guten Abend'],
    },
    {
      slug: 'sopan-santun-perpisahan', title: 'Sopan santun & perpisahan',
      terms: ['Entschuldigung', 'Auf Wiedersehen', 'Tschüss', 'danke', 'bitte', 'ja', 'nein'],
    },
  ],
  'a1/formular': [
    {
      slug: 'data-kelahiran-status', title: 'Data kelahiran & status',
      terms: ['Familienstand', 'geboren', 'Geburtsort', 'Geburtsjahr', 'männlich', 'weiblich'],
    },
    {
      slug: 'pendaftaran-sapaan', title: 'Pendaftaran & sapaan',
      terms: ['ankreuzen', 'anmelden', 'Anmeldung', 'Anrede', 'Gruß', 'herzlich'],
    },
    {
      slug: 'asal-kebangsaan', title: 'Asal & kebangsaan',
      terms: ['Ausländer', 'ausländisch', 'Heimat', 'Ort'],
    },
    {
      slug: 'kerabat-kelompok-usia', title: 'Kerabat & kelompok usia',
      terms: ['Partner', 'Verwandte', 'Erwachsene', 'Jugendliche'],
    },
    {
      slug: 'rekening-pembayaran', title: 'Rekening & pembayaran',
      terms: ['Konto', 'überweisen', 'bar', 'zahlen'],
    },
    {
      slug: 'pekerjaan-pendidikan', title: 'Pekerjaan & pendidikan',
      terms: ['selbstständig', 'Hausmann', 'Kindergarten', 'Studium'],
    },
  ],
  'a1/familie': [
    {
      slug: 'orang-tua-saudara', title: 'Orang tua & saudara',
      terms: ['Familie', 'Mutter', 'Vater', 'Bruder', 'Schwester', 'Eltern', 'Geschwister'],
    },
    {
      slug: 'anak-bayi', title: 'Anak & bayi',
      terms: ['Kind', 'Mädchen', 'Sohn', 'Tochter', 'Baby', 'Junge'],
    },
    {
      slug: 'pasangan-status-pernikahan', title: 'Pasangan & status pernikahan',
      terms: ['Mann', 'Frau', 'Ehemann', 'Ehefrau', 'verheiratet', 'ledig', 'geschieden'],
    },
    {
      slug: 'kakek-nenek', title: 'Kakek & nenek',
      terms: ['Großvater', 'Großmutter', 'Großeltern', 'Opa', 'Oma'],
    },
    {
      slug: 'kerabat-teman', title: 'Kerabat & teman',
      terms: ['Onkel', 'Tante', 'Freund', 'Freundin', 'Leute'],
    },
  ],
  'a1/leute': [
    {
      slug: 'orang-perkenalan', title: 'Orang & perkenalan',
      terms: ['Mensch', 'Dame', 'Damen', 'Gast', 'Bekannte', 'Beamte', 'Doktor', 'Gruppe', 'kennenlernen', 'vorstellen'],
    },
    {
      slug: 'perayaan-undangan', title: 'Perayaan & undangan',
      terms: ['Feier', 'feiern', 'Hochzeit', 'Einladung', 'Geschenk', 'Glückwunsch', 'gratulieren', 'mitbringen'],
    },
    {
      slug: 'kegiatan-bersama', title: 'Kegiatan bersama',
      terms: ['mitmachen', 'Getränk', 'Lied', 'Disco', 'grillen', 'willkommen'],
    },
    {
      slug: 'wisata-budaya', title: 'Wisata & budaya',
      terms: ['wandern', 'Rad fahren', 'Führung', 'Sehenswürdigkeit', 'besichtigen', 'Prospekt', 'international', 'kulturell', 'fremd'],
    },
    {
      slug: 'kebahagiaan-perasaan', title: 'Kebahagiaan & perasaan',
      terms: ['Glück', 'glücklich', 'zufrieden', 'lachen', 'sich freuen'],
    },
    {
      slug: 'sifat-keadaan-orang', title: 'Sifat & keadaan orang',
      terms: ['lieb', 'böse', 'gestorben', 'tot'],
    },
  ],
  'a1/zeit': [
    {
      slug: 'hari-dalam-seminggu', title: 'Hari dalam seminggu',
      terms: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonnabend', 'Sonntag', 'Wochenende', 'Wochentag'],
    },
    {
      slug: 'nama-bulan', title: 'Nama bulan',
      terms: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    },
    {
      slug: 'musim', title: 'Musim',
      terms: ['Frühling', 'Frühjahr', 'Sommer', 'Herbst', 'Winter'],
    },
    {
      slug: 'kalender-janji', title: 'Kalender & janji',
      terms: ['Tag', 'Woche', 'Monat', 'Jahr', 'Datum', 'Termin'],
    },
    {
      slug: 'jam-satuan-waktu', title: 'Jam & satuan waktu',
      terms: ['Stunde', 'Minute', 'Sekunde', 'Uhr'],
    },
    {
      slug: 'bagian-hari', title: 'Bagian hari',
      terms: ['Morgen', 'Vormittag', 'Mittag', 'Nachmittag', 'Abend', 'Nacht'],
    },
    {
      slug: 'kapan', title: 'Kapan?',
      terms: ['heute', 'morgen', 'gestern', 'jetzt', 'später', 'früh', 'spät'],
    },
    {
      slug: 'seberapa-sering', title: 'Seberapa sering?',
      terms: ['immer', 'oft', 'manchmal', 'nie'],
    },
  ],
  'a1/essen': [
    {
      slug: 'makanan-pokok-roti', title: 'Makanan pokok & roti',
      terms: ['Brot', 'Kartoffel', 'Reis', 'Nudel', 'Kuchen', 'Brötchen'],
    },
    {
      slug: 'buah-sayuran', title: 'Buah & sayuran',
      terms: ['Apfel', 'Gemüse', 'Obst', 'Banane', 'Orange', 'Tomate', 'Salat'],
    },
    {
      slug: 'lauk-produk-susu', title: 'Lauk & produk susu',
      terms: ['Ei', 'Fisch', 'Fleisch', 'Hähnchen', 'Käse', 'Wurst', 'Butter'],
    },
    {
      slug: 'minuman-rasa-haus', title: 'Minuman & rasa haus',
      terms: ['Milch', 'Wasser', 'Kaffee', 'trinken', 'Tee', 'Saft', 'Bier', 'Wein', 'Durst'],
    },
    {
      slug: 'memasak-rasa', title: 'Memasak & rasa',
      terms: ['Suppe', 'Zucker', 'Salz', 'lecker', 'kochen', 'schmecken'],
    },
    {
      slug: 'waktu-makan-lapar', title: 'Waktu makan & lapar',
      terms: ['essen', 'Frühstück', 'Mittagessen', 'Abendessen', 'Hunger'],
    },
    {
      slug: 'di-restoran', title: 'Di restoran',
      terms: ['Restaurant', 'Café', 'Speisekarte', 'Rechnung', 'bestellen', 'bezahlen'],
    },
    {
      slug: 'peralatan-makan', title: 'Peralatan makan',
      terms: ['Glas', 'Tasse', 'Teller', 'Flasche'],
    },
  ],
  'a1/einkaufen': [
    {
      slug: 'toko-jam-buka', title: 'Toko & jam buka',
      terms: ['Geschäft', 'Supermarkt', 'Markt', 'Bäckerei', 'Öffnungszeit', 'offen', 'geschlossen'],
    },
    {
      slug: 'penjual-pembeli-transaksi', title: 'Penjual, pembeli & transaksi',
      terms: ['Kunde', 'Verkäufer', 'Verkäuferin', 'kaufen', 'verkaufen', 'brauchen', 'suchen', 'nehmen'],
    },
    {
      slug: 'harga-pembayaran', title: 'Harga & pembayaran',
      terms: ['Kasse', 'Angebot', 'Geld', 'Karte', 'Tasche', 'billig', 'teuer', 'zusammen'],
    },
    {
      slug: 'takaran-kemasan', title: 'Takaran & kemasan',
      terms: ['Kilo', 'Liter', 'Gramm', 'Kilogramm', 'Pfund', 'Packung', 'Stück'],
    },
    {
      slug: 'jenis-pakaian', title: 'Jenis pakaian',
      terms: ['Kleidung', 'Hose', 'Hemd', 'T-Shirt', 'Jacke', 'Kleid', 'Rock'],
    },
    {
      slug: 'ukuran-mencoba-pakaian', title: 'Ukuran & mencoba pakaian',
      terms: ['Schuh', 'Mantel', 'Pullover', 'Größe', 'anprobieren', 'gefallen'],
    },
  ],
  'a1/wohnen': [
    {
      slug: 'rumah-ruangan', title: 'Rumah & ruangan',
      terms: ['Wohnung', 'Haus', 'Zimmer', 'Küche', 'Bad', 'Schlafzimmer', 'Wohnzimmer', 'Balkon', 'Garten', 'Toilette'],
    },
    {
      slug: 'bagian-bangunan', title: 'Bagian bangunan',
      terms: ['Fenster', 'Tür', 'Treppe', 'Aufzug', 'Wand', 'Boden', 'Schlüssel'],
    },
    {
      slug: 'sewa-pindah-tetangga', title: 'Sewa, pindah & tetangga',
      terms: ['Miete', 'Vermieter', 'Nachbar', 'Nachbarin', 'Quadratmeter', 'mieten', 'umziehen'],
    },
    {
      slug: 'perabot-rumah', title: 'Perabot rumah',
      terms: ['Möbel', 'Bett', 'Stuhl', 'Schrank', 'Sofa', 'Lampe'],
    },
    {
      slug: 'peralatan-rumah-tangga', title: 'Peralatan rumah tangga',
      terms: ['Kühlschrank', 'Herd', 'Waschmaschine', 'Heizung'],
    },
    {
      slug: 'kebersihan-suasana-rumah', title: 'Kebersihan & suasana rumah',
      terms: ['putzen', 'aufräumen', 'hell', 'dunkel', 'ruhig', 'laut'],
    },
  ],
  'a1/alltag': [
    {
      slug: 'mandi-berpakaian', title: 'Mandi & berpakaian',
      terms: ['duschen', 'Dusche', 'baden', 'anziehen', 'ausziehen', 'aussehen'],
    },
    {
      slug: 'kebiasaan-indra', title: 'Kebiasaan & indra',
      terms: ['frühstücken', 'rauchen', 'Zigarette', 'riechen'],
    },
    {
      slug: 'menggunakan-memperbaiki-benda', title: 'Menggunakan & memperbaiki benda',
      terms: ['legen', 'stellen', 'halten', 'benutzen', 'reparieren', 'Reparatur', 'drucken', 'anklicken'],
    },
    {
      slug: 'menyerahkan-menerima', title: 'Menyerahkan & menerima',
      terms: ['abgeben', 'abholen', 'mitnehmen', 'kriegen', 'vermieten'],
    },
    {
      slug: 'permintaan-kesopanan', title: 'Permintaan & kesopanan',
      terms: ['anbieten', 'bitten', 'danken', 'Dank', 'empfehlen', 'entschuldigen', 'erklären', 'erlauben'],
    },
    {
      slug: 'tindakan-hasil', title: 'Tindakan & hasil',
      terms: ['fehlen', 'gewinnen', 'sich kümmern', 'tun', 'enden'],
    },
    {
      slug: 'keadaan-benda-dengan-sein', title: 'Keadaan benda dengan sein',
      terms: ['an sein', 'aus sein', 'auf sein', 'zu sein', 'weg sein'],
    },
  ],
  'a1/dinge': [
    {
      slug: 'waktu-urutan-bagian', title: 'Waktu, urutan & bagian',
      terms: ['Zeit', 'Anfang', 'Ende', 'Mitte', 'Schluss', 'Teil'],
    },
    {
      slug: 'masalah-rencana', title: 'Masalah & rencana',
      terms: ['Problem', 'Hilfe', 'Ordnung', 'Plan'],
    },
    {
      slug: 'lingkungan-alam', title: 'Lingkungan & alam',
      terms: ['Blick', 'Welt', 'Dorf', 'Baum', 'Blume', 'Feuer'],
    },
    {
      slug: 'belanja-bahan-makanan', title: 'Belanja & bahan makanan',
      terms: ['Gewicht', 'Laden', 'Lokal', 'Lebensmittel', 'Appetit', 'Birne', 'Schinken', 'Öl'],
    },
    {
      slug: 'ruangan-perlengkapan', title: 'Ruangan & perlengkapan',
      terms: ['Apartment', 'Raum', 'Stock', 'Maschine'],
    },
    {
      slug: 'media-dokumen-informasi', title: 'Media, dokumen & informasi',
      terms: ['Drucker', 'Fax', 'CD', 'Papiere', 'Anzeige', 'Aussage'],
    },
  ],
  'a1/stadt': [
    {
      slug: 'kendaraan', title: 'Kendaraan',
      terms: ['Bus', 'Zug', 'U-Bahn', 'S-Bahn', 'Straßenbahn', 'Taxi', 'Auto', 'Fahrrad'],
    },
    {
      slug: 'stasiun-tiket', title: 'Stasiun & tiket',
      terms: ['Bahnhof', 'Haltestelle', 'Fahrkarte', 'Ticket', 'Gleis', 'Platz'],
    },
    {
      slug: 'jalan-akses', title: 'Jalan & akses',
      terms: ['Kreuzung', 'Ampel', 'Brücke', 'Ecke', 'Weg', 'Eingang', 'Ausgang', 'Parkplatz'],
    },
    {
      slug: 'tempat-umum', title: 'Tempat umum',
      terms: ['Post', 'Bank', 'Kino', 'Museum', 'Park', 'Kirche', 'Rathaus', 'Polizei', 'Zentrum'],
    },
    {
      slug: 'naik-turun-berpindah', title: 'Naik, turun & berpindah',
      terms: ['fahren', 'gehen', 'einsteigen', 'aussteigen', 'umsteigen', 'abfahren', 'ankommen'],
    },
    {
      slug: 'arah-jarak', title: 'Arah & jarak',
      terms: ['links', 'rechts', 'geradeaus', 'hier', 'dort', 'weit', 'nah'],
    },
  ],
  'a1/reisen': [
    {
      slug: 'liburan-perjalanan', title: 'Liburan & perjalanan',
      terms: ['Reise', 'Urlaub', 'Ferien', 'reisen', 'besuchen', 'Gute Reise!'],
    },
    {
      slug: 'mata-angin-peta', title: 'Mata angin & peta',
      terms: ['Norden', 'Süden', 'Westen', 'Osten', 'Stadtplan'],
    },
    {
      slug: 'hotel-reservasi', title: 'Hotel & reservasi',
      terms: ['Hotel', 'Einzelzimmer', 'Doppelzimmer', 'Rezeption', 'Reservierung', 'buchen', 'reservieren', 'bleiben'],
    },
    {
      slug: 'bagasi-dokumen', title: 'Bagasi & dokumen',
      terms: ['Gepäck', 'Koffer', 'Pass', 'Visum', 'packen'],
    },
    {
      slug: 'penerbangan', title: 'Penerbangan',
      terms: ['Flughafen', 'Flugzeug', 'Flug', 'fliegen'],
    },
    {
      slug: 'destinasi-wisata', title: 'Destinasi wisata',
      terms: ['Meer', 'Strand', 'Berg', 'See', 'Ausland', 'Foto'],
    },
  ],
  'a1/unterwegs': [
    {
      slug: 'keberangkatan-sambungan', title: 'Keberangkatan & sambungan',
      terms: ['Abfahrt', 'Ankunft', 'Abflug', 'abfliegen', 'Bahn', 'Bahnsteig', 'Anschluss'],
    },
    {
      slug: 'jarak-jalan-raya', title: 'Jarak & jalan raya',
      terms: ['Kilometer', 'Meter', 'Zentimeter', 'Autobahn', 'Fahrer', 'Lkw'],
    },
    {
      slug: 'pengumuman-telepon', title: 'Pengumuman & telepon',
      terms: ['Durchsage', 'Ansage', 'Anrufbeantworter', 'Vorwahl'],
    },
    {
      slug: 'loket-fasilitas-umum', title: 'Loket & fasilitas umum',
      terms: ['Schalter', 'Auskunft', 'gültig', 'Halle', 'Automat', 'Kiosk'],
    },
    {
      slug: 'layanan-perjalanan', title: 'Layanan perjalanan',
      terms: ['Zoll', 'Reisebüro', 'Reiseführer', 'übernachten', 'Halbpension', 'Eintritt'],
    },
    {
      slug: 'papan-petunjuk-larangan', title: 'Papan petunjuk & larangan',
      terms: ['geöffnet', 'verboten', 'Vorsicht', 'Achtung', 'Schild'],
    },
    {
      slug: 'tombol-lampu', title: 'Tombol & lampu',
      terms: ['drücken', 'Licht', 'anmachen', 'ausmachen'],
    },
  ],
  'a1/koerper': [
    {
      slug: 'kepala-wajah', title: 'Kepala & wajah',
      terms: ['Kopf', 'Gesicht', 'Auge', 'Ohr', 'Nase', 'Mund', 'Zahn', 'Hals', 'Haar'],
    },
    {
      slug: 'tubuh-anggota-gerak', title: 'Tubuh & anggota gerak',
      terms: ['Körper', 'Arm', 'Hand', 'Finger', 'Bein', 'Fuß', 'Bauch', 'Rücken', 'Herz'],
    },
    {
      slug: 'dokter-fasilitas-obat', title: 'Dokter, fasilitas & obat',
      terms: ['Arzt', 'Ärztin', 'Praxis', 'Krankenhaus', 'Apotheke', 'Medikament', 'Tablette'],
    },
    {
      slug: 'gejala-penyakit', title: 'Gejala & penyakit',
      terms: ['Schmerz', 'Fieber', 'Erkältung', 'krank', 'müde', 'wehtun'],
    },
    {
      slug: 'kesehatan-pemulihan', title: 'Kesehatan & pemulihan',
      terms: ['gesund', 'helfen', 'schlafen', 'Gute Besserung!'],
    },
  ],
  'a1/arbeit': [
    {
      slug: 'pekerjaan-tempat-kerja', title: 'Pekerjaan & tempat kerja',
      terms: ['Arbeit', 'Job', 'Firma', 'Büro', 'Fabrik', 'Arbeitsplatz', 'Stelle'],
    },
    {
      slug: 'rekan-kegiatan-kantor', title: 'Rekan & kegiatan kantor',
      terms: ['Kollege', 'Kollegin', 'Chef', 'Chefin', 'Computer', 'Besprechung'],
    },
    {
      slug: 'gaji-jam-kerja', title: 'Gaji & jam kerja',
      terms: ['Gehalt', 'Pause', 'Feierabend', 'Praktikum', 'Teilzeit', 'Vollzeit'],
    },
    {
      slug: 'jenis-profesi', title: 'Jenis profesi',
      terms: ['Ingenieur', 'Krankenschwester', 'Krankenpfleger', 'Kellner', 'Koch', 'Mechaniker', 'Friseur', 'Polizist', 'Hausfrau', 'Rentner'],
    },
    {
      slug: 'kegiatan-bekerja', title: 'Kegiatan bekerja',
      terms: ['arbeiten', 'verdienen', 'anfangen', 'aufhören', 'machen', 'studieren'],
    },
    {
      slug: 'kondisi-pekerjaan', title: 'Kondisi pekerjaan',
      terms: ['arbeitslos', 'frei', 'fertig', 'schwer', 'leicht'],
    },
  ],
  'a1/schule': [
    {
      slug: 'sekolah-kelas-pengajar', title: 'Sekolah, kelas & pengajar',
      terms: ['Schule', 'Lehrer', 'Lehrerin', 'Kurs', 'Klasse', 'Unterricht', 'Universität', 'Schüler'],
    },
    {
      slug: 'buku-alat-tulis', title: 'Buku & alat tulis',
      terms: ['Buch', 'Heft', 'Stift', 'Tisch', 'Kugelschreiber', 'Bleistift', 'Papier'],
    },
    {
      slug: 'huruf-kata-makna', title: 'Huruf, kata & makna',
      terms: ['Wörterbuch', 'Seite', 'Wort', 'Satz', 'Buchstabe', 'bedeuten', 'Thema'],
    },
    {
      slug: 'kegiatan-belajar', title: 'Kegiatan belajar',
      terms: ['lernen', 'schreiben', 'lesen', 'hören', 'verstehen', 'wiederholen'],
    },
    {
      slug: 'tanya-jawab-koreksi', title: 'Tanya jawab & koreksi',
      terms: ['Frage', 'Antwort', 'Fehler', 'fragen', 'antworten', 'richtig', 'falsch'],
    },
    {
      slug: 'tugas-ujian', title: 'Tugas & ujian',
      terms: ['Prüfung', 'Hausaufgabe', 'Aufgabe', 'Beispiel', 'Lösung', 'Ergebnis', 'Test', 'Bogen'],
    },
  ],
  'a1/freizeit': [
    {
      slug: 'olahraga-permainan', title: 'Olahraga & permainan',
      terms: ['Sport', 'Fußball', 'Ball', 'Spiel', 'Schwimmbad', 'Verein', 'spielen', 'schwimmen', 'laufen'],
    },
    {
      slug: 'musik-pertunjukan', title: 'Musik & pertunjukan',
      terms: ['Musik', 'Konzert', 'Gitarre', 'Klavier', 'tanzen', 'singen'],
    },
    {
      slug: 'film-media-seni', title: 'Film, media & seni',
      terms: ['Film', 'Theater', 'Zeitung', 'Fernseher', 'Bild', 'fernsehen', 'malen'],
    },
    {
      slug: 'jalan-jalan-hewan-peliharaan', title: 'Jalan-jalan & hewan peliharaan',
      terms: ['Spaziergang', 'Ausflug', 'Hund', 'Katze', 'spazieren gehen'],
    },
    {
      slug: 'minat-kegiatan-bersama', title: 'Minat & kegiatan bersama',
      terms: ['Freizeit', 'Party', 'Lust', 'treffen', 'einladen', 'mögen', 'gern', 'lustig'],
    },
  ],
  'a1/kommunikation': [
    {
      slug: 'telepon-kendala', title: 'Telepon & kendala',
      terms: ['Telefon', 'Handy', 'Anruf', 'Moment', 'anrufen', 'telefonieren', 'besetzt', 'kaputt'],
    },
    {
      slug: 'pesan-internet', title: 'Pesan & internet',
      terms: ['Nachricht', 'E-Mail', 'Internet', 'Passwort'],
    },
    {
      slug: 'surat-kiriman', title: 'Surat & kiriman',
      terms: ['Brief', 'Postkarte', 'Paket', 'Briefmarke', 'Absender', 'Empfänger', 'schicken', 'bekommen'],
    },
    {
      slug: 'percakapan-pengetahuan', title: 'Percakapan & pengetahuan',
      terms: ['Gespräch', 'Information', 'sagen', 'erzählen', 'wissen', 'kennen'],
    },
    {
      slug: 'teks-tanda-tangan', title: 'Teks & tanda tangan',
      terms: ['Text', 'Unterschrift', 'ausfüllen', 'unterschreiben'],
    },
  ],
  'a1/wetter': [
    {
      slug: 'langit-gejala-cuaca', title: 'Langit & gejala cuaca',
      terms: ['Wetter', 'Sonne', 'Regen', 'Schnee', 'Wind', 'Wolke', 'Gewitter', 'Himmel'],
    },
    {
      slug: 'suhu-udara', title: 'Suhu udara',
      terms: ['Temperatur', 'Grad', 'warm', 'kalt', 'heiß', 'kühl'],
    },
    {
      slug: 'menggambarkan-cuaca', title: 'Menggambarkan cuaca',
      terms: ['regnen', 'schneien', 'scheinen', 'sonnig', 'windig', 'schön'],
    },
  ],
  'a1/farben': [
    {
      slug: 'nama-warna', title: 'Nama warna',
      terms: ['Farbe', 'rot', 'blau', 'grün', 'gelb', 'schwarz', 'weiß', 'braun', 'grau', 'orange', 'rosa', 'bunt'],
    },
    {
      slug: 'ukuran-kecepatan-jumlah', title: 'Ukuran, kecepatan & jumlah',
      terms: ['groß', 'klein', 'lang', 'kurz', 'schnell', 'langsam', 'viel', 'wenig'],
    },
    {
      slug: 'kondisi-kualitas', title: 'Kondisi & kualitas',
      terms: ['neu', 'gut', 'schlecht', 'sauber', 'schmutzig', 'toll'],
    },
    {
      slug: 'sifat-kesan', title: 'Sifat & kesan',
      terms: ['nett', 'freundlich', 'interessant', 'langweilig', 'wichtig'],
    },
  ],
  'a1/verben': [
    {
      slug: 'kemampuan-izin-keinginan', title: 'Kemampuan, izin & keinginan',
      terms: ['können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
    },
    {
      slug: 'melihat-berpikir', title: 'Melihat & berpikir',
      terms: ['sehen', 'finden', 'denken', 'glauben', 'vergessen'],
    },
    {
      slug: 'memberi-membawa', title: 'Memberi & membawa',
      terms: ['geben', 'bringen', 'holen', 'zeigen'],
    },
    {
      slug: 'waktu-perubahan', title: 'Waktu & perubahan',
      terms: ['werden', 'warten', 'beginnen', 'dauern'],
    },
    {
      slug: 'posisi-gerakan', title: 'Posisi & gerakan',
      terms: ['stehen', 'sitzen', 'liegen', 'aufstehen', 'mitkommen'],
    },
    {
      slug: 'buka-tutup-kegiatan-harian', title: 'Buka-tutup & kegiatan harian',
      terms: ['öffnen', 'schließen', 'aufmachen', 'zumachen', 'einkaufen', 'funktionieren', 'waschen'],
    },
    {
      slug: 'kehidupan-hubungan', title: 'Kehidupan & hubungan',
      terms: ['lieben', 'leben', 'gehören', 'heiraten'],
    },
  ],
  'a1/adverbien': [
    {
      slug: 'penilaian-kemungkinan', title: 'Penilaian & kemungkinan',
      terms: ['wunderbar', 'einfach', 'möglich', 'normal', 'klar', 'günstig', 'bekannt'],
    },
    {
      slug: 'suara-ukuran-rasa', title: 'Suara, ukuran & rasa',
      terms: ['leise', 'hoch', 'breit', 'bitter'],
    },
    {
      slug: 'perbandingan-pilihan', title: 'Perbandingan & pilihan',
      terms: ['besser', 'am besten', 'lieber', 'Lieblings-', 'mehr'],
    },
    {
      slug: 'ketepatan-waktu-dekat', title: 'Ketepatan & waktu dekat',
      terms: ['pünktlich', 'eilig', 'bald', 'sofort', 'gleich', 'gerade', 'zurzeit'],
    },
    {
      slug: 'urutan-durasi-frekuensi', title: 'Urutan, durasi & frekuensi',
      terms: ['letzte', 'nächste', 'früher', 'lange', 'einmal', 'meistens'],
    },
    {
      slug: 'posisi-arah', title: 'Posisi & arah',
      terms: ['zurück', 'weiter', 'oben', 'unten', 'hinten', 'daneben', 'draußen', 'da'],
    },
    {
      slug: 'cara-hubungan-gagasan', title: 'Cara & hubungan gagasan',
      terms: ['automatisch', 'allein', 'so', 'also', 'dann'],
    },
  ],
  'a1/kleinwoerter': [
    {
      slug: 'kata-tanya', title: 'Kata tanya',
      terms: ['wer', 'was', 'wo', 'woher', 'wohin', 'wann', 'wie', 'warum', 'welcher'],
    },
    {
      slug: 'tempat-asal-tujuan', title: 'Tempat, asal & tujuan',
      terms: ['in', 'an', 'auf', 'von', 'zu', 'nach', 'bei', 'vor', 'neben'],
    },
    {
      slug: 'penyertaan-tujuan-batas-waktu', title: 'Penyertaan, tujuan & batas waktu',
      terms: ['mit', 'für', 'ohne', 'bis', 'seit'],
    },
    {
      slug: 'kata-penghubung', title: 'Kata penghubung',
      terms: ['und', 'oder', 'aber', 'denn', 'sondern'],
    },
    {
      slug: 'penekanan-pembatasan', title: 'Penekanan & pembatasan',
      terms: ['auch', 'nur', 'noch', 'schon', 'sehr'],
    },
    {
      slug: 'jumlah-sikap-penutur', title: 'Jumlah & sikap penutur',
      terms: ['etwas', 'nichts', 'alles', 'vielleicht', 'leider', 'natürlich'],
    },
  ],
  'a1/pronomen': [
    {
      slug: 'kata-ganti-subjek', title: 'Kata ganti subjek',
      terms: ['ich', 'er', 'sie', 'es', 'wir', 'ihr', 'man'],
    },
    {
      slug: 'objek-kata-ganti-refleksif', title: 'Objek & kata ganti refleksif',
      terms: ['dich', 'dir', 'ihn', 'ihm', 'sich'],
    },
    {
      slug: 'kepemilikan', title: 'Kepemilikan',
      terms: ['mein', 'dein', 'unser', 'euer'],
    },
    {
      slug: 'artikel-negasi', title: 'Artikel & negasi',
      terms: ['der', 'ein', 'kein', 'nicht'],
    },
    {
      slug: 'penunjuk-jumlah', title: 'Penunjuk & jumlah',
      terms: ['dieser', 'jeder', 'alle', 'andere', 'beide'],
    },
    {
      slug: 'kata-depan', title: 'Kata depan',
      terms: ['ab', 'um', 'durch', 'gegen', 'über', 'unter', 'zwischen'],
    },
    {
      slug: 'frasa-umum-salam-penutup', title: 'Frasa umum & salam penutup',
      terms: ['was für ein', 'ein bisschen', 'Mit freundlichen Grüßen', 'Auf Wiederhören'],
    },
  ],
}
