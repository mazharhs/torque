/* Second shelf of the garage, about 400 vehicles. brand|name|kind|body|first year|L,W,H mm|kg|hp|0-100|top|power|thousand US$|engine|note. Round figures from general knowledge */
const PARSEV=T=>T.trim().split('\n').filter(l=>!/\|x\|x\|x\|/.test(l)).map((l,i)=>{const[brand,name,type,shape,yr,dim,kg,hp,t,vm,pt,price,pw,story]=l.split('|'),n=v=>v==='-'?null:+v,[L,W,H]=dim.split(',').map(Number),b=BRD.find(q=>q.id===brand)||{cc:'GB'};let h=0;for(const c of brand+name)h=(h*33+c.charCodeAt(0))%9973;const PAL=['#a81c23','#1d4e9a','#d8dadf','#2f6b4a','#c98a12','#24282d','#6d7f8f','#7a1f4d','#0f7f86','#c24e1b','#40506e','#8c8f94','#b9a46a','#3b6fb0'];const old=yr<1975&&!['truck','bus','moto'].includes(type);const d=pt==='d';const o={id:(brand+'_'+name).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'_'),name,brand,type,shape,cc:b.cc,yr:+yr,L,W:W||800,H,kg:+kg,hp:+hp,nm:null,t:n(t),vm:+vm,est:{kg:1,hp:1,t:1,vm:1,price:1},pt:d?'i':pt,pw,use:null,price:n(price),sold:null,col:PAL[h%PAL.length],rim:type==='truck'||type==='bus'?1:shape==='vint'?-12:old?1:shape[0]==='b'&&shape[1]==='_'?(yr<1985||shape==='b_adv'?45:5):[5,10,6][h%3],story,evo:[[+yr,'First sold']],wiki:null,lite:1};if(d)o.dsl=1;if(old)o.solid=1;if(shape.startsWith('t_'))o.big=1;o.two=shape[0]==='b'&&shape[1]==='_';o.fwd=!o.two&&'ihp'.includes(o.pt)&&['hatch','kei','suv','van'].includes(shape);if(o.two)o.seat=shape==='b_cruiser'?710:shape==='b_adv'?850:785;return o;});
const VX=PARSEV(`
lexus|LS 400|car|sedan|1989|4995,1820,1425|1760|241|8.5|250|i|35|4.0 V8|Engineers stacked 15 champagne glasses on the bonnet and ran it at 233 km/h without spilling.
lexus|RX|suv|suv|1998|4890,1920,1695|1900|247|7.9|200|h|50|2.5 hybrid|It turned the family SUV into a luxury good.
lexus|LFA|fast|coupe|2010|4505,1895,1220|1480|552|3.7|325|i|375|4.8 V10|The V10 revs so fast that no needle could follow, so the dial is a screen. 500 were built.
daihatsu|Copen|car|roadster|2002|3395,1475,1280|850|64|10|140|i|15|0.66 turbo|A folding metal roof on a car shorter than a sofa and a table.
daihatsu|Hijet|truck|kei|1960|3395,1475,1765|780|46|-|120|i|8|0.66 petrol|Japan's farms run on tiny trucks like this one.
acura|NSX|fast|hyper|1990|4425,1810,1170|1370|274|5.4|270|r|60|3.0 V6|All-aluminium and easy to drive. Gordon Murray said it reset his idea of a supercar.
acura|MDX|suv|suv|2000|5039,2000,1705|2000|290|6.8|200|i|51|3.5 V6|Three rows for American suburbs.
infiniti|Q45|car|sedan|1989|5075,1825,1430|1780|278|7|240|i|38|4.5 V8|Sold first with adverts of rocks and trees.
infiniti|QX80|suv|box|2010|5364,2116,1945|2600|450|5.5|210|i|84|3.5 twin-turbo V6|A Nissan Patrol in evening dress.
subaru|Impreza WRX STI|fast|sedan|1994|4415,1740,1470|1500|300|5|255|i|37|2.5 turbo flat four|Blue paint, gold wheels, gravel.
subaru|Outback|suv|hatch|1994|4870,1875,1675|1650|182|9|190|i|30|2.5 flat four|An estate on tiptoe that made Subaru rich in America.
mitsubishi|Pajero|suv|box|1982|4900,1875,1870|2200|190|10.5|180|d|40|3.2 diesel|Won the Dakar twelve times. A new one is on its way.
mitsubishi|Lancer Evolution VI|fast|sedan|1999|4350,1770,1415|1360|276|4.7|240|i|35|2.0 turbo|Tommi Mäkinen's four titles in one saloon.
mitsubishi|Xpander|suv|suv|2017|4595,1750,1750|1280|104|12.5|170|i|18|1.5 petrol|The family car of the Philippines and Indonesia.
hino|300|truck|t_rigid|1999|6200,2100,2300|2800|150|-|120|d|45|4.0 diesel|Toyota's light truck.
hino|Profia|truck|t_tractor|1981|6000,2490,3790|7900|460|-|90|d|120|12.9 diesel|Heavy hauler, also as a hydrogen test truck with Toyota.
fuso|eCanter|truck|t_rigid|2017|6700,2135,2300|3500|150|-|89|e|100|Motor on the axle, 41 to 124 kWh|One of the first electric trucks built in series.
fuso|Rosa|bus|bus|1960|6990,2010,2630|3700|175|-|110|d|75|3.0 diesel|Village bus from Fiji to Cape Town.
udtrucks|Quon|truck|t_tractor|2004|6100,2490,3700|7800|460|-|90|d|115|10.8 diesel|The name is an old Japanese word for eternity.
udtrucks|Croner|truck|t_rigid|2017|8500,2400,2800|5500|250|-|100|d|60|7.7 diesel|Made for Asia, Africa and the Gulf.
mitsuoka|Viewt|car|bubble|1993|3885,1665,1500|990|80|12|160|i|25|1.0 petrol|A Nissan March that dreams of being an old Jaguar.
mitsuoka|Orochi|fast|coupe|2006|4560,2035,1180|1580|233|7|250|r|100|3.3 V6|Named after an eight-headed snake, and it looks it.
aspark|Owl|fast|hyper|2020|4791,1935,993|1900|1953|1.8|413|e|3100|Four motors, 64 kWh|Under a metre tall.
aspark|Owl SP600|fast|hyper|2024|4900,1950,990|1950|1953|1.8|438|e|3500|Four motors|438.7 km/h in Germany in 2024, then a record for an electric car.
toyota|2000GT|icon|coupe|1967|4175,1600,1160|1120|150|8.6|220|i|7|2.0 straight six by Yamaha|351 made. James Bond's had its roof cut off because Sean Connery did not fit.
toyota|Fortuner|suv|suv|2004|4795,1855,1835|2100|204|10|180|d|40|2.8 diesel|The car of ambition in India, Thailand and South Africa.
toyota|HiAce|van|van|1967|5265,1950,1990|2100|163|13|160|d|35|2.8 diesel|Africa's shared taxi, whatever name it goes by.
toyota|Avanza|car|van|2003|4395,1730,1700|1150|106|12|170|i|16|1.5 petrol|A million Indonesian families in one car.
toyota|bZ4X|suv|suv|2022|4690,1860,1650|1950|224|7.4|160|e|40|Front motor, 73 kWh|A slow start, then a real update in 2025.
honda|Accord|car|sedan|1976|4970,1860,1450|1500|204|7.3|200|h|29|2.0 hybrid|The first Japanese car built in America, in Ohio in 1982.
honda|S2000|fast|roadster|1999|4120,1750,1285|1260|240|6.2|240|i|32|2.0 petrol, 9,000 rpm|A birthday present from Honda to itself.
nissan|Patrol|suv|box|1951|5350,2030,1955|2700|425|6|210|i|75|3.5 twin-turbo V6|King of the dunes in the Gulf.
nissan|240Z|icon|coupe|1969|4140,1630,1285|1050|151|8|200|i|3.5|2.4 straight six|Jaguar looks for the price of an MG.
nissan|Magnite|suv|suv|2020|3994,1758,1572|1010|100|11.7|175|i|7|1.0 turbo|Made in Chennai for over sixty countries.
datsun|510|icon|boxy70|1967|4120,1560,1400|960|96|13|160|i|2|1.6 four|The poor man's BMW, said America, and meant it kindly.
datsun|Go|car|hatch|2014|3788,1636,1507|850|68|14|160|i|5|1.2 three|The revival that failed.
mazda|Cosmo Sport|icon|coupe|1967|4140,1595,1165|940|110|9|185|i|4|Two-rotor Wankel|The first car with two rotors, tested by 1,176 being built by hand.
mazda|RX-7|fast|coupe|1978|4285,1760,1230|1260|255|5.3|250|i|33|1.3 twin-turbo rotary|The best-looking home the rotary ever had.
mazda|CX-5|suv|suv|2012|4575,1845,1680|1550|187|8.6|200|i|30|2.5 petrol|Every fourth Mazda is one.
suzuki|e Vitara|suv|suv|2025|4275,1800,1635|1800|174|8.7|150|e|30|Front motor, 61 kWh|Suzuki's first global electric car, built in Gujarat.
suzuki|Alto|car|hatch|1979|3445,1490,1475|730|66|-|140|i|5|1.0 three|Three decades of first cars in India and Pakistan.
isuzu|D-Max|pickup|pickup|2002|5265,1870,1790|2000|190|10|180|d|33|3.0 diesel|Neck and neck with the Hilux in Thailand.
suzukimoto|Hayabusa|moto|b_sport|1999|2180,0,1165|264|190|3|299|i|19|1.3 four|Named after the falcon that eats blackbirds, because Honda sold one.
suzukimoto|Access 125|scoot|b_scooter|2007|1835,0,1155|106|8|-|90|i|1|0.125 single|India's sensible scooter.
yamaha|MT-07|moto|b_naked|2014|2085,0,1105|184|73|3.8|200|i|8|0.7 crossplane twin|Cheap, light and naughty.
kawasaki|Z1|moto|b_naked|1972|2200,0,1170|246|82|4.5|210|i|2|0.9 four|New York Steak was its code name.
honda|Gold Wing|moto|b_cruiser|1974|2475,0,1430|367|125|4|180|i|25|1.8 flat six|An armchair with a reverse gear, and an airbag since 2006.
honda|CB750|moto|b_naked|1969|2160,0,1155|218|67|5|200|i|1.5|0.74 four|The first superbike. Four cylinders, a disc brake and a button to start.
vw|ID.4|suv|suv|2020|4584,1852,1640|2100|286|6.7|180|e|45|Rear motor, 77 kWh|Volkswagen's first electric car for the whole world.
vw|Polo|car|hatch|1975|4074,1751,1451|1100|95|10.8|187|i|24|1.0 turbo|The little Golf.
vw|Passat|car|sedan|1973|4917,1849,1497|1600|150|9.2|220|i|43|1.5 turbo|Over 30 million sold. Now only an estate.
audi|Quattro|fast|coupe|1980|4404,1723,1344|1290|200|7.1|220|i|35|2.1 turbo five|Beat a field of rally cars by minutes on its first try.
audi|Q5|suv|suv|2008|4717,1900,1647|1900|204|8.6|226|i|50|2.0 turbo|Audi's best seller, made in Mexico.
audi|R8|fast|hyper|2006|4429,1940,1236|1595|620|3.1|331|r|160|5.2 V10|A supercar you could drive to the dentist. Ended in 2024.
porsche|Cayenne|suv|suv|2002|4930,1983,1698|2100|353|6|248|i|85|3.0 turbo V6|Fans wept, and then it paid for every 911 since.
porsche|917|icon|hyper|1969|4120,1980,940|800|600|2.7|360|r|140|4.5 flat twelve|First outright Le Mans win for Porsche, in 1970.
skoda|Kylaq|suv|suv|2025|3995,1783,1619|1200|115|10.5|188|i|9|1.0 turbo|Designed in India for India, and an instant hit.
seat|Ibiza|car|hatch|1984|4059,1780,1444|1100|95|10.9|186|i|22|1.0 turbo|Spain's first modern car, with an engine by Porsche.
seat|Cupra Formentor|suv|hatch|2020|4450,1839,1510|1550|272|5.9|250|i|45|2.0 turbo|The one that made Cupra a brand.
bentley|Continental GT|fast|coupe|2003|4895,1966,1397|2459|782|3.2|335|h|300|4.0 V8 hybrid|Two and a half tonnes at 335 km/h, in slippers.
bentley|Blower|icon|vint|1929|4380,1740,1600|1625|175|-|200|i|1.5|4.5 four, supercharged|Ettore Bugatti called it the fastest lorry in the world.
bmw|M3 (E30)|fast|sedan|1986|4346,1680,1370|1200|195|6.7|235|i|35|2.3 four|The most successful touring car ever.
bmw|X5|suv|suv|1999|4935,2004,1755|2200|381|5.4|250|i|67|3.0 turbo six|Built in South Carolina, shipped to the world.
bmwmoto|S 1000 RR|moto|b_sport|2009|2073,0,1205|197|210|3.1|300|i|19|1.0 four|BMW walked into the Japanese superbike club and took the best chair.
bmwmoto|R nineT|moto|b_naked|2013|2105,0,1240|221|109|3.6|200|i|16|1.2 boxer|Ninety years of BMW bikes, stripped.
bmwmoto|CE 04|scoot|b_scooter|2022|2285,0,1150|231|42|-|120|e|12|8.9 kWh|A scooter from a film that has not been made yet.
mini|Countryman|suv|suv|2010|4445,1843,1661|1600|204|7.4|228|i|40|2.0 turbo|The Mini that isn't.
rolls|Silver Ghost|icon|vint|1906|4570,1580,2250|1700|48|-|80|i|5|7.0 straight six|24,000 km without a stop, in 1907.
rolls|Spectre|car|coupe|2023|5475,2144,1573|2890|585|4.5|250|e|420|Two motors, 102 kWh|Charles Rolls predicted a silent electric car in 1900.
smart|Fortwo|car|kei|1998|2695,1663,1555|900|82|12.7|130|e|25|Rear motor, 17.6 kWh|2.7 metres. In Rome that is a parking space.
smart|#1|suv|hatch|2022|4270,1822,1636|1800|272|6.7|180|e|40|Rear motor, 66 kWh|Twice the car, made in Xi'an.
alpina|B7|fast|sedan|1978|5268,1902,1491|2200|600|3.6|330|i|142|4.4 twin-turbo V8|A limousine that does 330.
alpina|B3|fast|sedan|1993|4719,1827,1440|1840|495|3.6|305|i|95|3.0 twin-turbo six|For people who find an M3 too loud.
ruf|CTR Yellowbird|fast|rear911|1987|4291,1692,1310|1150|469|3.7|340|R|220|3.4 twin-turbo flat six|A film of it sliding round the Nürburgring made its name.
ruf|SCR|fast|rear911|2018|4207,1819,1265|1250|510|3.4|320|R|800|4.0 flat six|Looks like 1964. Not one panel is.
apollo|Gumpert Apollo|fast|hyper|2005|4460,1998,1114|1200|650|3|360|r|350|4.2 twin-turbo V8|Said to make enough downforce to drive on a ceiling.
apollo|Intensa Emozione|fast|hyper|2017|5066,1995,1130|1250|780|2.7|335|r|2700|6.3 V12|Ten made, all wings.
mercedes|S-Class|car|sedan|1972|5179,1954,1503|2000|367|5.4|250|i|118|3.0 turbo six|What it has today, your car has in ten years.
mercedes|Sprinter|van|van|1995|5932,2020,2356|2200|170|-|160|d|50|2.0 diesel|Ambulance, courier, camper and team bus.
opel|Corsa|car|hatch|1982|4060,1765,1433|1100|100|9.9|194|i|22|1.2 turbo|Germany's favourite small car.
opel|GT|icon|coupe|1968|4113,1580,1225|940|90|11|185|i|3.5|1.9 four|Only flying is better, said the advert.
man|TGX|truck|t_tractor|2007|6000,2500,3900|7900|520|-|90|d|140|12.4 diesel|Truck of the Year 2021.
man|Lion's City E|bus|bus|2018|12200,2550,3300|12500|218|-|80|e|600|Rear motor, 480 kWh|550 km on one charge in a Munich test.
trabant|1.1|car|boxy70|1990|3510,1515,1440|700|40|22|125|i|4|1.1 Volkswagen four|A real engine arrived a year too late.
freightliner|eCascadia|truck|t_hauler|2022|7400,2500,3960|9500|395|-|105|e|400|Two motors, 438 kWh|Short hauls round the ports of California.
westernstar|49X|truck|t_hauler|2020|7800,2500,3300|8200|600|-|105|d|190|15.6 diesel|For roads made of logs.
westernstar|4900|truck|t_hauler|1967|7700,2500,3300|8000|550|-|105|d|160|15 diesel|A film robot's day job.
ford|Bronco|suv|box|1966|4811,1928,1826|2050|300|6.3|180|i|40|2.3 turbo|Back in 2021 after 25 years, doors off.
ford|GT40|icon|hyper|1964|4181,1778,1029|1000|485|4|330|r|18|7.0 V8|One, two, three at Le Mans in 1966, out of spite.
ford|Focus|car|hatch|1998|4397,1825,1482|1300|125|10.2|198|i|30|1.0 turbo|Taught ordinary cars to steer. Ended in 2025.
lincoln|Navigator|suv|box|1998|5334,2029,1941|2650|440|6|190|i|100|3.5 twin-turbo V6|Named the shape of a decade of music videos.
lincoln|Continental|icon|sedan|1961|5400,1998,1364|2370|300|11|190|i|6|7.0 V8|Doors that open to each other, and one dark day in Dallas.
chevrolet|Bel Air|icon|fifties|1955|5080,1880,1537|1500|162|11|160|i|2.2|4.3 V8|The small-block V8's first home.
chevrolet|Suburban|suv|box|1935|5733,2059,1923|2600|355|7.8|190|i|62|5.3 V8|The oldest model name still on sale.
chevrolet|Cobalt|car|sedan|2011|4479,1735,1514|1150|106|11.7|170|i|12|1.5 petrol|Every other car in Tashkent.
gmc|Sierra|pickup|pickup|1998|5885,2063,1918|2300|420|5.6|180|i|42|6.2 V8|A tailgate with six positions.
gmc|Hummer EV|pickup|pickup|2021|5507,2201,2009|4100|1000|3|180|e|98|Three motors, 205 kWh|It can walk sideways like a crab.
cadillac|Eldorado Biarritz|icon|fifties|1959|5715,2037,1372|2300|345|10|190|i|7.4|6.4 V8|The tallest fins ever sold.
cadillac|Escalade|suv|box|1998|5382,2059,1948|2700|420|6|200|i|88|6.2 V8|A yacht with number plates.
cadillac|Celestiq|car|fast|2024|5520,2037,1463|3000|655|3.8|200|e|400|Two motors, 111 kWh|Two a day at most, by hand.
buick|GL8|van|van|1999|5219,1878,1805|1850|237|9|195|i|32|2.0 turbo|The boardroom on wheels of China.
buick|GNX|fast|coupe|1987|5095,1819,1420|1600|276|4.7|200|i|30|3.8 turbo V6|Darth Vader's car, said its owners.
hummer|H1|suv|box|1992|4686,2197,1905|3200|195|-|134|d|100|6.5 diesel V8|Wider than most parking places.
hummer|H2|suv|box|2002|4821,2063,2012|2900|325|10|160|i|50|6.0 V8|The picture of 2003.
pontiac|GTO|icon|coupe|1964|5156,1862,1361|1590|325|6.6|200|i|3|6.4 V8|A big engine in a small body, against company rules.
pontiac|Firebird Trans Am|icon|coupe|1969|4999,1864,1265|1700|200|8.5|190|i|6|6.6 V8|A black one jumped a river in 1977, on film.
jeep|Grand Cherokee|suv|suv|1992|4914,1979,1799|2100|293|7.6|190|i|42|3.6 V6|Smashed through a window to be introduced.
jeep|Compass|suv|suv|2006|4405,1818,1629|1550|170|9.9|200|d|25|2.0 diesel|Made in India for right-hand-drive countries.
ram|Ram 2500|pickup|pickup|1994|6068,2120,2037|3000|430|8|160|d|58|6.7 diesel six|Tows a house, often literally.
dodge|Charger|fast|coupe|1966|5248,2028,1498|2270|550|4.4|270|i|55|3.0 twin-turbo six|From Bullitt to Fast and Furious, and now with a battery too.
dodge|Viper|fast|coupe|1991|4463,1941,1246|1500|645|3.4|330|i|88|8.4 V10|A truck engine, a side exhaust and burned ankles.
chrysler|Pacifica|van|van|2016|5189,2022,1777|2000|287|7.8|180|i|43|3.6 V6|The last Chrysler.
chrysler|300 Letter Series|icon|fifties|1955|5560,2009,1524|1850|300|9.5|205|i|4|5.4 Hemi V8|The first American car with 300 hp.
plymouth|Superbird|icon|coupe|1970|5613,1938,1560|1740|425|5.5|240|i|4.3|7.0 Hemi V8|A nose cone and a wing taller than a child.
plymouth|Barracuda|icon|coupe|1964|4740,1900,1290|1600|335|6|200|i|3|6.3 V8|Beat the Mustang to market by two weeks.
duesenberg|Model J|icon|vint|1928|5650,1800,1750|2400|265|-|190|i|15|6.9 straight eight|Clark Gable and Gary Cooper had the short ones.
duesenberg|Model A|icon|vint|1921|5000,1750,1800|1700|88|-|135|i|6.5|4.3 straight eight|The first car with four hydraulic brakes.
shelby|Cobra 427|icon|roadster|1965|3962,1727,1245|1070|425|4.3|265|i|7.5|7.0 V8|A light British body with an American engine far too big for it.
shelby|GT350|fast|coupe|1965|4613,1732,1300|1270|306|6.5|215|i|4.5|4.7 V8|You could rent one from Hertz and race it on Sunday.
tesla|Model S|car|fast|2012|5021,1987,1431|2070|670|3.2|240|e|85|Two motors, 100 kWh|Car of the Year 2013, by a jury that did not have to argue.
tesla|Cybercab|ev|pod|2026|4300,1900,1500|1500|200|-|130|e|30|One motor, under 50 kWh|Two seats, no wheel, no pedals. Production began in 2026.
rivian|R1T|pickup|pickup|2021|5514,2078,1986|3100|533|4.7|180|e|71|Two motors, 109 kWh|A tunnel through the body for a camp kitchen.
rivian|R2|suv|suv|2026|4715,1905,1700|2200|656|3.6|200|e|58|Two motors, 88 kWh|The one that has to sell.
lucid|Air|car|fast|2021|4975,1939,1410|2050|430|4.5|200|e|71|Rear motor, 84 kWh|1,205 km between St. Moritz and Munich on one charge.
lucid|Gravity|suv|suv|2024|5034,1999,1656|2730|828|3.4|241|e|95|Two motors, 123 kWh|Three rows and still sleek.
zoox|Toyota Highlander test car|suv|suv|2017|4950,1930,1730|2100|243|8|180|h|-|2.5 hybrid with sensors|The cars that taught the pod to drive.
karma|Revero|car|fast|2016|4991,1984,1331|2300|536|4.5|200|p|146|Two motors and a turbo three|Solar cells in the roof.
karma|Gyesera|car|fast|2024|4995,1984,1331|2300|590|4|210|e|170|Two motors|The second act.
czinger|21C|fast|hyper|2021|4569,2050,1200|1240|1250|1.9|407|h|2000|2.9 V8 hybrid|You sit in front, your friend behind, as in a jet.
czinger|21C V Max|fast|hyper|2023|4900,2050,1150|1250|1350|1.9|407|h|2400|2.9 V8 hybrid|The same, with less wind.
hennessey|Venom F5|fast|hyper|2020|4666,1971,1131|1360|1817|2.6|438|r|2100|6.6 twin-turbo V8|Its engine is called Fury.
hennessey|VelociRaptor 6x6|pickup|pickup|2017|6800,2200,2100|3300|600|5|180|i|349|3.5 twin-turbo V6|One axle was not enough for Texas.
ssc|Tuatara|fast|hyper|2020|4633,1954,1067|1247|1750|2.5|475|r|1900|5.9 twin-turbo V8|Named after a New Zealand reptile that evolves quickly.
ssc|Ultimate Aero|fast|hyper|2006|4475,2100,1092|1250|1183|2.8|412|r|285|6.3 twin-turbo V8|Beat the Veyron in 2007 from a town of 60,000.
fisker|Ocean|suv|suv|2023|4775,1994,1624|2400|564|3.7|205|e|39|Two motors, 113 kWh|Good car, sad story.
fisker|Pear|suv|hatch|2025|4550,1850,1600|1800|250|6.8|180|e|30|One motor|Shown with a drawer for a boot. Never built.
polaris|Slingshot|three|roadster|2014|3800,1970,1320|750|203|4.9|200|i|22|2.0 four|Three wheels, no doors and a helmet law argument.
polaris|RZR|suv|box|2007|3120,1880,1870|750|181|4|130|i|25|1.0 turbo twin|King of sand.
mack|Anthem|truck|t_hauler|2017|7500,2500,3900|7900|505|-|105|d|160|13 diesel|Built in Pennsylvania, by the bulldog.
mack|AC|truck|t_rigid|1916|6500,2100,2700|5000|74|-|30|i|5|7.7 four|The First World War nickname that stuck.
peterbilt|379|truck|t_hauler|1987|7800,2500,3900|8000|550|-|110|d|120|15 diesel|All chrome and nose. Optimus Prime wore one.
peterbilt|579|truck|t_hauler|2012|7500,2500,3900|7800|510|-|105|d|170|12.9 diesel|The aerodynamic one.
kenworth|W900|truck|t_hauler|1961|7900,2500,3900|8100|550|-|110|d|180|15 diesel|W for Worthington, 900 to sound big. Retires in 2026.
kenworth|T680|truck|t_hauler|2012|7500,2500,3950|7800|510|-|105|d|165|12.9 diesel|Best-selling Kenworth.
international|LT|truck|t_hauler|2016|7500,2500,3900|7800|515|-|105|d|160|13 diesel|With a new engine from Scania.
international|CE school bus|bus|bus|1996|11000,2440,3100|7500|240|-|105|d|120|6.7 diesel|The other yellow bus.
indianmoto|Chief|moto|b_cruiser|1921|2286,0,1125|304|79|5|180|i|15|1.9 V-twin|Red since before Ferrari.
indianmoto|Scout|moto|b_cruiser|1920|2311,0,1093|246|105|4|190|i|10|1.25 V-twin|You can't wear out an Indian Scout, they used to say.
zero|SR/F|moto|b_naked|2019|2090,0,1100|227|113|3|200|e|21|17.3 kWh|Quiet enough to hear the birds.
zero|DSR/X|moto|b_adv|2022|2200,0,1400|247|102|3.5|180|e|23|17.3 kWh|Off the road, off the grid.
slate|Truck|pickup|pickup|2026|4435,1793,1760|1630|201|8|145|e|25|Rear motor, 53 kWh|No paint, no radio, no apology.
slate|SUV kit|suv|box|2026|4435,1793,1770|1700|201|8.2|145|e|30|Rear motor, 53 kWh|The same truck with a bolt-on back.
scout|Traveler|suv|box|2027|5250,2030,1900|2800|500|3.7|180|e|60|Two motors, with or without a generator|Buyers have mostly asked for the one with a petrol generator.
scout|Scout 80|icon|box|1960|3900,1740,1700|1360|93|-|130|i|1.7|2.5 four|Sketched on a kitchen table in ten minutes.
faraday|FF 91|ev|fast|2023|5250,2283,1598|3000|1050|2.4|250|e|309|Three motors, 142 kWh|Fewer than twenty reached customers.
faraday|FX Super One|van|van|2025|5300,1950,1900|2600|400|6|180|e|80|Two motors|A Chinese van with a talking face.
harley|LiveWire S2 Del Mar|moto|b_naked|2022|2070,0,1050|198|84|3|165|e|10|10.5 kWh|Now sold under LiveWire's own name.
livewire|S2 Mulholland|moto|b_cruiser|2024|2100,0,1090|196|84|3.3|159|e|16|10.5 kWh|A quiet cruiser with some hemp in its panels.
harley|Pan America|moto|b_adv|2021|2265,0,1470|253|150|3.4|220|i|19|1.25 V-twin|The Harley nobody expected, and testers loved.
bluebird|All American|bus|bus|1948|12000,2440,3300|11000|280|-|105|e|350|Rear motor, 155 kWh|Flat-nosed, now also electric.
fiat|Panda|car|kei|1980|3653,1643,1551|1000|70|13.9|164|i|16|1.0 mild hybrid|Giugiaro called it his pair of jeans.
fiat|Multipla|icon|van|1956|3535,1450,1580|720|22|-|95|R|1|0.6 four|Six seats in three and a half metres. Rome's taxi.
alfa|Giulia|car|sedan|2015|4643,1860,1436|1500|510|3.9|307|i|85|2.9 twin-turbo V6|Brought rear drive and joy back to Alfa in 2015.
alfa|Spider|icon|roadster|1966|4250,1630,1290|990|109|10|185|i|4|1.6 twin cam|Dustin Hoffman ran out of petrol in one.
alfa|33 Stradale|fast|hyper|1967|3970,1710,991|700|230|5.5|260|r|17|2.0 V8|Eighteen made. Many call it the prettiest of all.
maserati|MC20|fast|hyper|2020|4669,1965,1221|1500|630|2.9|325|r|243|3.0 twin-turbo V6|Maserati's own engine again.
maserati|Ghibli|icon|coupe|1967|4590,1790,1160|1550|330|6.8|265|i|19|4.7 V8|Outsold its Ferrari rival.
ferrari|250 GTO|icon|coupe|1962|4325,1600,1210|880|300|5.6|280|i|18|3.0 V12|36 made. One sold for 70 million dollars.
ferrari|LaFerrari|fast|hyper|2013|4702,1992,1116|1430|950|2.6|350|r|1400|6.3 V12 hybrid|You had to be invited to buy it.
lamborghini|Miura|icon|hyper|1966|4360,1760,1050|1125|350|6.7|280|r|20|3.9 V12, sideways|Drawn by engineers after hours. The supercar starts here.
lamborghini|Urus|suv|suv|2018|5123,2022,1638|2505|800|3.4|312|p|240|4.0 V8 hybrid|More than half of all Lamborghinis sold.
ducati|Scrambler|moto|b_naked|2015|2100,0,1130|176|73|4|190|i|10|0.8 L-twin|Yellow, simple, cheerful.
piaggio|Porter|truck|t_pick|1992|4260,1640,1850|1200|106|-|130|i|20|1.5 petrol|The working grandson of the Ape.
pagani|Zonda|fast|hyper|1999|4435,2055,1151|1230|602|3.6|345|r|600|7.3 V12|Horacio Pagani keeps ending it, and then making one more.
pagani|Huayra|fast|hyper|2011|4605,2036,1169|1350|730|2.8|370|r|1400|6.0 twin-turbo V12|Named after an Andean god of wind, with flaps that move like a bird's.
lancia|Stratos|icon|hyper|1973|3710,1750,1114|980|190|6.8|230|r|10|2.4 V6|A wedge built for one purpose: rallies.
lancia|Delta Integrale|fast|hatch|1987|3900,1770,1365|1300|215|5.7|220|i|28|2.0 turbo|Six titles in a row, 1987 to 1992.
lancia|Ypsilon|car|hatch|1985|4080,1760,1440|1500|156|8.2|150|e|40|Front motor, 51 kWh|The one that kept Lancia breathing.
abarth|595|fast|hatch|1963|3660,1627,1485|1045|180|6.7|225|i|30|1.4 turbo|A wasp in a jar.
abarth|500e|fast|hatch|2023|3673,1682,1518|1410|155|7|155|e|43|Front motor, 42 kWh|It plays engine noise through a speaker.
iveco|Daily|van|van|1978|5948,2010,2660|2300|175|-|160|d|50|3.0 diesel|A van with a truck's frame.
iveco|S-Way|truck|t_tractor|2019|6200,2500,3900|7900|570|-|90|d|135|12.9 diesel|Also runs on gas from farm waste.
pininfarina|Battista|fast|hyper|2022|4912,2240,1214|2200|1900|1.9|350|e|2200|Four motors, 120 kWh|Named after the founder.
pininfarina|B95|fast|roadster|2025|4900,2240,1100|2100|1900|2|300|e|4800|Four motors, 120 kWh|No roof, no windscreen, ten buyers.
dr|DR 5.0|suv|suv|2020|4338,1830,1645|1450|154|10|180|i|22|1.5 turbo|A Chery that speaks Italian.
dr|DR 6.0|suv|suv|2022|4500,1842,1746|1550|154|10.5|180|i|27|1.5 turbo|Often sold with an LPG tank.
aprilia|RSV4|moto|b_sport|2009|2055,0,1150|202|220|3|305|i|20|1.1 V4|A MotoGP bike with lamps.
aprilia|SR 160|scoot|b_scooter|2016|1985,0,1250|118|11|-|105|i|1.5|0.16 single|India's sporty scooter.
motoguzzi|V7|moto|b_naked|1967|2165,0,1110|218|65|5.5|180|i|10|0.85 V-twin|Leans a little when you blip it at the lights.
motoguzzi|Stelvio|moto|b_adv|2008|2195,0,1500|246|115|4|210|i|17|1.0 V-twin|Named after 48 hairpins.
mvagusta|F4 750|moto|b_sport|1998|2007,0,1130|184|126|3.1|275|i|20|0.75 four|In a museum of modern art from its first year.
mvagusta|Brutale|moto|b_naked|2001|2045,0,1090|175|140|3.2|244|i|17|0.8 three|Massimo Tamburini's idea of undressed.
peugeot|3008|suv|suv|2009|4542,1895,1641|1600|136|10.2|201|i|38|1.2 hybrid|A dashboard like a cockpit with an eyebrow.
peugeot|405|car|boxy70|1987|4408,1694,1406|1050|110|10|190|i|14|1.9 four|Retired in Europe, immortal in Iran and Egypt.
citroen|Traction Avant|icon|bubble|1934|4300,1650,1540|1100|56|-|120|i|1|1.9 four|Police, gangsters and the Resistance all used it.
citroen|C3|car|hatch|2002|4015,1755,1577|1200|100|10.6|183|i|17|1.2 turbo|Cheap and soft again, with an electric one too.
citroen|Ami|ev|pod|2020|2410,1390,1520|485|8|-|45|e|8|5.5 kWh|Front and back are the same part. Teenagers may drive it.
renault|4|icon|box|1961|3663,1485,1532|600|34|-|115|i|1|0.8 four|Eight million of them. The Pope drove one.
renault|Duster|suv|suv|2010|4343,1813,1656|1400|130|9.9|180|h|22|1.2 mild hybrid|The honest SUV of five continents, back in India in 2026.
dacia|Duster (Dacia)|suv|suv|2010|4343,1813,1656|1400|130|9.9|180|h|21|1.2 mild hybrid|Mountain rescue teams buy it with their own money.
dacia|Spring|ev|hatch|2021|3701,1583,1519|975|65|13.7|125|e|18|Front motor, 27 kWh|Under a tonne, which hardly any electric car can say.
alpine|A110|fast|coupe|2017|4181,1798,1252|1100|252|4.5|250|r|65|1.8 turbo|Proof that light beats strong.
alpine|A290|fast|hatch|2024|3990,1820,1520|1480|220|6.4|170|e|42|Front motor, 52 kWh|A Renault 5 that went to the gym.
bugatti|Type 35|icon|vint|1924|3680,1320,1080|750|135|-|200|i|3|2.3 straight eight, supercharged|Over a thousand race wins, and wheels like jewellery.
bugatti|Tourbillon|fast|hyper|2026|4671,2051,1189|1995|1800|2|445|r|4000|8.3 V16 with three motors|The dials are made by Swiss watchmakers.
dsauto|No 8|car|fast|2025|4820,1900,1580|2100|245|7.7|190|e|65|Front motor, 97 kWh|750 km on paper.
dsauto|DS 7|suv|suv|2017|4593,1906,1625|1700|195|8.4|212|p|52|1.6 plug-in|The presidents' car, since Macron's first day.
ligier|JS50|ev|kei|2013|2980,1500,1470|425|8|-|45|e|15|Up to 12 kWh|Allowed from 14 in France.
ligier|JS2|icon|coupe|1971|4050,1720,1150|980|195|6.5|245|r|10|3.0 Maserati V6|Second at Le Mans in 1975.
aixam|City|car|kei|1983|2760,1500,1470|400|8|-|45|d|14|0.4 diesel twin|No licence, no hurry.
aixam|eCity|ev|kei|2011|2760,1500,1470|450|8|-|45|e|17|6.1 kWh|The quiet one.
renaulttrucks|T High|truck|t_tractor|2013|6100,2500,3990|8000|520|-|90|d|135|12.8 diesel|A cab you can stand up in.
renaulttrucks|Magnum|truck|t_tractor|1990|6000,2500,3900|8200|560|-|90|d|100|16.4 diesel|A house on a chassis, with a flat floor in 1990.
daf|XG+|truck|t_tractor|2021|6300,2500,3950|8100|530|-|90|d|145|12.9 diesel|Truck of the Year 2022, with a longer nose.
daf|600|icon|bubble|1958|3610,1440,1380|590|22|-|90|i|1|0.6 flat twin|No gears. Two rubber belts did the thinking.
donkervoort|F22|fast|roadster|2022|4039,1912,1105|750|492|2.5|290|i|300|2.5 turbo five|750 kilos.
donkervoort|D8 GTO|fast|roadster|2013|3740,1850,1140|695|380|2.8|270|i|150|2.5 turbo five|Held the Nürburgring record of its day.
spyker|C8 Spyder|fast|roadster|2000|4185,1880,1080|1250|400|4.5|300|r|250|4.2 V8|A gear linkage you can watch working.
spyker|C8 Preliator|fast|coupe|2016|4633,1915,1240|1390|525|3.7|322|r|355|4.2 supercharged V8|The comeback that has not come back.
saab|900 Turbo|icon|hatch|1978|4687,1690,1420|1250|145|8.9|200|i|11|2.0 turbo|Architects, dentists, professors.
saab|92|icon|bubble|1949|3950,1620,1450|765|25|-|105|i|1.5|0.76 two-stroke twin|Drawn by people who had only made aircraft, and all painted green.
koenigsegg|Gemera|fast|hyper|2024|4975,1988,1295|1988|2300|1.9|400|r|1700|5.0 twin-turbo V8 with a motor|Four seats and eight cup holders.
husqvarna|Vitpilen 401|moto|b_naked|2018|2075,0,1110|154|44|5.5|165|i|6|0.4 single|White arrow, in Swedish.
husqvarna|FE 450|moto|b_adv|2014|2200,0,1270|108|58|4|150|i|12|0.45 single|For woods.
volvo|EX30|ev|hatch|2023|4233,1837,1549|1850|272|5.3|180|e|37|Rear motor, 69 kWh|Built from recycled jeans, fishing nets and window frames.
volvo|240|car|boxy70|1974|4785,1707,1427|1300|114|11.5|180|i|10|2.3 four|The brick. American safety tests used it as the standard.
volvo|P1800|icon|coupe|1961|4350,1700,1280|1100|115|9.5|190|i|4|1.8 four|Irv Gordon drove his for 5.2 million km.
polestar|2|car|hatch|2020|4606,1859,1479|2000|299|6.2|205|e|50|Rear motor, 82 kWh|The one that carried the brand.
polestar|4|suv|fast|2023|4840,2008,1534|2230|272|7.1|200|e|60|Rear motor, 100 kWh|No rear window, only a camera.
volvotrucks|FM Electric|truck|t_tractor|2022|6000,2500,3700|9500|666|-|89|e|350|Three motors, 540 kWh|Leads Europe's small market for electric heavy trucks.
scania|770 S|truck|t_tractor|2020|6100,2500,3950|8900|770|-|90|d|190|16.4 V8|Drivers queue to sit in it.
zenvo|TSR-S|fast|hyper|2018|4815,2038,1198|1495|1177|2.8|325|r|1700|5.8 V8, twin supercharged|Its wing leans into corners like a rider.
zenvo|Aurora|fast|hyper|2026|4847,2039,1155|1450|1850|2.3|450|r|2800|6.6 quad-turbo V12|Four turbos and a V12, from a town of a few thousand people.
sisu|Polar|truck|t_tipper|2010|8800,2500,3300|11000|625|-|90|d|180|15.6 diesel|Seventy-six tonnes of timber on ice.
sisu|GTP|truck|t_rigid|2018|6000,2480,2700|10000|300|-|110|d|400|7.7 diesel|Finnish army, armoured.
tatra|T77|icon|bubble|1934|5400,1650,1500|1800|59|-|145|R|9|3.0 air-cooled V8|The first car made in series to be shaped by the wind.
tatra|Phoenix|truck|t_tipper|2011|8500,2500,3300|11000|480|-|90|d|150|12.9 DAF diesel|Half-axles that swing one by one.
jawa|350|moto|b_commuter|1948|2110,0,1070|170|23|-|125|i|2.5|0.35 twin|Two-stroke song of the Eastern Bloc.
jawa|42|moto|b_cruiser|2018|2122,0,1165|172|27|-|125|i|2.2|0.29 single|India's Jawa, by Mahindra's Classic Legends.
solaris|Urbino 12 electric|bus|bus|2011|12000,2550,3300|12800|300|-|80|e|600|Axle motors, up to 600 kWh|Bus of the Year 2017, the first electric one to win.
solaris|Urbino 18 hydrogen|bus|bus|2022|18000,2550,3300|18000|320|-|80|f|900|100 kW fuel cell|350 km, then ten minutes to fill.
fso|Polonez|car|hatch|1978|4272,1650,1420|1150|82|17|150|i|3|1.5 four|Drawn by Giugiaro, built by hope.
fso|Warszawa|icon|fifties|1951|4665,1695,1640|1360|50|-|105|i|3|2.1 four|A Soviet Pobeda with a Polish passport.
gaz|Volga GAZ-24|icon|boxy70|1970|4735,1800,1490|1420|95|20|145|i|5|2.4 four|A minister's car, a doctor's dream.
gaz|Gazelle Next|van|van|2013|5630,2070,2750|2200|150|-|130|d|25|2.8 diesel|Russia's bread, post and people.
uaz|Buhanka|van|van|1965|4363,1940,2064|1720|112|-|127|i|13|2.7 four|Sixty years of the same loaf.
uaz|Patriot|suv|box|2005|4785,1900,2005|2125|150|18|150|i|18|2.7 four|Cold starts included.
aurus|Senat|car|sedan|2018|5631,2020,1685|2740|598|6|160|h|520|4.4 V8 hybrid|Two of them went to North Korea as presents.
aurus|Komendant|suv|suv|2022|5380,2004,1820|2900|598|6.5|230|h|560|4.4 V8 hybrid|The state on stilts.
moskvich|408|icon|boxy70|1964|4090,1550,1480|945|50|29|120|i|3|1.4 four|Sold as far as London, for the price of a used Ford.
moskvich|3|suv|suv|2022|4410,1800,1660|1465|150|11|190|i|22|1.5 turbo|A Chinese JAC with a red badge.
zaz|968 Zaporozhets|icon|boxy70|1971|3765,1490,1400|840|40|-|118|R|3|1.2 air-cooled V4|There was a hatch in the floor for ice fishing.
zaz|Tavria|car|hatch|1987|3708,1554,1410|727|51|17|145|i|3|1.1 four|Ukraine's first front-drive car.
maz|6440|truck|t_tractor|2004|6000,2550,3700|8200|440|-|90|d|65|12 diesel|Workhorse of Minsk.
maz|303 bus|bus|bus|2019|12400,2550,3000|10500|290|-|80|d|150|6.7 diesel|City buses with charging or gas options.
belaz|75710|truck|t_tipper|2013|20600,9870,8160|360000|4600|-|64|d|6000|Two 65 litre diesels|It weighs 360 tonnes and carries 450 more.
belaz|7540|truck|t_tipper|1961|7130,3480,3860|22600|420|-|50|d|250|14.9 diesel|The small one, for 30 tonnes.
belgee|X50|suv|suv|2023|4330,1800,1609|1370|150|10.2|180|i|22|1.5 turbo|A Geely Coolray from Barysaw. Belarus's best seller.
belgee|X70|suv|suv|2024|4519,1831,1694|1600|150|11|185|i|26|1.5 turbo|The larger one.
zastava|750|icon|bubble|1955|3285,1378,1405|605|25|-|110|R|1|0.77 four|The Fićo taught Yugoslavia to drive.
zastava|Yugo|car|hatch|1980|3490,1542,1392|830|55|14|145|i|4|1.1 four|3,990 dollars in 1986. Nobody forgot.
lada|Niva|suv|box|1977|3740,1680,1640|1210|83|17|142|i|11|1.7 four|One-piece body, full-time four-wheel drive, almost fifty years.
lada|Granta|car|sedan|2011|4268,1700,1500|1080|90|11.8|176|i|8|1.6 four|Russia's cheapest new car.
kamaz|43118|truck|t_tipper|1995|8600,2500,3155|10400|300|-|90|d|60|11.8 V8|Six driven wheels and no worry about bridges.
ikarus|280|bus|bus|1973|16500,2500,3160|12500|192|-|70|d|50|10.4 diesel|The bending bus of every socialist city.
ikarus|55|bus|bus|1953|11400,2500,2900|9000|145|-|100|d|30|8.3 diesel|A tail like a jukebox.
arom|24|suv|box|1972|4033,1775,2010|1600|83|-|115|i|6|2.5 four|Sold to farms and forests in over a hundred countries.
arom|M461|suv|box|1964|3850,1710,2010|1550|70|-|100|i|4|2.5 four|Rally winner in Belgium in 1970.
karsan|e-Jest|bus|van|2018|5845,2055,2750|3000|170|-|70|e|150|BMW motor, 88 kWh|A bus as wide as a car.
karsan|e-Atak|bus|bus|2019|8315,2435,3100|8000|308|-|70|e|300|Rear motor, 220 kWh|Drives itself on a route in Stavanger.
bmc|Tuğra|truck|t_tractor|2018|6000,2500,3800|8000|460|-|90|d|95|12.4 diesel|Named after the sultan's signature.
bmc|Kirpi|truck|t_rigid|2009|7070,2510,2900|16000|375|-|100|d|400|8.9 diesel|Hedgehog. It is mine-proof.
fordotosan|F-MAX|truck|t_tractor|2018|6000,2540,3950|7900|500|-|90|d|110|12.7 diesel|Truck of the Year 2019.
fordotosan|Cargo|truck|t_rigid|1981|8000,2500,2900|6500|260|-|100|d|60|9 diesel|From Dunton to Brazil to İnönü.
togg|T10X|suv|suv|2023|4599,1886,1676|2100|218|7.6|185|e|45|Rear motor, 88.5 kWh|Turkey's first car of its own to reach the road in numbers.
togg|T10F|car|fast|2025|4831,1886,1500|2000|218|7.2|185|e|45|Rear motor, 88.5 kWh|The fastback, bound for Germany.
landrover|Range Rover|suv|suv|1970|5052,2047,1870|2400|530|4.6|250|i|110|4.4 twin-turbo V8|Shown at the Louvre as a work of design.
landrover|Series I|icon|box|1948|3353,1549,1867|1180|50|-|95|i|1|1.6 four|Any colour, as long as it was aircraft green.
jaguar|XK120|icon|roadster|1948|4420,1570,1330|1300|160|10|200|i|4|3.4 straight six|The fastest car you could buy.
jaguar|I-Pace|ev|suv|2018|4682,2011,1566|2133|400|4.8|200|e|72|Two motors, 90 kWh|World Car of the Year, and Waymo's taxi.
aston|DB5|icon|coupe|1963|4570,1680,1340|1468|282|8|233|i|12|4.0 straight six|Ejector seat not available.
aston|Vantage|fast|coupe|2005|4495,1980,1275|1605|665|3.4|325|i|190|4.0 twin-turbo V8|The short, angry one.
aston|Valkyrie|fast|hyper|2021|4506,1925,1060|1270|1160|2.6|350|r|3000|6.5 V12 hybrid|11,100 rpm. You sit with your feet up.
lotus|Elise|fast|roadster|1996|3726,1719,1150|725|120|5.8|202|r|30|1.8 four|Its chassis is glued, not welded.
lotus|Emira|fast|hyper|2021|4413,1895,1226|1405|400|4.3|290|r|100|3.5 supercharged V6|The last Lotus with only an engine, they said.
lotus|Eletre|suv|suv|2022|5103,2019,1630|2490|612|4.5|258|e|110|Two motors, 112 kWh|Chapman would have words.
mclaren|F1|icon|hyper|1992|4288,1820,1140|1140|627|3.2|386|r|815|6.1 V12 by BMW|Gold foil round the engine and three seats. Le Mans at the first try.
aec|Regent III RT|bus|bus|1938|7950,2280,4380|7000|115|-|60|d|5|9.6 diesel|London's red bus before the famous one.
alexanderdennis|Enviro400|bus|bus|2005|10900,2550,4300|11000|250|-|80|d|350|6.7 diesel or electric|Top deck, front seat.
alexanderdennis|Enviro500|bus|bus|2002|12000,2550,4400|16000|380|-|80|d|500|8.9 diesel|Hong Kong's double-decker.
morgan|Plus Four|car|roadster|1950|3830,1650,1250|1013|258|4.8|240|i|80|2.0 turbo|Still an ash frame under the wings.
morgan|Super 3|three|roadster|2022|3581,1850,1132|635|118|7|209|i|55|1.5 three|Three wheels, a rack for your picnic.
caterham|Seven 160|fast|roadster|1973|3100,1470,1090|490|80|6.9|160|i|35|0.66 turbo three|The lightest car you can register.
caterham|Seven 620|fast|roadster|2013|3100,1575,1015|610|310|2.8|250|i|75|2.0 supercharged|Bring gloves.
ariel|Atom 4|fast|roadster|2018|3520,1880,1122|595|320|2.8|260|r|60|2.0 turbo|Wind did something funny to a presenter's face.
ariel|Nomad 2|fast|roadster|2024|3405,1880,1625|715|305|3.4|215|r|90|2.3 turbo|The same thing, with mud.
ineos|Grenadier|suv|box|2022|4896,1930,2036|2650|286|8.6|160|i|75|3.0 turbo six by BMW|Overhead switches, as in a helicopter.
ineos|Quartermaster|pickup|pickup|2023|5440,1943,2019|2700|286|9|160|i|80|3.0 turbo six by BMW|With a bed.
gma|T.50|fast|hyper|2022|4352,1850,1164|997|663|2.8|364|r|3000|3.9 V12, 12,100 rpm|A fan at the back sucks it to the road.
gma|T.33|fast|hyper|2025|4398,1850,1135|1090|607|3|335|r|1800|3.9 V12|The sensible one.
tvr|Sagaris|fast|coupe|2005|4057,1850,1175|1078|406|3.8|298|i|70|4.0 straight six|Slashes in the bonnet, none in the manual.
tvr|Griffith|fast|coupe|1991|3892,1943,1205|1060|340|4.1|270|i|40|5.0 V8|The noise alone.
noble|M600|fast|hyper|2010|4360,1910,1140|1250|650|3|362|r|300|4.4 twin-turbo V8 by Yamaha|The traction button has a cover from a fighter jet's missile switch.
noble|M400|fast|hyper|2004|4089,1828,1118|1060|425|3.2|298|r|75|3.0 twin-turbo V6|400 hp per tonne.
ginetta|G40|fast|coupe|2010|3750,1730,1120|850|175|5.8|225|i|40|1.8 four|Racing school on wheels.
ginetta|Akula|fast|coupe|2019|4640,1960,1140|1150|600|2.9|290|i|400|6.4 V8|Shark, in Russian.
bac|Mono|fast|f1|2011|3952,1836,1110|570|342|2.7|273|r|250|2.5 four|Legal on the road, with one seat.
bac|Mono R|fast|f1|2019|3952,1836,1110|555|343|2.5|274|r|280|2.5 four|With graphene in the panels.
levc|TX|car|box|2018|4857,2036,1888|2230|150|13|130|p|85|Motor with a petrol generator|London's cab, 126 km on electricity.
levc|FX4|icon|fifties|1958|4580,1740,1770|1500|60|-|120|d|3|2.2 diesel|Room for a gentleman in a bowler hat.
triumph|Bonneville T120|moto|b_naked|1959|2170,0,1125|236|80|4.5|190|i|13|1.2 twin|Named after a salt lake where one went very fast.
triumph|Speed 400|moto|b_naked|2023|2056,0,1075|176|40|6|165|i|3|0.4 single|Made with Bajaj near Pune.
nmoto|Commando 961|moto|b_naked|2010|2230,0,1100|230|77|4.5|200|i|22|0.96 twin|An old name kept alive by hand.
nmoto|V4SV|moto|b_sport|2022|2055,0,1100|206|185|3|290|i|55|1.2 V4|Carbon and chrome.
rimac|Verne|ev|pod|2026|4500,1900,1600|2000|200|-|130|e|-|One motor|Zagreb's robotaxi.
ktm|1290 Super Duke R|moto|b_naked|2013|2130,0,1110|200|180|3|290|i|20|1.3 V-twin|They call it the Beast. It knows.
kia|EV6|ev|hatch|2021|4695,1890,1550|2000|229|7.3|185|e|45|Rear motor, 84 kWh|European Car of the Year 2022.
hyundai|Pony|icon|hatch|1975|3970,1558,1360|870|80|15|155|i|2.5|1.2 four|Korea's first car of its own.
hyundai|i20|car|hatch|2008|3995,1775,1505|1050|83|13|170|i|8.5|1.2 petrol|Built in Chennai for the world.
genesis|G80|car|sedan|2016|5005,1925,1465|1850|300|5.9|240|i|57|2.5 turbo|Better trimmed than Germans that cost more.
genesis|GV70|suv|suv|2020|4715,1910,1630|1900|300|6.1|240|i|49|2.5 turbo|Its electric twin does 0 to 100 in 4.2 s.
kgm|Torres|suv|suv|2022|4705,1890,1720|1600|163|11|190|i|28|1.5 turbo|Saved a company.
kgm|Rexton|suv|box|2001|4850,1960,1825|2200|202|11|185|d|40|2.2 diesel|Sold in India too, under Mahindra.
daewoo|Matiz|car|kei|1998|3495,1495,1485|780|51|17|144|i|7|0.8 three|Giugiaro drew it for Fiat. Fiat said no.
daewoo|Nexia|car|aero90|1994|4482,1662,1393|1000|75|12.5|163|i|9|1.5 four|An Opel Kadett's second life, longest in Uzbekistan.
byd|Atto 3|suv|suv|2022|4455,1875,1615|1750|204|7.3|160|e|35|Front motor, 60 kWh|Guitar strings in the doors.
byd|Shark 6|pickup|pickup|2024|5457,1971,1925|2710|436|5.7|160|p|38|1.5 petrol and two motors|Mexico first, then Australia.
yutong|E15|bus|bus|2023|15000,2550,3800|18500|470|-|100|e|450|Rear motor, 621 kWh|A long coach on batteries.
geely|Coolray|suv|suv|2018|4330,1800,1609|1370|174|7.9|190|i|20|1.5 turbo|Philippines, Russia, the Gulf.
geely|EX2 / Xingyuan|ev|hatch|2024|4135,1805,1570|1300|116|10|135|e|10|Rear motor, 40 kWh|China's best-selling car of 2025 by many counts.
lynkco|01|suv|suv|2016|4541,1857,1689|1880|276|8|210|p|45|1.5 plug-in|You could subscribe to it by the month.
lynkco|900|suv|box|2025|5240,1999,1810|2600|720|4.3|210|p|42|2.0 turbo and motors|Swivel chairs inside.
zeekr|009|van|van|2022|5209,2024,1848|2830|544|4.5|190|e|70|Two motors, 116 kWh|A living room at 190.
zeekr|7X|suv|suv|2024|4825,1930,1656|2300|646|3.8|210|e|55|Two motors, 100 kWh, 800 volt|10 to 80 percent in 13 minutes.
denza|D9|van|van|2022|5250,1960,1920|2565|299|9|180|p|48|1.5 and motors|China's best-selling luxury van.
denza|Z9 GT|fast|hatch|2024|5195,1990,1500|2875|952|3.4|240|e|50|Three motors, 100 kWh|Parks by swinging its tail.
fangchengbao|Bao 5|suv|box|2023|4890,1970,1920|2890|687|4.8|180|p|42|1.5 turbo and two motors|1,200 km between stops.
fangchengbao|Tai 7|suv|box|2025|4999,1995,1865|2400|490|4.5|190|p|26|1.5 turbo and motors|A box for families, with a drone on the roof if you like.
yangwangx|x|x|x|0|0,0,0|0|0|0|0|i|0|x|x
xiaomi|YU7|suv|suv|2025|4999,1996,1600|2315|690|3.2|253|e|46|Two motors, 101 kWh|289,000 orders in an hour.
wuling|Bingo|ev|hatch|2023|3950,1708,1580|1125|68|-|100|e|9|Front motor, 32 kWh|A round face for 9,000 dollars.
aito|M9|suv|suv|2023|5230,1999,1800|2670|496|4.9|200|p|66|1.5 turbo and two motors|A projector, a fridge and three screens in the front row.
aito|M7|suv|suv|2022|5020,1945,1760|2450|449|4.8|190|p|35|1.5 turbo and motors|A safety debate, then record orders.
avatr|11|suv|suv|2022|4880,1970,1601|2280|578|4|200|e|42|Two motors, 116 kWh|Drawn in Munich, wired by Huawei.
avatr|12|car|fast|2023|5020,1999,1460|2280|578|3.9|220|e|38|Two motors, 94 kWh|No rear window.
deepal|S07|suv|suv|2023|4750,1930,1625|1950|218|7.5|180|e|28|Rear motor, 67 kWh|Its screen turns towards you like a sunflower.
deepal|SL03|car|fast|2022|4820,1890,1480|1725|258|5.9|170|e|21|Rear motor, 58 kWh|You could once have it with hydrogen.
changan|CS75 Plus|suv|suv|2013|4710,1865,1710|1550|188|8|200|i|18|1.5 turbo|A constant in China's top ten SUVs.
changan|Eado|car|sedan|2012|4785,1840,1440|1400|188|8|200|i|13|1.4 turbo|Around since petrol was normal.
chery|QQ|car|kei|2003|3550,1495,1485|880|52|18|130|i|5|0.8 three|So like a Matiz that General Motors sued.
chery|Tiggo 8|suv|suv|2018|4722,1860,1746|1650|197|8.9|195|i|22|1.6 turbo|China's best-known export.
gwm|Poer|pickup|pickup|2019|5410,1934,1886|2100|163|12|160|d|25|2.0 diesel|Half of China's pickups are Great Walls.
gwm|Ora 03|ev|hatch|2020|4235,1825,1603|1580|171|8.3|160|e|25|Front motor, 48 to 63 kWh|Good Cat, at home.
haval|H6|suv|suv|2011|4703,1886,1730|1600|211|7.6|200|i|18|2.0 turbo|Over four million sold.
haval|Jolion|suv|suv|2020|4472,1841,1619|1400|150|10.5|180|i|18|1.5 turbo|South Africa's and Russia's bargain.
tank|300|suv|box|2020|4760,1930,1903|2110|227|9.5|170|i|28|2.0 turbo|Three locks and round lamps, at half the price.
tank|500|suv|box|2021|5070,1934,1905|2475|360|8.3|180|i|48|3.0 twin-turbo V6|Great Wall built its own V6 for it.
omoda|5|suv|suv|2022|4400,1830,1588|1420|147|10.1|190|i|25|1.6 turbo|Also as the electric E5.
omoda|Jaecoo 7|suv|suv|2023|4500,1865,1680|1800|347|8.5|180|p|35|1.5 plug-in|The British call it the Temu Range Rover, and buy it.
exeed|TXL|suv|suv|2019|4775,1885,1706|1700|197|9.8|200|i|32|1.6 turbo|Moscow's Chinese luxury.
exeed|RX|suv|suv|2022|4781,1920,1671|1800|261|7.5|210|i|38|2.0 turbo|The coupe-like one.
jetour|T2 Traveller|suv|box|2023|4785,2006,1880|1970|254|9|180|i|25|2.0 turbo|The shape Dubai fell for.
jetour|X70|suv|suv|2018|4749,1900,1720|1550|156|11|180|i|15|1.5 turbo|Seven seats for the price of five.
luxeed|S7|car|fast|2023|4971,1963,1477|2300|496|3.3|210|e|32|Two motors, 100 kWh|A saloon with a hatch and Huawei's brain.
luxeed|R7|suv|suv|2024|4956,1981,1634|2300|496|3.9|202|e|35|Two motors, 100 kWh|The one that sold.
maextro|x|x|x|0|0,0,0|0|0|0|0|i|0|x|x
mg|MG4|ev|hatch|2022|4287,1836,1504|1655|204|7.9|160|e|33|Rear motor, 64 kWh|Europe's lesson in value.
mg|MGB|icon|roadster|1962|3890,1520,1250|920|95|11.5|170|i|2.7|1.8 four|Half a million afternoons in the sun.
mg|Windsor|ev|van|2024|4295,1850,1677|1650|136|-|150|e|16|Front motor, 38 to 53 kWh|India's best-selling electric car of 2025. You can rent the battery.
roewe|RX5|suv|suv|2016|4655,1890,1664|1500|188|8.5|200|i|16|1.5 turbo|Alibaba's software, in 2016.
roewe|i5|car|sedan|2018|4601,1818,1489|1200|118|11.8|180|i|10|1.5 petrol|Ethiopia's best seller in 2025, of all places.
maxus|T90 EV|pickup|pickup|2022|5365,1900,1809|2300|204|-|130|e|50|Rear motor, 89 kWh|Europe's first electric pickup.
maxus|V80|van|van|2011|5700,1998,2345|2100|136|-|150|d|22|2.5 diesel|Birmingham's LDV, reborn in Wuxi.
foton|Auman EST|truck|t_tractor|2016|6000,2500,3900|8800|510|-|100|d|60|11.8 Cummins diesel|Developed with Daimler and Cummins.
foton|Tunland|pickup|pickup|2011|5310,1880,1870|2000|163|13|160|d|22|2.0 diesel|From Bogotá to Nairobi.
shacman|X3000|truck|t_tractor|2015|6800,2490,3700|8800|430|-|100|d|45|11.6 diesel|Along the Silk Road, both ways.
shacman|F3000|truck|t_tipper|2009|8500,2490,3450|13000|380|-|85|d|50|10.8 diesel|Quarries of Africa.
sinotruk|Howo A7|truck|t_tractor|2008|6900,2496,3850|8800|420|-|102|d|45|11.6 diesel|Blue and white on every African highway.
kinglong|Apolong|bus|pod|2018|4330,2000,2715|2500|40|-|40|e|200|Motor, no driver|A driverless pod with Baidu's software.
kinglong|XMQ6130|bus|bus|2010|12990,2550,3830|13500|400|-|110|d|150|8.9 diesel|Pilgrims to Mecca, students to school.
hongqi|H9|car|sedan|2020|5137,1904,1493|1920|283|7.8|230|i|45|3.0 supercharged V6|A red line runs from nose to tail.
hongqi|CA770|icon|sedan|1966|5980,1990,1640|2730|220|-|160|i|-|5.7 V8|Nixon rode in one in 1972.
faw|Jiefang J7|truck|t_tractor|2018|6900,2500,3950|8800|560|-|100|d|70|13 diesel|The liberation, seventh edition.
faw|Bestune Pony|ev|kei|2024|3000,1510,1630|700|27|-|100|e|4|Rear motor, 17 kWh|About 4,000 dollars.
voyah|Dream|van|van|2022|5315,1985,1800|2540|435|5.9|200|e|50|Two motors, 108 kWh|A van fit for a diplomat.
voyah|Free|suv|suv|2021|4905,1950,1645|2300|490|4.8|200|p|45|1.5 generator and two motors|Even sold in Norway.
arcfox|Alpha S|car|fast|2021|4930,1940,1599|2200|644|3.5|180|e|40|Two motors, 94 kWh|Among the first with Huawei's driver.
arcfox|Beijing BJ40|suv|box|2013|4790,1940,1929|2000|245|9.8|170|i|25|2.0 turbo|Beijing Jeep's memory.
aion|S|car|sedan|2019|4863,1890,1515|1660|204|7.6|160|e|20|Front motor, 60 kWh|The electric taxi of Guangzhou.
aion|Hyptec SSR|fast|hyper|2023|4538,1988,1238|1850|1225|1.9|250|e|180|Three motors, 75 kWh|China's first series-built supercar.
gacmotor|GS8|suv|suv|2016|4980,1950,1780|1990|252|8.6|200|i|28|2.0 turbo|Family size.
gacmotor|M8|van|van|2017|5212,1893,1823|2000|252|9|190|i|35|2.0 turbo|Rival to the Buick GL8.
jac|Maextro S800|car|sedan|2025|5480,2000,1536|2700|852|4.3|210|p|100|1.5 generator and three motors|Built with Huawei, with a starry roof, for a tenth of a Phantom's price at home.
jac|T8|pickup|pickup|2018|5325,1880,1830|1900|136|13|160|d|18|2.0 diesel|Latin America's budget truck.
leapmotor|T03|ev|kei|2020|3620,1652,1577|1175|95|12.7|130|e|20|Front motor, 37 kWh|Stellantis sells it in Europe.
leapmotor|C10|suv|suv|2024|4739,1900,1680|1980|218|7.5|170|e|38|Rear motor, 70 kWh|Built with 65 percent home-made parts.
liauto|L9|suv|suv|2022|5218,1998,1800|2520|449|5.3|180|p|60|1.5 generator and two motors|A sofa, a fridge, a cinema and 1,300 km.
liauto|Mega|van|van|2024|5350,1965,1850|2790|544|5.5|180|e|75|Two motors, 102.7 kWh|A bullet train for the school run.
nio|ET7|car|fast|2022|5101,1987,1509|2379|653|3.8|200|e|60|Two motors, 100 kWh|Swap the battery in three minutes. Its boss drove 1,044 km on a 150 kWh pack.
nio|Firefly|ev|hatch|2025|4003,1781,1557|1490|143|8.1|150|e|17|Rear motor, 42 kWh|Three little round lamps on each side.
nio|EP9|fast|hyper|2016|4888,2230,1150|1735|1360|2.7|313|e|1500|Four motors|Lap record at the Nürburgring in 2017.
xpeng|G6|suv|suv|2023|4753,1920,1650|2025|286|6.6|200|e|40|Rear motor, 88 kWh|Charges as fast as cars at twice the price.
xpeng|Mona M03|car|fast|2024|4780,1896,1445|1650|218|7.4|155|e|17|Front motor, 62 kWh|The car that turned XPeng round.
yadea|DM6|scoot|b_scooter|2022|1900,0,1120|100|4|-|60|e|1.2|1.5 kWh|One of some thirteen million a year.
yadea|Velax|scoot|b_scooter|2024|1950,0,1130|110|9|-|85|e|3|2.9 kWh|For Europe.
niu|NQi Sport|scoot|b_scooter|2016|1800,0,1140|98|3|-|45|e|3|2.1 kWh|A Bosch motor and a phone signal.
niu|RQi|moto|b_naked|2023|1990,0,1070|178|24|-|110|e|8|7.2 kWh|Its first motorcycle.
cfmoto|450SR|moto|b_sport|2022|1990,0,1130|168|47|5.5|190|i|6|0.45 twin|Sounds like a V-twin, by crank angle.
cfmoto|800MT|moto|b_adv|2021|2234,0,1277|231|91|4|200|i|10|0.8 twin by KTM|KTM's engine without KTM's bill.
neta|V|ev|kei|2020|4070,1690,1540|1150|95|-|120|e|11|Front motor, 38 kWh|Thailand's early favourite.
neta|S|car|fast|2022|4980,1980,1450|1990|462|3.9|185|e|28|Two motors, 85 kWh|A fine car from a company with no cash.
hindustan|Contessa|car|boxy70|1984|4591,1699,1377|1210|76|-|150|i|6|1.8 Isuzu four|India's muscle car, from a Vauxhall Victor.
tata|Harrier EV|ev|suv|2025|4607,2132,1740|2200|396|6.3|180|e|26|Two motors, 75 kWh|India's first home-grown electric SUV with four driven wheels.
tata|Indica|car|hatch|1998|3675,1665,1485|995|53|-|140|d|6|1.4 diesel|More car per car. The first one India designed itself.
tata|Punch|suv|hatch|2021|3827,1742,1615|1000|88|13|150|i|7|1.2 petrol|India's best-selling car in 2024.
mahindra|XEV 9e|ev|suv|2025|4789,1907,1694|2100|282|6.8|200|e|26|Rear motor, 79 kWh|Three screens in a row and a coupe roof.
mahindra|Bolero|suv|box|2000|3995,1745,1880|1615|76|-|125|d|11|1.5 diesel|Rural India's uniform.
hero|Vida V2|scoot|b_scooter|2022|1886,0,1115|125|8|-|90|e|1.2|3.9 kWh, two removable packs|Hero's electric half.
hero|Xpulse 210|moto|b_adv|2025|2254,0,1322|168|25|-|130|i|2|0.21 single|The cheapest way to get lost properly.
bajaj|Freedom 125|moto|b_commuter|2024|1997,0,1086|149|9|-|93|i|1.1|0.125 single, CNG and petrol|The world's first motorcycle to run on compressed gas.
tvs|Apache RTR 160|moto|b_naked|2006|2085,0,1105|138|16|-|114|i|1.4|0.16 single|Racing in the genes, says the tank.
tvs|iQube|scoot|b_scooter|2020|1805,0,1140|118|6|-|82|e|1.2|3.5 kWh|India's best-selling electric scooter of 2025.
tvs|Jupiter|scoot|b_scooter|2013|1848,0,1158|106|8|-|82|i|0.9|0.11 single|The Activa's only real rival.
royalenfield|Himalayan 450|moto|b_adv|2016|2245,0,1316|196|40|6.5|150|i|3.4|0.45 single|Tested where it is named.
royalenfield|Interceptor 650|moto|b_naked|2018|2122,0,1165|202|47|6.4|170|i|3.6|0.65 twin|Two cylinders again after half a century.
ola|S1 Pro|scoot|b_scooter|2021|1861,0,1155|125|15|-|120|e|1.5|4 kWh|The future was in a hurry.
ola|Roadster|moto|b_naked|2025|2050,0,1100|125|15|-|118|e|1.2|Up to 9.1 kWh|Ola's motorcycle, with its own cells.
ather|Rizta|scoot|b_scooter|2024|1850,0,1140|119|6|-|80|e|1.3|3.7 kWh|The family one. It doubled Ather's sales.
ashok|Comet|truck|t_rigid|1954|7000,2400,2600|5000|110|-|80|d|10|6 diesel|Built half of India's dams, by load.
ashok|AVTR|truck|t_tipper|2020|8800,2500,3100|11000|250|-|80|d|45|5.7 diesel|A truck from a menu.
ashok|Viking|bus|bus|1970|11000,2500,3200|9500|160|-|85|d|40|5.8 diesel|State transport, window seat, elbow out.
iaultra|F77|moto|b_sport|2022|2085,0,1100|207|40|7.7|155|e|3.5|10.3 kWh|Aircraft thinking, Bengaluru traffic.
iaultra|Tesseract|scoot|b_scooter|2025|1900,0,1150|125|20|-|125|e|1.7|Up to 6 kWh|Radar on a scooter.
force|Traveller|van|van|1987|5820,1900,2550|2700|115|-|110|d|18|2.6 diesel|Ambulance, wedding party, pilgrimage.
force|Gurkha|suv|box|2008|3965,1865,2080|2100|140|-|140|d|20|2.6 diesel by Mercedes|With a snorkel and a straight face.
eicher|Pro 3015|truck|t_rigid|2013|8500,2300,2700|5500|160|-|90|d|28|3.8 diesel|Middleweight of the highways.
eicher|Skyline Pro|bus|bus|2008|10000,2400,3100|8000|135|-|80|d|30|3.8 diesel|School run, Indian size.
bharatbenz|1217|truck|t_rigid|2012|7500,2300,2700|4800|170|-|90|d|30|3.9 diesel|German manners at Indian prices.
bharatbenz|5528|truck|t_tractor|2017|6000,2490,3000|7500|281|-|80|d|42|7.2 diesel|Fifty-five tonnes a day.
premier|Padmini|icon|boxy70|1964|3930,1460,1468|895|40|-|125|i|1.5|1.1 four|Bombay in black and yellow.
premier|118NE|car|boxy70|1985|4300,1620,1400|1000|52|-|140|i|3|1.2 Nissan four|A Fiat 124 with an A/C button.
suzuki|Omni|van|van|1984|3370,1410,1640|785|34|-|110|i|3|0.8 three|Ambulance, taxi and every film villain's getaway.
revolt|RV400|moto|b_naked|2019|2140,0,1080|108|6.7|-|85|e|1.6|3.2 kWh|You can choose its engine sound on your phone.
revolt|RV1|moto|b_commuter|2024|2000,0,1050|110|3.7|-|70|e|1|2.2 kWh|For deliveries.
proton|Saga|car|sedan|1985|4331,1689,1491|1035|95|13.1|160|i|9|1.3 petrol|Malaysia's first car, then a joke, then a comeback.
proton|e.MAS 7|ev|suv|2024|4615,1901,1670|1715|218|6.9|175|e|25|Front motor, 60 kWh|Malaysia's best-selling electric car in 2025.
perodua|Myvi|car|hatch|2005|3895,1735,1515|1000|102|10.7|180|i|11|1.5 petrol|Students call it the king of the road.
vinfast|VF 8|suv|suv|2022|4750,1934,1667|2500|402|5.5|200|e|46|Two motors, 88 kWh|Reached California by ship in 2022.
vinfast|Limo Green|ev|van|2025|4740,1872,1728|1900|201|-|140|e|28|Front motor, 60 kWh|Hanoi's electric taxi.
luxgen|n7|ev|suv|2024|4695,1895,1695|1950|230|8|180|e|31|Rear motor, 58 kWh|Foxconn, maker of iPhones, made this.
luxgen|U6|suv|suv|2013|4625,1825,1620|1500|202|8.5|200|i|25|1.8 turbo|Taiwan's own SUV.
gogoro|VIVA|scoot|b_scooter|2019|1730,0,1050|80|4|-|65|e|1.8|One or two swapped packs|Six seconds and you're full.
gogoro|Pulse|scoot|b_scooter|2024|1900,0,1150|130|12|3|110|e|3.7|Two swapped packs|The quick one.
kymco|Agility 125|scoot|b_scooter|2005|1960,0,1140|122|9|-|95|i|2.5|0.125 single|Everywhere in Spain.
kymco|AK 550|scoot|b_scooter|2017|2165,0,1400|226|51|6|165|i|10|0.55 twin|A scooter with a motorcycle's heart.
sym|Jet 14|scoot|b_scooter|2017|1990,0,1100|118|10|-|95|i|2.5|0.125 single|City basics.
sym|Attila|scoot|b_scooter|1999|1800,0,1115|105|9|-|90|i|1.5|0.125 single|Vietnam's Elizabeth came from it.
iran|Paykan|icon|boxy70|1967|4343,1613,1422|920|68|17|145|i|2|1.6 four|Two million arrows, which is what the name means.
iran|Samand|car|sedan|2001|4502,1720,1460|1220|100|13|185|i|8|1.7 four|Iran's own body on Peugeot parts.
saipa|Pride|car|hatch|1993|3565,1605,1455|850|63|13.5|160|i|4|1.3 four|A Kia, once a Ford, always a Mazda.
saipa|Shahin|car|sedan|2020|4400,1755,1470|1200|110|13|180|i|8|1.5 turbo|The falcon.
uzauto|Damas|van|van|1996|3485,1400,1920|810|38|-|110|i|7|0.8 three|A Suzuki van from 1985 that Tashkent will not give up.
uzauto|Onix|car|sedan|2023|4474,1730,1471|1080|132|10|190|i|15|1.2 turbo|Built in Asaka.
ceer|Saloon concept|ev|fast|2026|4900,1950,1480|2100|300|5.5|200|e|50|Electric|Expected first car. Details may change.
ceer|SUV concept|ev|suv|2026|4800,1950,1650|2200|300|6|190|e|55|Electric|Expected to follow it.
wmotors|Lykan HyperSport|fast|hyper|2013|4480,1944,1170|1380|780|2.8|395|r|3400|3.7 twin-turbo flat six by Ruf|Seven made, one thrown between towers in a film.
wmotors|Fenyr SuperSport|fast|hyper|2017|4684,2004,1199|1350|800|2.8|400|r|1400|3.8 twin-turbo flat six|Named after a wolf.
innoson|G5|suv|suv|2017|4760,1900,1800|1800|158|12|180|i|30|2.0 petrol|Nigeria's own SUV.
innoson|Fox|car|sedan|2014|4500,1700,1480|1200|110|12.5|170|i|15|1.5 petrol|The people's one.
kantanka|Onantefo|suv|suv|2015|4650,1850,1750|1700|130|13|170|i|25|2.0 petrol|The horn button is a wooden drum, on show cars.
kantanka|Omama|pickup|pickup|2015|5200,1830,1800|1900|130|14|160|d|25|2.5 diesel|Ghana's police drive some.
mobius|II|suv|box|2014|3830,1870,1900|1300|107|-|130|i|13|1.8 petrol|No carpets, on purpose.
mobius|III|suv|box|2021|4645,1900,1860|1900|204|-|160|i|38|2.0 turbo|A Chinese off-roader with Kenyan plans.
kiira|EV Smack|ev|sedan|2014|4500,1800,1500|1700|204|-|180|h|-|Hybrid prototype|Uganda's university car.
kiira|Kayoola EVS|bus|bus|2020|12000,2550,3300|13000|330|-|80|e|300|Rear motor, 300 kWh|Kampala's electric city bus.
neomotors|Neo|suv|suv|2023|4000,1750,1600|1200|100|13|160|i|17|1.6 petrol|Morocco's first.
neomotors|Neo 2|suv|suv|2025|4100,1770,1620|1250|110|12.5|165|i|18|1.6 petrol|A planned second model. Few details are public.
wallyscar|Izis|car|roadster|2008|3420,1660,1550|800|75|-|140|i|12|1.4 petrol|Sun, sand, no doors.
wallyscar|Iris|suv|box|2018|3820,1700,1700|1050|82|-|150|i|14|1.2 petrol|With doors.
newflyer|Xcelsior CHARGE|bus|bus|2017|12500,2590,3300|15000|300|-|100|e|900|Rear motor, up to 520 kWh|New York, Los Angeles, Vancouver.
newflyer|Xcelsior hydrogen|bus|bus|2018|12500,2590,3400|15500|300|-|100|f|1300|100 kW fuel cell|560 km between fills.
brp|Spyder|three|b_cruiser|2007|2820,0,1480|464|115|5|200|i|22|1.3 three|Two wheels in front, one behind and a grin on top. Torque draws it with one front wheel.
brp|Pulse|moto|b_naked|2024|1950,0,1050|177|47|3.8|130|e|14|8.9 kWh|From snow to city.
marcopolo|Paradiso|bus|bus|1984|14000,2600,4100|18000|450|-|110|d|300|13 diesel|Rio to São Paulo, asleep.
marcopolo|Attivi|bus|bus|2022|12800,2550,3300|13500|340|-|80|e|500|Rear motor, 396 kWh|Brazil's own electric bus.
volkswagentrucks|Constellation|truck|t_tractor|2005|6400,2500,3300|7500|330|-|100|d|80|9 diesel|Brazil's best seller for years.
volkswagentrucks|e-Delivery|truck|t_rigid|2021|6400,2200,2600|3900|300|-|100|e|120|Rear motor, 105 to 210 kWh|Beer goes out quietly in São Paulo.
troller|T4|suv|box|1996|4085,1874,1960|2100|200|10.6|160|d|35|3.2 diesel|Dunes of Ceará.
troller|Pantanal|pickup|pickup|2006|4900,1850,1900|2200|163|-|150|d|30|3.0 diesel|77 were made, then bought back.
vuhl|05|fast|roadster|2013|3718,1876,1120|695|285|3.7|245|r|100|2.0 turbo|Two brothers, one tub and Mexico's own track car.
vuhl|05RR|fast|roadster|2017|3718,1876,1120|660|385|2.7|254|r|130|2.3 turbo|583 hp per tonne.
holden|FJ|icon|fifties|1953|4370,1700,1570|1010|60|-|130|i|2|2.2 straight six|Australia's own car, dressed by Buick.
holden|Commodore SS|car|sedan|1978|4964,1898,1471|1780|408|4.9|250|i|40|6.2 V8|Ford or Holden? Families split over it.
holden|Ute|pickup|pickup|1951|5083,1899,1477|1750|408|5|250|i|38|6.2 V8|A sports car that carries hay.
formula|Safety car|fast|coupe|1996|4720,1990,1290|1635|730|3.2|325|i|325|4.0 twin-turbo V8|The slowest car on the track, driven flat out.
`);
for(const v of VX){if(v.shape==='roadster'&&v.id!=='wallyscar_izis')v.shape='spider';if(v.shape==='hyper'&&v.yr<1980)v.shape='mid60';else if(v.shape==='hyper'&&v.yr<2003)v.shape='mid90';if(/slingshot|super_3/.test(v.id))v.one=1;if(v.id==='mg_mgb')v.cc='GB';if(v.id==='belaz_75710')v.dl=[8600,3300,3400];if(v.id==='belaz_7540')v.dl=[7400,2900,3300];}
VEH.push(...VX);
