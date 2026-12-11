/**
 * Hand-picked pictures for Klar English cards (reviewed, not automatic).
 *
 * Rules (same as Klar Deutsch, scripts/de-visual/picks.ts):
 * - Only when the picture shows the meaning itself. Abstract words, verbs of
 *   thought, linking words, letter phrases, policies and family relations get nothing.
 * - Never a picture that teaches a wrong meaning (UK 'chips' = 🍟, 'bill' ≠ beak,
 *   'surgery' = GP practice, so no picture).
 * - Inside one deck, one picture means one word (near-synonyms may share).
 * - Homographs (same spelling in two decks) are keyed 'deck/word'.
 * - A trailing "?" marks a pick the owner should double-check.
 *
 * Emoji are drawn with Fluent Emoji Flat (MIT); see scripts/en-visual/build.ts.
 */
export const EMOJI: Record<string, string> = {
  // time-numbers
  date: '📅', weight: '⚖️', measure: '📏',
  // personal
  male: '♂️', female: '♀️', engaged: '💍', married: '💒?', 'personal/sign': '✍️', tick: '☑️',
  'proof of identity': '🪪', child: '🧒', baby: '👶', adult: '🧑', elderly: '🧓',
  bald: '🧑‍🦲', curly: '🧑‍🦱', beard: '🧔', cheerful: '😄',
  // housing
  'block of flats': '🏢', 'detached house': '🏡', 'terraced house': '🏘️', bungalow: '🏠?', lift: '🛗',
  'parking space': '🅿️', sofa: '🛋️', furniture: '🪑?', key: '🔑', pet: '🐾', 'move house': '📦?', location: '📍',
  // transport
  ticket: '🎫', 'turn left': '⬅️', 'straight on': '⬆️', 'traffic lights': '🚦', pedestrian: '🚶',
  motorway: '🛣️', underground: '🚇', tram: '🚊', coach: '🚍', 'bus stop': '🚏', station: '🚉',
  'taxi rank': '🚕?', carriage: '🚃', seat: '💺', 'car park': '🅿️', petrol: '⛽', 'driving licence': '🪪',
  vehicle: '🚗', cyclist: '🚴', tyre: '🛞', map: '🗺️', 'transport/sign': '🪧', ferry: '⛴️', bridge: '🌉',
  announcement: '📢', roadworks: '🚧',
  // travel
  luggage: '🧳', suitcase: '🧳', backpack: '🎒', hotel: '🏨', 'travel/reception': '🛎️',
  'passport control': '🛂', customs: '🛃', flight: '✈️', 'take off': '🛫', land: '🛬', holiday: '🏖️',
  campsite: '⛺', resort: '🏝️', cruise: '🛳️', 'travel/safe': '🔐?', valuables: '💎?', 'wake-up call': '⏰',
  'boarding pass': '🎫?', 'window seat': '💺?', shuttle: '🚐?',
  // shopping
  receipt: '🧾', 'price tag': '🏷️', delivery: '🚚', parcel: '📦', trolley: '🛒', basket: '🧺',
  'carrier bag': '🛍️', 'department store': '🏬', 'shopping centre': '🏬', shop: '🏪', 'gift-wrap': '🎁',
  change: '🪙?',
  // money
  cash: '💷', note: '💷', 'cash machine': '🏧', 'money/card': '💳', 'credit card': '💳', PIN: '🔢',
  coin: '🪙', wallet: '👛?', branch: '🏦', 'exchange rate': '💱',
  // health
  GP: '🧑‍⚕️', medicine: '💊', 'health/tablet': '💊', injection: '💉', vaccination: '💉', cream: '🧴?',
  injury: '🤕', sneeze: '🤧', ill: '🤒', 'have a temperature': '🌡️', vomit: '🤮', 'feel sick': '🤢',
  dizzy: '😵‍💫', virus: '🦠', 'X-ray': '🩻', bleed: '🩸', 'check-up': '🩺?', ambulance: '🚑',
  hospital: '🏥', plaster: '🩹', dentist: '🦷', optician: '👓', pregnant: '🤰', emergency: '🚨',
  // leisure
  weights: '🏋️', locker: '🛅?', swim: '🏊', 'swimming costume': '🩱', lifeguard: '🛟?', sauna: '🧖',
  yoga: '🧘', cycling: '🚴', hiking: '🥾', jogging: '🏃', win: '🏆', trainers: '👟', racket: '🏸?',
  goggles: '🥽', museum: '🏛️', gallery: '🖼️', theatre: '🎭', cinema: '🎦', instrument: '🎻?',
  'board game': '🎲', gardening: '🌱?', photography: '📷', camping: '🏕️', dancing: '💃', muscle: '💪',
  craft: '🧶?',
  // courses
  graduate: '🧑‍🎓', lecturer: '🧑‍🏫', textbook: '📘', 'take notes': '✍️', exam: '📝', certificate: '📜',
  diploma: '📜', degree: '🎓',
  // community
  vote: '🗳️', library: '📚', audiobook: '🎧', 'post office': '🏤', 'police station': '🚓',
  'fire station': '🚒', noise: '🔊', quiet: '🤫', playground: '🛝', 'public toilets': '🚻',
  bin: '🗑️', recycling: '♻️', 'post box': '📮',
  // food
  chef: '🧑‍🍳', fry: '🍳', dessert: '🍰', bill: '🧾', takeaway: '🥡', pub: '🍺?', nut: '🥜?', dairy: '🥛?',
  breakfast: '🥐?', 'packed lunch': '🍱', tea: '🫖', delicious: '😋', tasty: '😋', spicy: '🌶️', sour: '🍋',
  salty: '🧂', sweet: '🍬', cutlery: '🍴', knife: '🔪', spoon: '🥄', bowl: '🥣', chips: '🍟', biscuit: '🍪',
  'jacket potato': '🥔', seafood: '🦐', beef: '🥩?', vegetable: '🥦', 'tap water': '🚰', 'soft drink': '🥤',
  meal: '🍽️',
  // events
  celebrate: '🥳', celebration: '🎊', party: '🎉', wedding: '💒', bride: '👰', groom: '🤵', engagement: '💍',
  birthday: '🎂', graduation: '🎓', fireworks: '🎆', present: '🎁', gift: '🎁', applause: '👏', toast: '🥂',
  balloon: '🎈', prize: '🏆', award: '🏅', Christmas: '🎄', barbecue: '🍖?', funeral: '⚰️', invitation: '💌',
  'live music': '🎶',
  // repairs
  repair: '🔧', fix: '🔧', drip: '💧', pest: '🪳?', mouse: '🐁', smell: '👃', electricity: '⚡', plug: '🔌',
  battery: '🔋', 'light bulb': '💡', 'repairs/tap': '🚰?', toilet: '🚽', shower: '🚿', wall: '🧱', lock: '🔒',
  doorbell: '🔔?', plumber: '🪠?', tradesperson: '🧑‍🔧', handyman: '🧑‍🔧', tool: '🧰', ladder: '🪜',
  screwdriver: '🪛', hammer: '🔨', paint: '🖌️', screw: '🔩?', DIY: '🛠️',
  // environment
  weather: '🌦️', temperature: '🌡️', sunny: '☀️', sunshine: '🌞', cloudy: '⛅', overcast: '☁️', rain: '🌧️',
  snow: '🌨️', ice: '🧊', fog: '🌫️', wind: '🌬️', windy: '🌬️', storm: '⛈️', thunderstorm: '⛈️',
  lightning: '🌩️', heatwave: '🥵', freezing: '🥶', spring: '🌸', summer: '🌻', autumn: '🍂', winter: '⛄',
  pollution: '🏭?', recycle: '♻️', forest: '🌲', countryside: '🏞️?', coast: '🏖️?', plant: '🌱', fuel: '⛽',
  chemical: '🧪', toxic: '☠️', 'weather warning': '⚠️',
  // technology
  email: '📧', password: '🔑', signal: '📶', computer: '🖥️', laptop: '💻', 'mobile phone': '📱',
  keyboard: '⌨️', 'technology/charge': '🔋', 'Wi-Fi': '🛜', internet: '🌐', folder: '📁', document: '📄',
  printer: '🖨️', link: '🔗', search: '🔍', attach: '📎', attachment: '📎', delete: '🗑️',
  'technology/save': '💾', camera: '📷', microphone: '🎤', headphones: '🎧', volume: '🔊', message: '💬',
  inbox: '📥', ring: '📞', click: '🖱️?', settings: '⚙️', notification: '🔔', secure: '🔒?',
  // describing
  disappointed: '😞?', embarrassed: '😳?',
  // jobs
  cleaner: '🧹?', labourer: '👷?',
  // interview
  handshake: '🤝', nervous: '😰', multitask: '🤹?',
  // contracts
  'night shift': '🌙?',
  // workplace
  manager: '🧑‍💼', 'ID badge': '🪪', 'swipe card': '💳?', stationery: '✏️?', 'filing cabinet': '🗄️',
  memo: '📝', warning: '⚠️', noticeboard: '📌?', 'prayer room': '🛐', 'work from home': '🏠?',
  'front desk': '🛎️?', disability: '♿',
  // safety
  'first aid': '⛑️', 'fire alarm': '🚨', 'fire extinguisher': '🧯', smoke: '💨', 'hard hat': '👷?',
  glove: '🧤', mask: '😷', 'safety glasses': '🥽', 'high-visibility': '🦺', spill: '🫗?', caution: '⚠️',
  'warning sign': '⚠️', prohibited: '🚫', flammable: '🔥', 'electric shock': '⚡', hygiene: '🧼',
  disinfectant: '🧴?',
  // training
  goal: '🎯', praise: '👏?',
  // meetings
  calendar: '📅', diary: '📔?', mute: '🔇', 'video call': '📹?', 'show of hands': '🙋',
  // customers
  calm: '😌', frustrated: '😤?', upset: '😢?', greet: '👋', accessible: '♿',
  // business
  factory: '🏭', growth: '📈', loss: '📉?', launch: '🚀?', invoice: '🧾', headquarters: '🏢?', figures: '📊',
  // letters
  Hi: '👋', signature: '✍️',
  // society
  police: '👮', law: '⚖️', 'society/court': '🧑‍⚖️?', urban: '🏙️', rural: '🏞️?', 'public transport': '🚌',
  'artificial intelligence': '🤖', statistics: '📊', trend: '📈', surveillance: '📹?',   'state school': '🏫?',

  // ---- expanded concrete coverage (reviewed by hand) ----
  // time-numbers
  hour: '🕐', minute: '⏱️', duration: '⏳', daily: '📆', weekly: '🗓️', measurement: '📐',
  // personal
  household: '🏠', appearance: '🪞',
  // housing
  garden: '🌳', mattress: '🛏️', storage: '🗃️', 'chest of drawers': '🗄️',
  // transport
  'pedestrian crossing': '🚸', directions: '🧭', exit: '🚪', fine: '💸', 'replacement bus': '🚌',
  // travel
  booking: '📆', hostel: '🛏️', passport: '🪪', souvenir: '🎁', landmark: '🗼', sightseeing: '📸',
  'baggage reclaim': '🛄', 'duty-free': '🛍️',
  // shopping
  refund: '💸', voucher: '🎟️', 'opening hours': '🕒', 'free of charge': '🆓', postage: '📮',
  material: '🧵', 'second-hand': '♻️', warranty: '📜?',
  // money
  savings: '🐷', insurance: '🛡️', 'expiry date': '📅', fee: '💸',
  // health
  asthma: '🫁', stitches: '🧵', ankle: '🦶', appointment: '📅', prescription: '📝', 'mental health': '🧠',
  // leisure
  pitch: '⚽?', court: '🎾?', 'rowing machine': '🚣?', 'sports hall': '🏟️?',
  'book club': '📖', 'day out': '🎡', quiz: '❓',
  // courses
  classroom: '🏫', dictionary: '📖', worksheet: '📄', research: '🔬', presentation: '📊',
  // community
  'town hall': '🏛️', 'food bank': '🥫', pothole: '🕳️', litter: '🚯', photocopier: '🖨️',
  'notice board': '📌?', 'bus shelter': '🚏?', neighbourhood: '🏡',
  // food
  menu: '📋', 'café': '☕', pork: '🐖', lamb: '🐑', alcohol: '🍷', recipe: '📖',
  vegetarian: '🥗', vegan: '🌱', 'main course': '🍛', lunch: '🥪', dinner: '🍲',
  snack: '🍿', tip: '💵', roast: '🍗?', sparkling: '🫧', fresh: '🥬', frozen: '🧊',
  // events
  festival: '🎪', fair: '🎡', gig: '🎸', stage: '🎭', entrance: '🚪', refreshments: '🥤', speech: '🎤',
  // repairs
  flood: '🌊', heating: '♨️?', freezer: '❄️', cooker: '🍳?', 'extractor fan': '🌀?',
  meter: '⏲️?', 'spare part': '⚙️', thermostat: '🌡️',
  // environment
  frost: '❄️', humid: '💦', climate: '🌍', wildlife: '🦌', nature: '🌿', deforestation: '🪓?',
  'natural disaster': '🌪️', drought: '🏜️', breeze: '🍃', 'carbon footprint': '👣',
  endangered: '🐼', extinct: '🦕',
  // technology
  charger: '🔌', software: '💿', 'IT support': '🧑‍💻', network: '🕸️', profile: '👤',
  // verbs
  'focus on': '🎯', solve: '🧩', protect: '🛡️', receive: '📥', increase: '📈', reduce: '📉',
  suggest: '💡', remove: '🗑️', store: '📦', discover: '🔍', organise: '📋', warn: '⚠️',
  // jobs
  CV: '📄', 'cover letter': '✉️', 'job offer': '📨', deadline: '⏳', uniform: '👔',
  engineer: '🧑‍🔧', advert: '📰',
  // workplace
  premises: '🏢', paperwork: '📄', newsletter: '📰', storeroom: '📦', 'key holder': '🔑',
  // safety
  'safety boots': '🥾', harness: '🪢', scaffolding: '🏗️', forklift: '🚜', defibrillator: '🫀',
  'ear defenders': '🎧', signage: '🪧', ventilation: '🌀', machinery: '⚙️',
  sharp: '🔪', 'assembly point': '🚩',
  // training
  workshop: '🛠️', 'e-learning': '💻', theory: '📖', trainee: '🧑‍🎓', trainer: '🧑‍🏫',
  // meetings
  agenda: '📋', minutes: '📝', 'conference call': '📞', 'time zone': '🌍', slide: '📊',
  // customers
  questionnaire: '📋', 'call centre': '🎧', interpreter: '🗣️', 'suggestion box': '📥',
  // business
  catalogue: '📖', logistics: '🚚', retail: '🏬', chain: '⛓️', 'trade fair': '🎪',
  // contracts
  contract: '📄', salary: '💷', payslip: '🧾', overtime: '⏰', shift: '🕒', payday: '📅',
  retirement: '👴', 'holiday entitlement': '🏖️',
  // society
  community: '🏘️',
}

