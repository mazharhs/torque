/* Third shelf: best sellers of every checked market, cars seen all over, and the makers above */
const VY=PARSEV(`
ford|F-Series Super Duty|pickup|pickup|1998|6350,2032,2060|3000|430|8|160|d|50|6.7 diesel V8|The working half of the F-Series, the best-selling vehicle of America and Canada.
fiat|Doblò|van|van|2000|4403,1848,1849|1450|100|13|175|d|22|1.5 diesel|Algeria's best-selling vehicle in 2025, made at home in Oran.
suzuki|S-Presso|car|kei|2019|3565,1520,1567|750|67|-|148|i|5.5|1.0 three|A tall little hatch from India that leads the charts in Angola.
byd|Destroyer 05|car|sedan|2022|4780,1837,1495|1515|180|7.3|185|p|16|1.5 plug-in|Also called Chazor. It led Azerbaijan's market in the year when Chinese makes took over there.
toyota|Land Cruiser 300|suv|suv|2021|4985,1980,1945|2500|409|6.7|210|i|95|3.5 twin-turbo V6|The king of Qatar, Bahrain and Kuwait.
toyota|Land Cruiser 250 Prado|suv|box|1984|4925,1980,1870|2300|281|8|170|i|58|2.4 turbo|Prado to most of the world: UN car, minister's car, family car.
bmw|X1|suv|suv|2009|4500,1845,1642|1550|170|8.6|215|i|42|1.5 mild hybrid|The best seller of Belgium, Luxembourg and Liechtenstein.
kia|Stonic|suv|hatch|2017|4140,1760,1520|1185|100|11.6|179|i|23|1.0 turbo|Cyprus chose it above all others.
skoda|Elroq|ev|suv|2025|4488,1884,1625|2000|286|6.6|180|e|40|Rear motor, 77 kWh|New in 2025 and at once number one in Denmark and the Netherlands.
kia|Soluto|car|sedan|2019|4300,1700,1460|1040|94|12|170|i|15|1.4 petrol|Ecuador's favourite, after thirty years of Chevrolets.
nissan|Sunny / Versa|car|sedan|1966|4495,1740,1460|1100|118|10.5|180|i|17|1.6 petrol|Sunny in Egypt, Versa in Mexico, Almera in Thailand. Number one in two of the three.
toyota|Yaris Cross|suv|suv|2020|4180,1765,1595|1250|116|11.2|170|h|27|1.5 hybrid|Leads in Finland, Greece, Latvia and Lithuania.
honda|HR-V|suv|suv|1998|4385,1790,1590|1380|131|10.7|170|h|28|1.5 hybrid|Called Vezel in Japan and seen on most roads of Guyana.
nissan|Navara NP300|pickup|pickup|1997|5260,1850,1820|1950|190|10.8|184|d|32|2.3 diesel|Frontier in Iraq and the Americas, NP300 in Haiti and Mexico.
suzuki|S-Cross|suv|suv|2013|4305,1785,1580|1305|129|9.5|195|h|27|1.4 mild hybrid|Made in Esztergom and loved at home: Hungary's best seller.
iran|Peugeot 207i|car|hatch|2010|3872,1655,1446|1080|105|12|185|i|11|1.6 petrol|A French face on an older French car, still built after the French left.
kia|K3|car|sedan|2023|4545,1765,1475|1120|123|10.5|185|i|16|1.6 petrol|Successor to the Rio. Number one in Colombia and Iraq.
kia|Sorento|suv|suv|2002|4815,1900,1700|1800|235|8|200|h|37|1.6 turbo hybrid|South Korea's best-selling car, two years in a row.
skoda|Kamiq|suv|hatch|2019|4241,1793,1531|1230|116|9.9|194|i|25|1.0 turbo|First in North Macedonia in 2025.
toyota|Aygo X|car|kei|2022|3700,1740,1510|940|72|14.9|158|i|18|1.0 three|Malta's roads are narrow and short. It fits.
dacia|Logan|car|sedan|2004|4396,1848,1501|1090|91|11.7|181|i|14|1.0 turbo|The 5,000 euro car. Romania and Morocco buy it more than any other.
suzuki|Ciaz|car|sedan|2014|4490,1730,1485|1045|105|10.5|180|i|11|1.5 petrol|Best seller in Myanmar, one of the few new cars sold there.
byd|Atto 2|ev|suv|2025|4310,1830,1675|1570|177|7.9|160|e|22|Front motor, 45 kWh|Yuan Up at home, and Nepal's best-selling car.
suzuki|Vitara|suv|suv|1988|4185,1775,1595|1190|129|9.5|190|h|25|1.4 mild hybrid|San Marino's favourite. The first one invented the small leisure off-roader.
skoda|Fabia|car|hatch|1999|4108,1780,1459|1080|95|10.6|195|i|20|1.0 turbo|Slovakia's favourite small car.
hyundai|H-100 Porter|truck|t_pick|1977|5175,1740,1970|1750|131|-|150|d|20|2.5 diesel|The truck of small shops from Seoul to Damascus. Syria's best seller of 2025.
voyah|Aeolus L7|suv|suv|2024|4650,1900,1660|1700|204|8|180|p|18|1.5 plug-in|Best-selling new car in Tajikistan.
mg|ZS|suv|suv|2017|4430,1818,1635|1300|110|11|175|i|18|1.5 petrol|First in Trinidad and Tobago, and common from Chile to Thailand.
kia|Picanto|car|kei|2004|3605,1595,1485|930|67|14.6|160|i|13|1.0 three|Tunisia's best seller.
jac|JS2|suv|hatch|2017|4135,1765,1568|1130|113|12|170|i|14|1.5 petrol|Venezuela's most sold car, put together at home.
toyota|Vitz / Yaris|car|hatch|1999|3940,1695,1500|1000|91|11.5|175|i|17|1.3 petrol|Vitz in Japan, and then used in Kenya, Fiji and Jamaica for another twenty years.
toyota|Probox|van|van|2002|4245,1690,1525|1090|109|12|170|i|14|1.5 petrol|A Japanese office car that became East Africa's market taxi, loaded to the roof.
toyota|Noah|van|van|2001|4695,1730,1895|1640|140|11|175|h|25|1.8 hybrid|Dhaka and Dar es Salaam run on them.
toyota|Harrier|suv|suv|1997|4740,1855,1660|1650|222|8|180|h|35|2.5 hybrid|The most wanted used car in Tanzania.
toyota|Coaster|bus|bus|1969|6990,2080,2635|3700|150|-|110|d|70|4.0 diesel|Tour bus, school bus and dala-dala.
toyota|Vios|car|sedan|2002|4425,1740,1480|1100|107|11|180|i|17|1.5 petrol|Police car, taxi and first car in Southeast Asia.
toyota|Innova|van|van|2004|4755,1845,1790|1650|186|9.5|170|h|28|2.0 hybrid|Kijang in Indonesia, an airport taxi in Vietnam and India.
honda|Fit / Jazz|car|hatch|2001|3995,1695,1515|1100|109|9.5|175|h|20|1.5 hybrid|A magic folding seat. Zambia and Mongolia import them used by the thousand.
hyundai|Sonata|car|sedan|1985|4910,1860,1445|1500|160|9.5|210|i|28|2.0 petrol|Taxi of Seoul, and later of Ulaanbaatar and Baghdad.
hyundai|Accent|car|sedan|1994|4535,1765,1485|1130|115|11|185|i|14|1.5 petrol|Saudi Arabia's and Vietnam's everyday car.
hyundai|Elantra|car|sedan|1990|4710,1825,1420|1300|147|9.9|205|i|22|2.0 petrol|Avante at home, Elantra on every other road.
mercedes|W123|icon|boxy70|1976|4725,1786,1438|1390|72|19|143|d|10|2.4 diesel|Taxi for a million kilometres in Rabat, Beirut, Tirana and Nouakchott.
mercedes|190 E|icon|boxy70|1982|4420,1678,1390|1180|118|10.5|195|i|14|2.0 four|The family Mercedes of West Africa, bought used and never retired.
vw|Golf II|icon|hatch|1983|3985,1665,1415|900|75|13|167|i|6|1.6 four|The people's car of the Balkans long after Germany had moved on.
opel|Astra|car|hatch|1991|4374,1860,1441|1300|110|10.5|200|i|26|1.2 turbo|First car of Georgia, Armenia and Moldova after the Lada.
peugeot|206|car|hatch|1998|3835,1652,1428|1000|75|13|170|i|10|1.4 four|Built in Iran for twenty years after France stopped.
renault|Symbol|car|sedan|1999|4260,1640,1440|1000|75|13|170|i|10|1.4 four|Algeria's first new car for a whole generation.
chevrolet|Aveo|car|sedan|2002|4500,1730,1475|1100|108|11|180|i|15|1.5 petrol|Small, simple and everywhere in Latin America.
chevrolet|Onix|car|hatch|2012|4163,1731,1476|1080|116|10.1|187|i|16|1.0 turbo|Brazil's best seller for years, and a taxi across the continent.
mitsubishi|L200 Triton|pickup|pickup|1978|5360,1930,1815|2050|204|10|180|d|34|2.4 diesel|The Hilux's oldest rival, strong in Chile, Guatemala and the islands.
iveco|Massif|suv|box|2007|4720,1750,2050|2100|146|15|156|d|30|3.0 diesel|An Italian, built in Spain, of British descent.
saipa|Atlas|car|hatch|2022|3998,1695,1500|1020|87|13|165|i|9|1.5 petrol|Iran's newest cheap car, a taller Quick.
geely|Emgrand|car|sedan|2009|4638,1820,1460|1230|122|11|175|i|13|1.5 petrol|The first Chinese car of many Cubans, Belarusians and Saudis.
geely|CK|car|sedan|2005|4152,1680,1440|1040|94|13|165|i|7|1.3 petrol|The rental car and police car of Havana.
honda|Wave / Dream|moto|b_moped|1995|1920,0,1080|99|9|-|95|i|1|0.11 single|The motorbike of Vietnam, Cambodia and Laos. Dream meant motorbike there.
yamaha|Crux and YB 100|moto|b_commuter|1998|1950,0,1050|105|8|-|90|i|1|0.1 single|The zémidjan of Cotonou and Lomé, always with a yellow or green shirt on top.
bajaj|Boxer|moto|b_commuter|1997|2000,0,1065|115|9|-|90|i|1|0.1 to 0.15 single|Africa's boda boda. From Kampala to Freetown it is the taxi.
tvs|HLX|moto|b_commuter|2013|2030,0,1070|119|10|-|95|i|1|0.125 to 0.15 single|India's other gift to African moto taxis.
nissan|Patrol Safari Y61|suv|box|1997|5145,1940,1880|2500|281|10|190|i|45|4.8 straight six|Still tuned to a thousand horsepower in Gulf garages.
nissan|Tiida|car|hatch|2004|4295,1695,1535|1150|109|11|180|i|13|1.6 petrol|Kyrgyz, Zambian and Caribbean streets are full of right-hand-drive ones.
lada|2107|icon|boxy70|1982|4145,1620,1446|1030|77|16|150|i|4|1.5 four|The Lada of the Caucasus, with chrome and pride.
gaz|GAZ-66|truck|t_rigid|1964|5655,2342,2440|3470|115|-|90|i|8|4.3 V8|It still climbs to yurts in Mongolia and villages in the Pamirs.
uaz|469 Hunter|suv|box|1972|4025,1785,2015|1650|128|20|130|i|12|2.7 four|Mongolia's saddle horse with an engine.
suzuki|Every and Carry|van|kei|1961|3395,1475,1895|900|49|-|120|i|11|0.66 three|Microbus in Colombo, songthaew in the hills, mail van in Japan.
suzuki|Grand Vitara|suv|suv|1998|4345,1795,1645|1200|103|11.5|175|h|13|1.5 mild hybrid|Barbados and Iceland loved the old one, India makes the new one.
mazda|Demio|car|hatch|1996|4060,1695,1525|1050|92|11|175|i|16|1.3 petrol|The Mazda 2, sold new in Hiroshima and used in Nairobi, Kingston and Lusaka.
mazda|BT-50|pickup|pickup|2006|5280,1870,1790|2000|190|10|180|d|33|3.0 diesel|The islands of the Pacific and the farms of Queensland.
isuzu|NPR|truck|t_rigid|1984|6000,2100,2300|2700|150|-|120|d|45|4.0 to 5.2 diesel|From Honduran bananas to Jordanian water.
kia|K2700 Bongo|truck|t_pick|1980|4825,1740,1995|1600|80|-|130|d|16|2.7 diesel|In South Africa, Bolivia and Iraq it carries whatever there is.
hyundai|Santa Fe|suv|suv|2000|4830,1900,1720|1900|235|8.5|200|h|37|1.6 turbo hybrid|Large, square now, and common on Mongolian and Bolivian roads.
lexus|LX 470|suv|box|1995|4890,1940,1850|2450|275|9|175|i|60|4.7 V8|The status car of Phnom Penh, Bishkek and Tbilisi, often from America with a past.
ford|Everest|suv|suv|2003|4940,1923,1842|2350|210|10|180|d|45|2.0 diesel|A Ranger with seven seats, big in Cambodia, Laos and Australia.
ford|Territory (China)|suv|suv|2018|4630,1935,1706|1500|150|10.5|180|i|24|1.5 turbo|Not the Australian one. It sells across the Gulf, Mexico and Argentina.
peugeot|301|car|sedan|2012|4442,1748,1466|1055|92|12|180|d|15|1.6 diesel|Made in Spain for Algeria, Turkey and Ukraine.
renault|21 Nevada|icon|boxy70|1986|4644,1714,1430|1100|90|12|175|d|9|2.1 diesel|Seven or eight seats: Conakry's bush taxi.
toyota|Starlet|car|hatch|1973|3995,1745,1500|1000|105|10.8|180|i|14|1.5 petrol|Today a Suzuki Baleno with a Toyota badge, sold in nearly all of Africa.
toyota|Corolla Cross|suv|suv|2020|4460,1825,1620|1385|122|11|170|h|26|1.8 hybrid|Taiwan's number one and South Africa's family car.
toyota|Corolla E100|icon|aero90|1991|4275,1685,1380|1000|105|11|175|i|9|1.5 petrol|Afghanistan is said to have more of them than any other car. Fans put its years on the window.
gwm|Wingle|pickup|pickup|2006|5345,1800,1735|1700|143|14|160|d|15|2.0 diesel|One of the first Chinese pickups that farmers trusted.
haval|M6|suv|suv|2017|4664,1830,1729|1450|150|11|180|i|14|1.5 turbo|A plain, cheap H6 for export.
chery|Tiggo 7|suv|suv|2016|4500,1842,1746|1500|147|9.8|185|i|21|1.5 turbo|Egypt, Russia, Chile and South Africa buy it.
byd|Song Plus|suv|suv|2020|4775,1890,1670|1790|235|8.3|180|p|24|1.5 plug-in|Seal U abroad. It climbed the charts in Moldova, Uzbekistan and Turkey.
byd|Yuan Pro|ev|hatch|2021|4310,1830,1675|1550|177|7.9|160|e|18|Front motor, 45 kWh|Second only to the Fiat Strada in Uruguay.
jetour|X50|suv|hatch|2024|4425,1845,1680|1450|156|10|185|i|17|1.5 turbo|Small, new and already in Moldova's top ten.
hino|500|truck|t_tipper|2001|8000,2490,2800|6500|260|-|100|d|70|7.7 diesel|Fire engine in Fiji, gravel truck in Papua New Guinea.
mercedes|Actros in the sand 1928|truck|t_hauler|1995|7200,2500,3400|8000|280|-|90|d|90|Large diesel|The round-nosed L series kept going in Sudan, Afghanistan and Yemen for half a century.
raf|RAF-977 Latvija|icon|van|1959|4900,1815,2110|1720|75|-|115|i|3|2.4 four|The Soviet Union's first real minibus, round as a loaf.
raf|RAF-2203|van|van|1976|4980,1940,1970|1670|95|-|120|i|5|2.4 four|If a Soviet film needs an ambulance, this is it.
eraz|ErAZ-762|van|van|1966|4900,1810,2110|1450|75|-|95|i|3|2.4 four|Bread, post and shoes, for thirty years, all from Yerevan.
eraz|ErAZ-3730|van|van|1995|5050,1950,2200|1650|95|-|110|i|6|2.4 four|The successor that waited until there was no market left.
colchis|KAZ-608 Kolkhida|truck|t_tractor|1967|5140,2360,2500|4000|150|-|80|i|10|6.0 V8|Weak brakes, weak engine and strong stories.
colchis|KAZ-4540|truck|t_tipper|1984|7600,2500,2900|6600|160|-|80|d|15|6.4 diesel|A farm tipper that could empty sideways.
khazar|SD|car|sedan|2018|4502,1720,1460|1220|113|12.5|185|i|10|1.7 four|A Samand with a Caspian badge.
khazar|LD|car|sedan|2018|4558,1720,1460|1270|113|13|185|i|13|1.7 four|The larger one, from Iran Khodro's Dena.
quantum|E2|ev|kei|2019|2300,1300,1550|450|5|-|55|e|5|Lead or lithium battery|You charge it at the wall in La Paz, at 3,600 metres.
quantum|E4|ev|kei|2020|2900,1500,1560|600|8|-|55|e|7|Rear motor|Four seats, up steep streets without a gasp for air.
karenjy|Faoka|suv|box|1985|3900,1650,1800|1200|60|-|110|d|-|Renault diesel|Flat panels, because presses cost too much.
karenjy|Mazana II|suv|box|2010|4100,1700,1800|1300|90|-|130|d|15|Peugeot diesel|Built for tracks of red earth.
itaoua|Sahel|ev|suv|2025|4300,1800,1620|1650|150|-|150|e|-|Electric|Named after the dry belt it drives in. Figures are rough.
itaoua|Native|ev|hatch|2025|3900,1700,1550|1200|95|-|120|e|-|Electric|The small one. Figures are rough.
sarao|Jeepney|icon|box|1953|6500,1900,2200|2500|80|-|80|d|15|Second-hand Japanese diesel|Eighteen people, a horse on the bonnet, a saint on the dashboard and a hand through the window with the fare.
sarao|Modern jeepney|bus|bus|2018|6500,2100,2800|3500|130|-|90|d|45|Euro 4 diesel|Doors, a standing aisle and a loan that drivers fear.
pyeonghwa|Hwiparam|car|sedan|2002|4155,1614,1425|1000|80|13|165|i|10|1.2 to 1.6 Fiat four|Whistle, by name. It was a Fiat Siena.
pyeonghwa|Ppeokkugi|suv|suv|2004|4500,1800,1750|1600|110|-|150|i|15|Chinese and Korean origin|Cuckoo, by name.
micro|Privilege|van|van|2003|3900,1600,1700|1100|70|-|130|i|10|Four-cylinder petrol|The first car designed in Sri Lanka.
micro|Panda|car|hatch|2009|3598,1630,1465|905|85|13|160|i|8|1.3 petrol|A Geely with a smile, for islanders on a budget.
yatri|Project Zero|moto|b_naked|2021|2000,0,1100|170|40|-|140|e|14|8 kWh|Wooden touches and a round screen, from Kathmandu.
yatri|Project One|moto|b_naked|2021|1950,0,1080|110|19|-|100|e|4|3.6 kWh|The one more people can pay for.
venturi|400 GT|fast|coupe|1994|4100,1990,1170|1150|408|4.7|290|r|170|3.0 twin-turbo V6|France's fastest car of its day, from before Monaco.
venturi|Fétish|fast|spider|2004|3890,1880,1200|1100|300|4|200|e|400|Rear motor, 54 kWh|An electric sports car on sale before Tesla had one.
arctictrucks|Hilux AT44 6x6|pickup|pickup|2009|6100,2300,2300|3400|180|-|110|d|180|3.0 diesel|Tyres 1.1 metres tall at the pressure of a football. It drives to the South Pole. Torque draws it with four of its six wheels.
arctictrucks|Hilux AT38|pickup|pickup|1996|5400,2150,2100|2400|150|-|130|d|75|2.4 diesel|Across a glacier on a Sunday.
auvetech|Iseauto|ev|pod|2018|3500,1300,2400|1100|60|-|25|e|100|Electric, driverless|Built in a year for a university's hundredth birthday.
auvetech|MiCa|ev|pod|2022|4200,1800,2450|1900|60|-|25|e|200|Electric, driverless|Six seats and seven lidars.
tomos|APN 6|moto|b_moped|1974|1800,0,1000|60|2|-|40|i|0.5|50 cc two-stroke|Automatik, said the badge. Smoke, said the neighbours.
tomos|Colibri T12|moto|b_moped|1959|1750,0,950|55|2.5|-|60|i|0.3|50 cc two-stroke|A hummingbird that taught Yugoslavia to ride.
united|Bravo|car|kei|2018|3300,1450,1450|660|40|-|120|i|5|0.8 three|The first rival of the Mehran in thirty years.
united|US 70|moto|b_commuter|1999|1885,0,1000|80|5|-|80|i|0.5|70 cc single|Pakistan's favourite size of motorcycle.
thairung|TR Transformer|suv|box|2012|5200,1950,1900|2100|163|13|160|d|40|Toyota diesel|A Hilux in combat dress, for eleven people.
thairung|TR Allroader|suv|suv|2007|4900,1800,1850|1900|146|14|160|d|30|Isuzu diesel|A pickup that became a family car.
autocars|Sussita|icon|hatch|1960|3700,1500,1550|760|40|-|110|i|2|1.0 to 1.3 Ford or Triumph four|Fibreglass on a simple frame. The camel story is unproven and beloved.
autocars|Sabra Sport|icon|spider|1961|4190,1520,1190|850|90|12|160|i|3|1.7 Ford four|Shown in New York in 1961 before the factory could build it.
nasr|128|icon|boxy70|1979|3850,1590,1420|820|55|-|140|i|3|1.1 to 1.3 four|A Fiat 128 made in Helwan until 2009.
nasr|Shahin|car|boxy70|1985|4200,1640,1400|950|75|15|155|i|5|1.4 four|A Turkish Tofaş, itself a Fiat, dressed as a falcon.
umm|Alter II|suv|box|1985|4180,1700,1990|1700|76|-|115|d|15|2.5 Peugeot diesel|Policemen, firemen and three crews in the Dakar.
umm|Cournil|suv|box|1978|3820,1600,1950|1550|62|-|100|d|8|2.1 Peugeot diesel|Designed by a French farmer and mechanic.
namco|Pony|icon|box|1974|3600,1560,1650|600|29|-|100|i|1|0.6 Citroën flat twin|About 30,000 carried olives, goats and grandmothers.
namco|Pony II|icon|box|1980|3700,1600,1650|650|33|-|105|i|2|0.65 Citroën flat twin|The later one, with a few more curves.
ika|Torino 380 W|icon|coupe|1966|4724,1798,1440|1380|176|10|200|i|4|3.8 straight six|Pininfarina touched it up, and Fangio took it to the Nürburgring as team chief.
ika|Estanciera|icon|box|1957|4480,1830,1830|1500|95|-|115|i|2|3.7 straight six|Argentina's station wagon, with a gaucho's patience.
venirauto|Turpial|car|hatch|2007|3935,1605,1455|870|63|14|150|i|8|1.3 four|A Saipa named after Venezuela's national bird.
venirauto|Centauro|car|sedan|2007|4502,1720,1460|1220|100|13|185|i|10|1.8 four|A Samand in the tropics.
delorean|DMC-12|icon|mid90|1981|4267,1988,1140|1233|130|8.8|177|R|25|2.8 V6 in the tail|Brushed steel, doors that rise, and a performance that needed a film to help it.
delorean|Alpha5|ev|coupe|2024|4995,2044,1370|2100|600|3|250|e|175|Electric, over 100 kWh|A concept of 2022. Planned, not delivered.
sincars|R1|fast|hyper|2013|4550,1990,1140|1250|450|3.5|300|r|180|6.2 V8|A Bulgarian on the track at Silverstone.
sincars|L City|van|kei|2021|3400,1500,1900|700|20|-|90|e|16|Up to 15 kWh|It delivers parcels where a van is too much.
think|City|ev|kei|2008|3143,1658,1596|1038|46|-|110|e|34|Front motor, 23 kWh|Plastic panels that never need paint.
think|PIV4|ev|kei|1999|2990,1600,1560|940|37|-|90|e|22|Nickel-cadmium battery|The one that Ford leased to Californians, and wanted back.
holland|DOCC|car|sedan|2006|4100,1680,1430|1000|80|14|160|i|11|Fiat-based four|Four letters for the four partners.
holland|Abay|car|sedan|2009|4500,1750,1480|1200|110|13|175|i|15|1.5 petrol|The Blue Nile, by its Ethiopian name.
snvi|K66|truck|t_rigid|1974|6500,2400,2700|4500|120|-|90|d|40|5.9 diesel|It has carried Algeria's soldiers and students.
snvi|100 V8 bus|bus|bus|1980|11500,2500,3100|10500|200|-|100|d|90|Deutz or Cummins diesel|Sahara stops: Laghouat, Ghardaïa, Tamanrasset.
`);
for(const v of VY){if(v.id==='sarao_jeepney'){v.col='#b0b6bf';}if(v.id==='arctictrucks_hilux_at44_6x6')v.wh=1.35;if(v.id==='arctictrucks_hilux_at38')v.wh=1.22;if(v.id==='delorean_dmc_12')v.col='#b9bdc2';if(v.id==='venturi_400_gt')v.cc='FR';}
{const q=VY.find(v=>v.name.startsWith('Actros in'));q.name='L-series long nose';q.id='mercedes_l_series';q.yr=1959;q.type='icon';q.shape='t_hauler';}
for(const v of VY)if(v.id.startsWith('think_piv4'))v.name='City (first)';
VEH.push(...VY);
