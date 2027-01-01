// The Automation Station product list.
// Prices are QI Systems' normal retail prices in rand, checked on the date below. Resellers may not advertise online below them.
// To change a price, edit the number. To remove a product, delete its line.
// Each product: id, cat (category), ic (icon), name, conn (wifi | zigbee | bluetooth | rf | wired | ''), desc, options [SKU, label, price]
// fit:1 = an electrician must install it   all:1 = one serves the whole property   kw = extra search words
const PRICES_CHECKED = '1 January 2027';
const CATEGORIES = [
  {id:'switches', name:'Wall switches & dimmers', ic:'switch', hint:'Replace the switch on your wall', plan:['lighting']},
  {id:'modules', name:'Hidden switch modules', ic:'chip', hint:'Fit behind the switch you have', plan:['lighting']},
  {id:'plugs', name:'Plugs, bulbs & fans', ic:'plug', hint:'Quick wins around the house', plan:['lighting','energy']},
  {id:'energy', name:'Geyser, pool & energy', ic:'bolt', hint:'Timers, meters and load control', plan:['energy']},
  {id:'cameras', name:'Cameras', ic:'camera', hint:'Indoor, outdoor and window', plan:['security']},
  {id:'sensors', name:'Sensors & alarms', ic:'motion', hint:'Doors, movement, leaks, siren', plan:['security']},
  {id:'climate', name:'Climate & air quality', ic:'temp', hint:'Temperature, aircon and air', plan:['climate']},
  {id:'gates', name:'Gate & garage', ic:'gate', hint:'Open and check from your phone', plan:['locks']},
  {id:'curtains', name:'Curtains', ic:'curtain', hint:'Motorised curtain rails', plan:['blinds']},
  {id:'garden', name:'Water & garden', ic:'drop', hint:'Irrigation and soil moisture', plan:['irrigation']},
  {id:'hubs', name:'Hubs & control panels', ic:'hub', hint:'Connect and run everything', plan:['voice']},
  {id:'remotes', name:'Remotes & buttons', ic:'remote', hint:'Control without your phone', plan:['voice','lighting']},
  {id:'accessories', name:'Accessories', ic:'box', hint:'Faceplates, boxes and parts', plan:[]},
];
const PRODUCTS = [
  // ---- wall switches & dimmers
  {id:'m5', cat:'switches', ic:'switch', name:'Sonoff M5 Matter wall switch', conn:'wifi', fit:1, note:'Needs a neutral wire', kw:'light apple alexa google', desc:'Push-button light switch that works with Apple Home, Alexa and Google Home.',
    options:[['M5-1CH-W-M','1 gang, white',389],['M5-2CH-W-M','2 gang, white',409],['M5-3CH-W-M','3 gang, white',429],['M5-1C-120MB','1 gang, dark grey',409],['M5-2C-120MB','2 gang, dark grey',429],['M5-3C-120MB','3 gang, dark grey',449]]},
  {id:'m5old', cat:'switches', ic:'switch', name:'Sonoff M5 wall switch', conn:'wifi', fit:1, note:'Needs a neutral wire', kw:'light', desc:'The earlier M5 switch, with app and voice control.', options:[['M5-1CH-B','1 gang, grey',389]]},
  {id:'t6', cat:'switches', ic:'switch', name:'Sonoff T6 wall switch', conn:'wifi', fit:1, note:'Needs a neutral wire', kw:'light matter apple scene', desc:'Matter light switch with an adjustable night light.',
    options:[['T6-1C-120M','1 gang, white',369],['T6-2C-120M','2 gang, white',429],['T6-3C-120M','3 gang, white',469],['T6-1C-120MB','1 gang, black',369],['T6-2C-120MB','2 gang, black',429],['T6-3C-120MB','3 gang, black',469]]},
  {id:'t5', cat:'switches', ic:'switch', name:'Sonoff TX Ultimate T5 touch switch', conn:'wifi', fit:1, note:'Needs a neutral wire', kw:'light touch glass rgb', desc:'Touch light switch with a ring of coloured light around the edge.',
    options:[['T5-1CH-120','1 gang, white',529],['T5-2CH-120','2 gang, white',559],['T5-3CH-120','3 gang, white',579],['T5-4CH-120','4 gang, white',589]]},
  {id:'zbm5', cat:'switches', ic:'switch', name:'Sonoff M5 Zigbee wall switch', conn:'zigbee', fit:1, note:'Works with or without a neutral wire', kw:'light no neutral', desc:'Zigbee light switch for homes old and new, whichever way they are wired.',
    options:[['ZBM5-1C-120W','1 gang, white',549],['ZBM5-2C-120W','2 gang, white',599],['ZBM5-3C-120W','3 gang, white',630],['ZBM5-1C-120-DG','1 gang, dark grey',554],['ZBM5-2C-120-DG','2 gang, dark grey',604],['ZBM5-3C-120-DG','3 gang, dark grey',634]]},
  {id:'dimw', cat:'switches', ic:'dim', name:'Sonoff Wi-Fi dimmer', conn:'wifi', fit:1, kw:'light dim matter', desc:'Smooth dimming for dimmable lights, with power monitoring.', options:[['MINI-DIM','',648]]},
  {id:'dimz', cat:'switches', ic:'dim', name:'Sonoff Zigbee dimmer', conn:'zigbee', fit:1, kw:'light dim', desc:'Smooth dimming for dimmable lights in a Zigbee home.', options:[['MINI-ZBDIM','',648]]},
  // ---- hidden modules
  {id:'basic', cat:'modules', ic:'chip', name:'Sonoff Basic switch', conn:'wifi', fit:1, kw:'relay light inline', desc:'Low-cost way to switch a light or small appliance from your phone.', options:[['BASICR4','Basic R4',189],['BASIC-1GS','Basic Matter',198]]},
  {id:'mini', cat:'modules', ic:'chip', name:'Sonoff Mini (Wi-Fi)', conn:'wifi', fit:1, kw:'relay light matter r4 extreme', desc:'Hides behind your existing light switch and makes it smart.', options:[['MINIR4','Mini R4 Extreme',249],['MINIR4-M','Mini R4 Matter',299]]},
  {id:'miniz', cat:'modules', ic:'chip', name:'Sonoff Mini (Zigbee)', conn:'zigbee', fit:1, kw:'relay light no neutral l2 r2', desc:'Small Zigbee module for behind your light switch.', options:[['ZBMINIR2','Mini R2',219],['ZBMINI-L2','Mini L2, no neutral needed',329]]},
  {id:'mini2w', cat:'modules', ic:'chip', name:'Sonoff Mini 2-channel (Wi-Fi)', conn:'wifi', fit:1, kw:'duo relay light matter', desc:'Controls two lights separately from one switch box.', options:[['MINI-2GS','',498]]},
  {id:'mini2z', cat:'modules', ic:'chip', name:'Sonoff Mini 2-channel (Zigbee)', conn:'zigbee', fit:1, kw:'duo relay light no neutral', desc:'Two lights from one box, in a Zigbee home.', options:[['MINI-ZB2GS','Standard',498],['MINI-ZB2GS-L','No neutral needed',459]]},
  {id:'mini16w', cat:'modules', ic:'chip', name:'Sonoff Mini 16 A (Wi-Fi)', conn:'wifi', fit:1, kw:'plug socket appliance energy matter', desc:'Makes an ordinary wall socket or appliance smart and tracks its power use.', options:[['MINI-1GSP','',399]]},
  {id:'mini16z', cat:'modules', ic:'chip', name:'Sonoff Mini 16 A (Zigbee)', conn:'zigbee', fit:1, kw:'plug socket appliance energy', desc:'The Zigbee version, with power tracking and overload protection.', options:[['MINI-ZB1GSP','',409]]},
  {id:'dual', cat:'modules', ic:'chip', name:'Sonoff Dual R3', conn:'wifi', fit:1, kw:'blinds motor roller two way relay', desc:'Runs two lights, or one roller blind motor. The full version also measures power.', options:[['DUALR3-LITE','Lite, no power metering',269],['DUALR3','With power metering',299]]},
  {id:'ch4', cat:'modules', ic:'chip', name:'Sonoff 4-channel switch', conn:'wifi', fit:1, kw:'relay four rf lights', desc:'Controls four circuits from one unit.', options:[['4CHR3','4CH R3',655],['4CHPROR3','4CH Pro R3, with RF remote support',829]]},
  // ---- plugs, bulbs, fans
  {id:'s60', cat:'plugs', ic:'plug', name:'Sonoff S60 smart plug', conn:'wifi', kw:'socket energy timer', desc:'Plug-in switch with timers and energy tracking. No wiring.', options:[['S60','',289]]},
  {id:'s60z', cat:'plugs', ic:'plug', name:'Sonoff S60 smart plug (Zigbee)', conn:'zigbee', kw:'socket energy timer', desc:'The same idea for a Zigbee home.', options:[['ZB-S60','',329]]},
  {id:'bulb', cat:'plugs', ic:'bulb', name:'Smart colour bulb', conn:'wifi', kw:'light lamp tuya smart life rgb globe', desc:'Full-colour Wi-Fi bulb. Uses the Smart Life app, not eWeLink.', options:[['QISB','',269]]},
  {id:'ifan', cat:'plugs', ic:'fan', name:'Sonoff iFan04 ceiling fan controller', conn:'wifi', fit:1, kw:'light remote', desc:'Controls a ceiling fan and its light. Includes a remote.', options:[['iFAN04','',509]]},
  // ---- energy
  {id:'pow16', cat:'energy', ic:'meter', name:'Sonoff POW 16 A power meter switch', conn:'wifi', fit:1, kw:'energy usage electricity', desc:'Switches an appliance and shows what it uses.', options:[['POWR316-Origin','Origin',359],['POWR316D','Elite, with screen',379]]},
  {id:'pow20', cat:'energy', ic:'bolt', name:'Sonoff POW Elite geyser timer, 20 A', conn:'wifi', fit:1, kw:'pool pump schedule electricity', desc:'Geyser or pool pump timer with a screen and live power use.', options:[['POWR320D','',429]]},
  {id:'din32', cat:'energy', ic:'bolt', name:'Sonoff 32 A geyser timer and DIN switch', conn:'wifi', fit:1, kw:'pool heat pump db board schedule electricity matter', desc:'Fits in the DB board. Schedules geysers, heat pumps and pool pumps, with overload protection.', options:[['BASIC-1GSP','Standard',509],['BASIC-1GSP-GEYSER','Geyser version, supplied as certified',509]]},
  {id:'din32z', cat:'energy', ic:'bolt', name:'Sonoff 32 A DIN switch (Zigbee)', conn:'zigbee', fit:1, kw:'geyser pool db board schedule', desc:'The Zigbee version for the DB board, with energy tracking.', options:[['BASIC-ZB1GSP','',549]]},
  {id:'shed', cat:'energy', ic:'bolt', name:'The LoadShedder', conn:'wifi', fit:1, all:1, kw:'load shedding inverter battery eskom power cut', desc:'Switches off heavy appliances such as the geyser when the grid goes down, to save your battery.', options:[['NEWLOADSHEDDER','',879]]},
  {id:'powct', cat:'energy', ic:'meter', name:'Sonoff POW CT ring meter', conn:'wifi', fit:1, all:1, kw:'energy usage electricity whole house clamp', desc:'Clamps around a cable to measure power use.', options:[['POW-CT','',749]]},
  {id:'ph3', cat:'energy', ic:'meter', name:'Sonoff 3-phase CT power meter', conn:'wifi', fit:1, all:1, kw:'energy usage three phase ethernet business', desc:'Measures all three phases and keeps up to five years of history.', options:[['PRO-3PCT120','',2499]]},
  // ---- cameras
  {id:'campt', cat:'cameras', ic:'camera', name:'Sonoff Pan-Tilt indoor camera', conn:'wifi', kw:'security baby pet cctv', desc:'Turns to see the whole room.', options:[['CAM-PT2','',789]]},
  {id:'camb1', cat:'cameras', ic:'camera', name:'Sonoff outdoor camera', conn:'wifi', kw:'security weatherproof cctv', desc:'Weatherproof (IP65), turns 180° and follows people.', options:[['CAM-B1P','',798]]},
  {id:'cams2', cat:'cameras', ic:'camera', name:'Sonoff S2 Slim indoor camera', conn:'wifi', kw:'security cctv', desc:'Compact 1080p camera with person detection and alert zones.', options:[['CAM-S2','',649]]},
  {id:'camw', cat:'cameras', ic:'camera', name:'Sonoff window camera', conn:'wifi', kw:'security glass cctv rental', desc:'Sticks inside a window to watch outside in 2K. No drilling.', options:[['CAM-S3W','',749]]},
  // ---- sensors
  {id:'doorz', cat:'sensors', ic:'door', name:'Sonoff door and window sensor (Zigbee)', conn:'zigbee', kw:'contact alarm open', desc:'Tells you when a door or window opens.', options:[['SNZB-04PR2','',289]]},
  {id:'doorw', cat:'sensors', ic:'door', name:'Sonoff door and window sensor (Wi-Fi)', conn:'wifi', kw:'contact alarm open dw2', desc:'Door alerts without a hub.', options:[['DW2-WIFI','',179]]},
  {id:'motion', cat:'sensors', ic:'motion', name:'Sonoff motion sensor', conn:'zigbee', kw:'movement pir alarm light', desc:'Turns on lights or sends an alert when someone moves.', options:[['SNZB-03P','Standard',279],['SNZB-03PR2','R2, faster, with light sensor',339]]},
  {id:'presz', cat:'sensors', ic:'motion', name:'Sonoff presence sensor (Zigbee)', conn:'zigbee', kw:'radar mmwave occupancy', desc:'Knows someone is in the room even when they sit still.', options:[['SNZB-06P','Standard',359],['SNZB-06P24','R2',599]]},
  {id:'presw', cat:'sensors', ic:'motion', name:'Sonoff presence sensor (Wi-Fi)', conn:'wifi', kw:'radar mmwave occupancy matter', desc:'Room presence sensing without a Zigbee hub.', options:[['SNWF-06P24','',599]]},
  {id:'leak', cat:'sensors', ic:'drop', name:'Sonoff water leak sensor', conn:'zigbee', kw:'geyser flood burst pipe', desc:'Warns you about leaks under sinks or near the geyser.', options:[['SNZB-05P','Sensor',269]]},
  {id:'leakc', cat:'sensors', ic:'drop', name:'Water leak detection cable', conn:'wired', kw:'geyser flood accessory', desc:'Add-on for the Sonoff water leak sensor, to cover a longer area.', options:[['WLDC200','',209]]},
  {id:'siren', cat:'sensors', ic:'siren', name:'Sonoff indoor siren', conn:'zigbee', kw:'alarm loud light', desc:'Sound and light alarm with battery backup for power cuts.', options:[['SNZB-09P','',559]]},
  // ---- climate
  {id:'rm4', cat:'climate', ic:'ir', name:'Broadlink smart aircon and TV remote', conn:'wifi', kw:'aircon ac air conditioner infrared ir heat', desc:'Controls remote-controlled aircons, TVs and more from your phone. Not for gates.', options:[['RM4MINI','RM4 Mini, infrared',420],['RM4PRO','RM4 Pro, infrared and RF',799]]},
  {id:'hts', cat:'climate', ic:'temp', name:'Broadlink temperature and humidity cable', conn:'wired', kw:'rm4 aircon', desc:'Adds room temperature and humidity to a Broadlink RM4.', options:[['HTS-Cable','',169]]},
  {id:'th', cat:'climate', ic:'temp', name:'Sonoff temperature and humidity sensor', conn:'zigbee', kw:'fridge nursery', desc:'Small battery sensor for any room or cupboard.', options:[['SNZB-02B','Lite',239],['SNZB-02P','Standard',279],['SNZB-02D','With screen',289]]},
  {id:'thw', cat:'climate', ic:'temp', name:'Sonoff splash-proof climate sensor', conn:'zigbee', kw:'freezer geyser pipe bathroom outdoor probe', desc:'For damp places, or with a probe for a pipe or freezer.', options:[['SNZB-02WD','Temperature and humidity, with screen',429],['SNZB-02LD','Temperature probe',429]]},
  {id:'agth', cat:'climate', ic:'temp', name:'Sonoff AirGuard climate display', conn:'zigbee', kw:'temperature humidity', desc:'Large 3.6-inch display with 24-hour highs and lows.', options:[['SNZB-02DR2','',399]]},
  {id:'air', cat:'climate', ic:'air', name:'Sonoff AirGuard air monitor', conn:'wifi', kw:'dust smoke co2 quality office', desc:'Shows when a room needs fresh air. Also measures temperature and humidity.', options:[['SAWF-07P','Dust and smoke (PM2.5, PM10)',948],['SAWF-08P','Carbon dioxide (CO2)',1049]]},
  {id:'thsw', cat:'climate', ic:'temp', name:'Sonoff TH temperature switch', conn:'wifi', fit:1, kw:'geyser heater fan greenhouse humidity', desc:'Switches a heater, fan or geyser at the temperature you set. Sensor sold separately.', options:[['THR316','Origin 16 A',359],['THR320','Origin 20 A',419],['THR316D','Elite 16 A, with screen',389],['THR320D','Elite 20 A, with screen',455]]},
  {id:'thsen', cat:'climate', ic:'temp', name:'Sensor for Sonoff TH switches', conn:'wired', kw:'probe ths01 wts01', desc:'Plug-in sensor for the TH temperature switch.', options:[['THS01','Temperature and humidity',149],['WTS01','Waterproof temperature probe',149]]},
  {id:'rl560', cat:'climate', ic:'temp', name:'5 m sensor extension cable', conn:'wired', kw:'th rj9', desc:'Lengthens the cable of a TH switch sensor.', options:[['RL560','',139]]},
  {id:'meat', cat:'climate', ic:'temp', name:'Sonoff meat thermometer', conn:'bluetooth', kw:'braai kitchen cooking', desc:'Alerts your phone when the meat is done. Needs two AAA batteries.', options:[['BMT01','',449]]},
  // ---- gates
  {id:'minid', cat:'gates', ic:'gate', name:'Sonoff gate controller MINI-D', conn:'wifi', fit:1, kw:'garage motor matter open', desc:'Opens your existing gate or garage motor from your phone.', options:[['MINI-D','',259]]},
  {id:'minizd', cat:'gates', ic:'gate', name:'Sonoff MINI-D (Zigbee)', conn:'zigbee', fit:1, kw:'garage motor open dry contact', desc:'The Zigbee version for gates, garage doors and low-voltage gear.', options:[['MINI-ZBD','',329]]},
  {id:'ewgate', cat:'gates', ic:'gate', name:'eWeLink gate controller', conn:'wifi', fit:1, kw:'garage motor open', desc:'Basic Wi-Fi gate switch for the eWeLink app.', options:[['GATE-WIFI','',220]]},
  // ---- curtains
  {id:'rail', cat:'curtains', ic:'curtain', name:'Motorised curtain rail set', conn:'', kw:'blinds electric track', desc:'Quiet motor, rail and remote, for the ceiling or wall. Opens and closes by app or voice.', options:[['CURTAIN5M','5 m',4599],['CURTAIN7M','7 m',6799]]},
  // ---- garden
  {id:'valve', cat:'garden', ic:'drop', name:'Sonoff Hydro One Lite water valve', conn:'zigbee', kw:'irrigation tap hose sprinkler', desc:'Waters the garden on a schedule and adjusts to the weather.', options:[['SWV-ZNE','',720]]},
  {id:'soil', cat:'garden', ic:'leaf', name:'Sonoff soil moisture sensor', conn:'wired', kw:'irrigation plants th', desc:'Measures how dry the soil is. Plugs into a Sonoff TH Elite switch.', options:[['MS01-RJ9','',289]]},
  // ---- hubs
  {id:'brpro', cat:'hubs', ic:'hub', name:'Sonoff Zigbee Bridge Pro', conn:'zigbee', all:1, hub:1, kw:'gateway', desc:'The hub for Zigbee devices. Runs up to 128 of them.', options:[['ZB-BRIDGE-P','',567]]},
  {id:'brmax', cat:'hubs', ic:'hub', name:'Sonoff Zigbee Bridge Max', conn:'zigbee', all:1, hub:1, kw:'gateway matter apple alexa google', desc:'Hub that also brings your Zigbee devices into Apple Home, Alexa and Google Home.', options:[['Bridge-M','',1449]]},
  {id:'nspro', cat:'hubs', ic:'panel', name:'Sonoff NSPanel Pro control panel', conn:'zigbee', fit:1, hub:1, kw:'screen touch tablet gateway wall', desc:'Wall touchscreen for the whole home, with a built-in Zigbee hub.', options:[['NSP-PRO-120-W','White',2499],['NSP-PRO-120-B','Grey',2499]]},
  {id:'nsp', cat:'hubs', ic:'panel', name:'Sonoff NSPanel display switch', conn:'wifi', fit:1, kw:'screen wall light thermostat', desc:'Light switch with a small screen for scenes and temperature.', options:[['NSPANEL-W','White',1069],['NSPANEL-B','Black',1069]]},
  {id:'nstand', cat:'hubs', ic:'panel', name:'Desk stand for NSPanel', conn:'', kw:'enclosure', desc:'Turns an NSPanel or NSPanel Pro into a desktop controller.', options:[['NSP-STAND-W','White',199],['NSP-STAND-B','Grey',199]]},
  {id:'rfb', cat:'hubs', ic:'hub', name:'Sonoff RF Bridge', conn:'rf', all:1, kw:'433 remote gateway', desc:'Lets you use 433 MHz remotes and sensors from your phone.', options:[['RFBRIDGE-R2','',299]]},
  {id:'dongle', cat:'hubs', ic:'usb', name:'Sonoff Zigbee USB dongle', conn:'zigbee', all:1, kw:'home assistant coordinator', desc:'For Home Assistant users. Needs a computer or server.', options:[['ZBdongle-P','Dongle P',389],['ZB-DONGLE-E','Dongle Plus E',539]]},
  {id:'donglem', cat:'hubs', ic:'usb', name:'Sonoff Dongle Max', conn:'zigbee', all:1, kw:'home assistant thread poe gateway', desc:'Advanced Zigbee and Thread gateway for Home Assistant.', options:[['Dongle-M','',989]]},
  {id:'plan', cat:'hubs', ic:'hub', name:'eWeLink app plan', conn:'', all:1, kw:'subscription software', desc:'Adds extra features and higher limits to the eWeLink app.', options:[['EWELINK-VIP','Advanced, yearly',179],['PRIMEP','Prime',398]]},
  // ---- remotes
  {id:'r5', cat:'remotes', ic:'remote', name:'Sonoff R5 scene remote', conn:'', kw:'button controller ewelink-remote', desc:'Six buttons with up to 18 actions. Works through certain Sonoff switches; we check that for you.', options:[['R5-W','White',229],['R5-B','Black',229]]},
  {id:'btn', cat:'remotes', ic:'remote', name:'Sonoff smart button', conn:'zigbee', kw:'wireless switch', desc:'One wireless button for a light or a scene.', options:[['SNZB-01P','',279]]},
  {id:'btn4', cat:'remotes', ic:'remote', name:'Sonoff 4-button scene remote', conn:'zigbee', kw:'controller wireless', desc:'Wireless remote with a magnetic base and up to 16 actions.', options:[['SNZB-01M','',489]]},
  {id:'rm433', cat:'remotes', ic:'remote', name:'Sonoff 8-button RF remote', conn:'rf', kw:'433', desc:'Handheld remote for Sonoff devices with RF.', options:[['RM433-R2','',199]]},
  {id:'nfc', cat:'remotes', ic:'remote', name:'Sonoff NFC tag', conn:'', kw:'tap phone sticker', desc:'Tap it with your phone to run a scene.', options:[['NFC-TAG','',99]]},
  // ---- accessories
  {id:'face', cat:'accessories', ic:'switch', name:'Decorative faceplate for TX Ultimate T5', conn:'', kw:'cover kids cartoon star', desc:'Swap the cover of your T5 touch switch. Match the number of gangs.',
    options:[['T5-ST-FP-1CH','Star, 1 gang',139],['T5-ST-FP-2CH','Star, 2 gang',139],['T5-ST-FP-3CH','Star, 3 gang',139],['T5-ST-FP-4CH','Star, 4 gang',139],['T5-CT-FP-1CH','Cartoon, 1 gang',139],['T5-CT-FP-2CH','Cartoon, 2 gang',139],['T5-CT-FP-3CH','Cartoon, 3 gang',139],['T5-CT-FP-4CH','Cartoon, 4 gang',139]]},
  {id:'wbox', cat:'accessories', ic:'box', name:'Weatherproof box', conn:'', kw:'waterproof ip66 enclosure outdoor', desc:'Protects a Sonoff switch from dust and water.', options:[['IP66-WATERPROOF-CASE','IP66 box',159],['WATERPROOF-BOX-R2','Box R2',189]]},
  {id:'din', cat:'accessories', ic:'box', name:'DIN rail tray', conn:'', kw:'db board mount', desc:'Mounts a Sonoff switch in the DB board.', options:[['DR','',98]]},
  {id:'mount', cat:'accessories', ic:'box', name:'Ceiling mount for presence sensor', conn:'', kw:'recessed flush', desc:'Recesses a presence sensor into the ceiling.', options:[['CMSH06','',289]]},
  {id:'wire', cat:'accessories', ic:'box', name:'Quick wire connectors', conn:'', kw:'D1-2 joiner lever', desc:'Lever connectors for quick, secure joints.', options:[['WIREC','',680]]},
  {id:'usba', cat:'accessories', ic:'usb', name:'Sonoff USB power adapter, 2 A', conn:'', kw:'5v charger', desc:'Powers USB devices such as the slim camera.', options:[['PS10UA050K2000EU','',149]]},
  {id:'usbx', cat:'accessories', ic:'usb', name:'USB extension cable, 1.5 m', conn:'', kw:'dongle', desc:'Moves a USB dongle away from the computer for a better signal.', options:[['USB-EXTENSION','',99]]},
  {id:'rmb', cat:'accessories', ic:'remote', name:'Magnetic base for RM433 remote', conn:'', kw:'holder', desc:'Wall holder for the 8-button RF remote.', options:[['RM433R2-BASE','',99]]},
  {id:'batt', cat:'accessories', ic:'box', name:'Duracell MN27 battery, 12 V', conn:'', kw:'remote', desc:'Spare battery for RF remotes that use an MN27.', options:[['DURACELL-MN27','',39]]},
];
// drawings for the cards, 24 x 24
const PRODUCT_ICONS = {
  switch:'M5 3h14v18H5zM9 8h6v8H9zM9 12h6', dim:'M5 3h14v18H5zM12 16a4 4 0 100-8 4 4 0 000 8zM12 8v3', chip:'M5 6h14v12H5zM8 6V3M12 6V3M16 6V3M8 21v-3M16 21v-3M9 11h6', plug:'M9 2v6M15 2v6M6 8h12v4a6 6 0 01-12 0zM12 18v4',
  bulb:'M9 18h6M10 21h4M8 14a6 6 0 118 0c-.7.7-1 1.500-1 2.500H9c0-1-.3-1.800-1-2.500z', fan:'M12 10a2 2 0 100 4 2 2 0 000-4zM12 10c-3-5 2-8 3-5s-1 4-3 5zM14 12c5-3 8 2 5 3s-4-1-5-3zM12 14c3 5-2 8-3 5s1-4 3-5zM10 12c-5 3-8-2-5-3s4 1 5 3z', bolt:'M13 2L4 14h7l-1 8 10-12h-7z', meter:'M4 18a9 9 0 1116 0zM12 15l4-5',
  camera:'M4 7h11a3 3 0 013 3v2a3 3 0 01-3 3H4zM18 10l3-2v6l-3-2M8 15v5M5 20h6', door:'M6 21V3h10v18M3 21h18M13 12h.01M19 8v6', motion:'M12 5a2 2 0 100-4 2 2 0 000 4zM12 7v7l-3 7M12 14l3 7M8 10l4-2 4 3M3 7v6M21 7v6', drop:'M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z', siren:'M7 18v-5a5 5 0 0110 0v5M5 21h14v-3H5zM12 3v2M4 7l2 1M20 7l-2 1',
  temp:'M14 14V5a2 2 0 10-4 0v9a4 4 0 104 0zM12 9v8', air:'M3 9h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 17h7', gate:'M3 21V6M21 21V6M3 9h18M3 18h18M8 9v9M12 9v9M16 9v9', curtain:'M3 4h18M5 4v16c3-2 5-7 5-16M19 4v16c-3-2-5-7-5-16', leaf:'M5 19c0-9 5-14 15-14 0 10-5 15-14 14M5 21c1-5 4-8 9-10',
  hub:'M4 13h16v6H4zM8 16h.01M12 16h.01M8 9a6 6 0 018 0M5 6a10 10 0 0114 0', panel:'M4 4h16v16H4zM7 7h10v7H7zM8 17h2M14 17h2', usb:'M9 9h6v12H9zM10 9V3h4v6', remote:'M8 2h8v20H8zM12 6h.01M12 10h.01M12 14h.01', ir:'M5 12a7 7 0 0114 0v6H5zM9 15h6M3 8l2 1M21 8l-2 1M12 2v2', box:'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10'
};