/** Number words (and units/clock times that read best as written numbers). */
export const NUMBER: Record<string, string> = {
  zero: '0', oh: '0', nought: '0', hundred: '100', thousand: '1,000', million: '1,000,000', half: '½',
  dozen: '12', 'per cent': '%', point: '2.5', double: '77', first: '1st', second: '2nd', third: '3rd',
  fourth: '4th', fifth: '5th', ninth: '9th', twelfth: '12th', 'twenty-first': '21st', thirteen: '13',
  fifteen: '15', thirty: '30', fifty: '50', 'time-numbers/once': '1×', twice: '2×',
  "o'clock": '3:00', 'half past': '3:30', 'quarter past': '3:15', 'quarter to': '2:45', midday: '12:00',
  midnight: '00:00', '24-hour clock': '18:00', fortnight: '14 days', decade: '10 years', century: '100 years',
  weekday: 'Mon–Fri', weekend: 'Sat–Sun',
  kilogram: 'kg', metre: 'm', centimetre: 'cm', kilometre: 'km', mile: 'mi', litre: 'l', inch: 'in',
  foot: 'ft', pound: 'lb / £', stone: 'st', pint: 'pt', 'square metre': 'm²', minimum: 'min', maximum: 'max',
  'capital letter': 'A', 'lower case': 'a', hyphen: '-', slash: '/', Celsius: '°C',
}
