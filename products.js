const products = {
  'dcjr-engines': [
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'Dodge / Chrysler / Jeep / Ram 2003–2008 (No MDS)',price:3199,msrp:3599,specs:['EZD Block','No MDS','Fits: Durango, 300C, Magnum']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'RAM 1500 / 2500 2004–2008 Trucks (No MDS)',price:3199,msrp:3599,specs:['Truck Block','No MDS','Fits: RAM 1500 2500']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'Dodge / Chrysler 2009–2012 (EZD/HD)',price:3499,msrp:3999,specs:['EZD Block','High-Output','Fits: 300C, Charger, Challenger']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'Dodge / Chrysler 2009–2012 w/MDS + VCT',price:3699,msrp:4200,specs:['EZH Block','MDS + VCT','Fits: Charger, Challenger, 300C']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'Charger / Challenger / 300C 2009–2018',price:3299,msrp:3750,specs:['No MDS','Fits: Charger R/T, Challenger R/T']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'RAM 1500 2010–2012 w/MDS + VVT',price:4099,msrp:4647,specs:['MDS + VVT','Fits: RAM 1500 Crew, Quad Cab']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'RAM 1500 2013–2017 w/MDS + VVT',price:3699,msrp:4197,specs:['MDS + VVT','Fits: RAM 1500 all cabs']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'RAM 2500 / 3500 2013–2017',price:3699,msrp:4199,specs:['HD Block','No MDS','Fits: RAM 2500 3500 HD']},
    {imgKey:'v8ohv',tag:'HEMI',name:'5.7L HEMI Engine',fits:'Jeep Grand Cherokee 2013–2015',price:3499,msrp:3957,specs:['Jeep Block','MDS Available','Fits: WK2 Grand Cherokee']},
    {imgKey:'v6na',tag:'3.6L',name:'3.6L Pentastar V6 Engine',fits:'Dodge / Chrysler / Jeep / Ram 2011–2020',price:2499,msrp:2899,specs:['Pentastar ERB','Variable Valve Timing','Fits: most DCJR platforms']},
    {imgKey:'v8ohv',tag:'6.4L',name:'6.4L HEMI Engine',fits:'Dodge / Chrysler / Ram SRT 2011–2018',price:5499,msrp:6399,specs:['Apache Block','SRT Spec','Fits: 300 SRT, Charger SRT, RAM HD']},
    {imgKey:'v8ohv',tag:'5.2L',name:'5.2L Magnum V8 Engine',fits:'Dodge / Chrysler / Jeep 1992–2003',price:1999,msrp:2399,specs:['Magnum Block','OHV V8','Fits: Dakota, Durango, Ram, Wrangler']},
    {imgKey:'v8sohc',tag:'4.7L',name:'4.7L PowerTech V8 Engine',fits:'Jeep Grand Cherokee / Dakota / Ram 1999–2009',price:2099,msrp:2499,specs:['PowerTech Block','OHV V8','Fits: WJ/WK Grand Cherokee, Dakota, Ram 1500']},
    {imgKey:'i6diesel',tag:'5.9L',name:'5.9L Cummins Diesel Engine',fits:'RAM 2500 / 3500 Diesel 1989–2002',price:4499,msrp:5199,specs:['12-Valve / 24-Valve','Inline 6 Diesel','Fits: Ram 2500 3500 Cummins equipped']},
    {imgKey:'i6diesel',tag:'6.7L',name:'6.7L Cummins Diesel Engine',fits:'RAM 2500 / 3500 Diesel 2007–2018',price:5299,msrp:6099,specs:['High Output Option','Common Rail Diesel','Fits: Ram HD Cummins 6.7L']},
    {imgKey:'v8ohv',tag:'6.1L',name:'6.1L HEMI SRT8 Engine',fits:'Dodge / Chrysler SRT8 2005–2010',price:5799,msrp:6699,specs:['Apache Block','SRT8 Spec','Fits: 300C SRT8, Charger SRT8, Magnum SRT8']},
    {imgKey:'v6na',tag:'3.2L',name:'3.2L Pentastar V6 Engine',fits:'Jeep Cherokee (KL) 2014–2017',price:2299,msrp:2699,specs:['Pentastar ERF','Aluminum Block','Fits: Jeep Cherokee KL 3.2L AWD']},
    {imgKey:'i4',tag:'2.4L',name:'2.4L Tigershark I4 Engine',fits:'Dodge Dart / Chrysler 200 / Jeep Cherokee 2013–2017',price:1799,msrp:2099,specs:['DOHC Inline-4','MultiAir VVT','Fits: Dart GT, 200 2.4L, Cherokee 2.4L']},
    {imgKey:'v6diesel',tag:'3.0L ED',name:'3.0L EcoDiesel V6 Engine',fits:'Jeep Grand Cherokee / Ram 1500 2014–2020',price:3999,msrp:4699,specs:['VM Motori Diesel','Twin Turbo','Fits: Grand Cherokee EcoDiesel, Ram 1500 EcoDiesel']},
    {imgKey:'i4turbo',tag:'2.0L',name:'2.0L Hurricane I4 Engine',fits:'Jeep Wrangler / Gladiator / Cherokee 2022+',price:2999,msrp:3499,specs:['Turbo Inline-4','High Output Option','Fits: JL Wrangler, JT Gladiator 2022+']},
  ],
  'dcjr-trans': [
    {imgKey:'rwd',tag:'4-Speed',name:'45RFE Transmission',fits:'Jeep / Dodge 4WD 1999–2007',price:1699,msrp:1999,specs:['4-Speed Auto','4WD','Fits: Grand Cherokee WJ/WK, Dakota, Ram 1500']},
    {imgKey:'rwd',tag:'5-Speed',name:'545RFE Transmission',fits:'Ram 1500 / 2500 / 3500 2005–2012',price:2199,msrp:2599,specs:['5-Speed Auto','4WD','Fits: RAM 1500 2500 3500 HEMI']},
    {imgKey:'rwd',tag:'5-Speed',name:'545RFE Transmission',fits:'Dodge Durango / Jeep Grand Cherokee 2004–2010',price:2099,msrp:2499,specs:['5-Speed Auto','RWD/4WD','Fits: Durango HEMI, Grand Cherokee HEMI']},
    {imgKey:'transhd',tag:'6-Speed',name:'68RFE Transmission',fits:'RAM 2500 / 3500 Diesel 4WD 2007–2010',price:3999,msrp:4483,specs:['6-Speed Auto','4WD','Fits: Cummins 6.7L 68RFE equipped']},
    {imgKey:'transhd',tag:'6-Speed',name:'68RFE Transmission',fits:'RAM 2500 / 3500 Diesel 4WD 2019–2024',price:3999,msrp:4799,specs:['6-Speed Auto Updated','4WD','Fits: 2019+ Cummins-equipped RAM HD']},
    {imgKey:'rwd',tag:'8-Speed',name:'8HP70 / 845RE Transmission',fits:'Dodge / Chrysler / Ram 2013–2020',price:3499,msrp:3999,specs:['8-Speed Auto','RWD/AWD','Fits: Charger, Challenger, 300, RAM 1500']},
    {imgKey:'fwd',tag:'6-Speed',name:'62TE Transmission',fits:'Chrysler FWD Minivan 2007–2018',price:1799,msrp:2199,specs:['6-Speed Auto','FWD','Fits: Town & Country, Grand Caravan, 200']},
    {imgKey:'rwd',tag:'5-Speed',name:'NAG1 / W5A580 Transmission',fits:'Chrysler / Dodge / Jeep 2004–2010',price:1999,msrp:2399,specs:['Mercedes-Chrysler 5-Speed','RWD','Fits: Crossfire, 300C, Charger, Commander SRT']},
    {imgKey:'rwd',tag:'4-Speed',name:'42RLE Transmission',fits:'Jeep Wrangler / Liberty / Cherokee 4WD 2002–2012',price:1499,msrp:1799,specs:['4-Speed Auto','4WD','Fits: TJ/JK Wrangler, KJ Liberty, KJ Cherokee']},
    {imgKey:'transhd',tag:'4-Speed',name:'48RE Transmission',fits:'RAM 2500 / 3500 Diesel 4WD 2003–2007',price:2299,msrp:2699,specs:['4-Speed Auto','4WD','Fits: 5.9L Cummins 48RE equipped']},
    {imgKey:'rwd',tag:'4-Speed',name:'46RE / A518 Transmission',fits:'RAM 1500 / 2500 / B-Van 1993–2002',price:1599,msrp:1899,specs:['4-Speed Auto','RWD/4WD','Fits: Ram 1500 2500 5.2L 5.9L Magnum']},
    {imgKey:'fwd',tag:'4-Speed',name:'A606 / 42LE Transmission',fits:'Chrysler Minivan FWD 1993–1996',price:1299,msrp:1599,specs:['4-Speed Auto','FWD Transaxle','Fits: Town & Country, Caravan, Voyager']},
    {imgKey:'fwd',tag:'9-Speed',name:'948TE / ZF 9HP48 Transmission',fits:'Jeep Cherokee (KL) FWD/AWD 2014–2018',price:2499,msrp:2899,specs:['9-Speed Auto','FWD/AWD','Fits: Jeep Cherokee KL 2014–2018']},
    {imgKey:'rwd',tag:'8-Speed',name:'850RE / 8HP45 Transmission',fits:'Dodge / Chrysler / Jeep 2014–2020',price:2799,msrp:3199,specs:['ZF 8-Speed','RWD/AWD','Fits: 200, Durango, Compass, Grand Cherokee 3.2L']},
    {imgKey:'rwd',tag:'3-Speed',name:'42RE / A500 Transmission',fits:'Dodge / Jeep 4WD 1990–2003',price:1299,msrp:1549,specs:['3+OD Speed Auto','4WD','Fits: TJ Wrangler, XJ Cherokee, Ram 2500 3.9L 5.2L']},
    {imgKey:'fwd',tag:'4-Speed',name:'41TE / Ultradrive Transmission',fits:'Chrysler / Dodge FWD 1989–2006',price:1099,msrp:1299,specs:['4-Speed Auto','FWD Transaxle','Fits: Town & Country, Caravan, Intrepid, Sebring']},
    {imgKey:'rwd',tag:'Classic',name:'A727 / TorqueFlite 36RH Transmission',fits:'Dodge / Chrysler RWD 1962–1993',price:1199,msrp:1449,specs:['3-Speed Auto','Heavy Duty','Fits: B-Body, Trucks, Motorhomes, Classic Mopars']},
    {imgKey:'rwd',tag:'4-Speed',name:'30RH / 32RH Transmission',fits:'Jeep Wrangler YJ / TJ / Cherokee 1987–2002',price:1099,msrp:1299,specs:['3+OD Speed Auto','4WD','Fits: YJ/TJ Wrangler, XJ Cherokee, ZJ Grand Cherokee']},
    {imgKey:'rwd',tag:'4-Speed',name:'W5A380 / NAG1 Compact Transmission',fits:'Jeep Liberty / Cherokee / Crossfire 2002–2007',price:1799,msrp:2099,specs:['5-Speed Auto','RWD/4WD','Fits: KJ Liberty, WK Cherokee, Crossfire 3.2L']},
    {imgKey:'rwd',tag:'8-Speed',name:'835RE / ZF 8HP35 Transmission',fits:'Chrysler / Jeep Small Platform 2013–2018',price:2399,msrp:2799,specs:['ZF 8-Speed Compact','RWD','Fits: Jeep Compass, Renegade, Chrysler 200 RWD']},
  ],
  'ford-engines': [
    {imgKey:'v8dohc',tag:'5.0L',name:'5.0L Coyote V8 Engine',fits:'Ford F-150 / Mustang GT 2011–2023',price:3999,msrp:4699,specs:['Ti-VCT DOHC','High-Revving','Fits: F-150 5.0L, Mustang GT 5.0'],ford:true},
    {imgKey:'v6turbo',tag:'3.5L EB',name:'3.5L EcoBoost V6 Engine',fits:'Ford F-150 / Transit / Flex 2011–2016',price:3499,msrp:4099,specs:['Twin Turbo','Gen 1 EcoBoost','Fits: F-150 EcoBoost, Transit, Flex EcoBoost'],ford:true},
    {imgKey:'v6turbo',tag:'3.5L EB',name:'3.5L EcoBoost Gen 2 V6 Engine',fits:'Ford F-150 / Expedition 2017+',price:3899,msrp:4599,specs:['Twin Turbo','Port+Direct Inject','Fits: F-150 EcoBoost 2017+, Expedition, Navigator'],ford:true},
    {imgKey:'v8sohc',tag:'5.4L',name:'5.4L Triton 3V V8 Engine',fits:'Ford F-150 / Expedition / F-250 2004–2010',price:2799,msrp:3299,specs:['3-Valve SOHC','VCT Ready','Fits: F-150, Expedition, F-250 5.4L'],ford:true},
    {imgKey:'v8diesel',tag:'6.7L PS',name:'6.7L Power Stroke Diesel Engine',fits:'Ford F-250 / F-350 / F-450 2011–2016',price:5999,msrp:6999,specs:['Compound Turbo','V8 Diesel','Fits: Super Duty 6.7L Powerstroke'],ford:true},
    {imgKey:'v8sohc',tag:'6.2L',name:'6.2L Boss V8 Engine',fits:'Ford F-250 / F-350 / SVT Raptor 2011–2016',price:3699,msrp:4299,specs:['2-Valve SOHC','Boss Block','Fits: F-250 F-350 6.2L, Raptor, F-150 SVT'],ford:true},
    {imgKey:'v8sohc',tag:'4.6L',name:'4.6L Modular 3V V8 Engine',fits:'Ford F-150 / Mustang GT / Crown Vic 2005–2010',price:2299,msrp:2699,specs:['3-Valve SOHC','VCT','Fits: F-150, Mustang GT, Crown Vic Police'],ford:true},
    {imgKey:'v10',tag:'6.8L',name:'6.8L Triton V10 Engine',fits:'Ford F-250 / F-350 / Excursion 1999–2010',price:3199,msrp:3699,specs:['2-Valve SOHC','V10','Fits: F-250 F-350 V10, Excursion, E-Series'],ford:true},
    {imgKey:'v6turbo',tag:'2.7L EB',name:'2.7L EcoBoost V6 Engine',fits:'Ford F-150 / Edge ST / Lincoln MKX 2015–2022',price:2999,msrp:3499,specs:['Twin Turbo','CompactBoost','Fits: F-150 2.7L EcoBoost, Edge ST'],ford:true},
    {imgKey:'v8sohc',tag:'5.4L',name:'5.4L Triton 2V V8 Engine',fits:'Ford F-150 / Expedition / Navigator 1997–2004',price:2199,msrp:2599,specs:['2-Valve SOHC','Gen 1 Triton','Fits: F-150, F-250 5.4L, Expedition, Navigator'],ford:true},
    {imgKey:'i4turbo',tag:'2.3L EB',name:'2.3L EcoBoost I4 Engine',fits:'Ford Mustang EcoBoost / Ranger / Explorer 2015–2023',price:2499,msrp:2899,specs:['Turbo Inline-4','Direct Inject','Fits: Mustang EcoBoost, Ranger, Explorer 2.3L'],ford:true},
    {imgKey:'v6na',tag:'3.7L',name:'3.7L Cyclone V6 Engine',fits:'Ford F-150 / Mustang V6 / Edge 2011–2016',price:2099,msrp:2499,specs:['Ti-VCT DOHC','Naturally Aspirated','Fits: F-150 3.7L, Mustang V6, Edge, Flex'],ford:true},
    {imgKey:'v8sohc',tag:'4.6L',name:'4.6L Modular 2V V8 Engine',fits:'Ford F-150 / Crown Victoria / E-Series 1996–2004',price:1999,msrp:2399,specs:['2-Valve SOHC','Gen 1 Modular','Fits: F-150 4.6L, Crown Vic, Expedition, E-150'],ford:true},
    {imgKey:'v8diesel',tag:'6.0L PS',name:'6.0L Power Stroke Diesel Engine',fits:'Ford F-250 / F-350 / Excursion 2003–2007',price:4299,msrp:4999,specs:['Navistar Diesel','VGT Turbo','Fits: Super Duty 6.0L Powerstroke, E-350'],ford:true},
    {imgKey:'v8diesel',tag:'6.4L PS',name:'6.4L Power Stroke Diesel Engine',fits:'Ford F-250 / F-350 / F-450 2008–2010',price:5499,msrp:6399,specs:['Twin Turbo Diesel','Bulletproofed','Fits: Super Duty 6.4L Powerstroke'],ford:true},
    {imgKey:'v6na',tag:'4.0L',name:'4.0L SOHC V6 Engine',fits:'Ford Explorer / Sport Trac / Ranger 2002–2010',price:1799,msrp:2099,specs:['SOHC V6','OHV V6','Fits: Explorer 4.0L SOHC, Sport Trac, Ranger'],ford:true},
    {imgKey:'v8ohv',tag:'5.0L HO',name:'5.0L Windsor V8 Engine',fits:'Ford F-150 / Bronco / Mustang 1987–1996',price:1799,msrp:2099,specs:['HO 302 Block','OHV V8','Fits: F-150 5.0L, Bronco, Mustang LX 5.0'],ford:true},
    {imgKey:'v6diesel',tag:'3.0L PS',name:'3.0L Power Stroke Diesel Engine',fits:'Ford F-150 / Ranger Diesel 2018–2023',price:3999,msrp:4599,specs:['V6 Diesel','Bi-Turbo','Fits: F-150 3.0L Diesel, Ranger Diesel'],ford:true},
    {imgKey:'i4turbo',tag:'2.0L EB',name:'2.0L EcoBoost I4 Engine',fits:'Ford Escape / Edge / Fusion 2013–2019',price:2199,msrp:2599,specs:['Turbo Inline-4','Direct Inject','Fits: Escape 2.0L, Edge 2.0L, Fusion Sport 2.0'],ford:true},
    {imgKey:'v6na',tag:'4.2L',name:'4.2L Essex V6 Engine',fits:'Ford F-150 / Windstar / Mustang V6 1997–2007',price:1599,msrp:1899,specs:['OHV V6','Essex Block','Fits: F-150 4.2L, Windstar, Thunderbird V6'],ford:true},
  ],
  'ford-trans': [
    {imgKey:'rwd',tag:'6-Speed',name:'6R80 Transmission',fits:'Ford F-150 / Mustang GT 2009–2017',price:1999,msrp:2399,specs:['6-Speed Auto','RWD/4WD','Fits: F-150 V6/V8, Mustang GT 5.0 & V6'],ford:true},
    {imgKey:'rwd',tag:'10-Speed',name:'10R80 Transmission',fits:'Ford F-150 / Mustang GT 2017+',price:2799,msrp:3299,specs:['10-Speed Auto','RWD/4WD','Fits: F-150 2017+, Mustang GT/EcoBoost 2018+'],ford:true},
    {imgKey:'fwd',tag:'6-Speed',name:'6F35 Transmission',fits:'Ford Escape / Edge / Fusion FWD 2010–2019',price:1599,msrp:1899,specs:['6-Speed Auto','FWD Transaxle','Fits: Escape, Edge, Fusion, MKX 6-cyl'],ford:true},
    {imgKey:'transhd',tag:'5-Speed',name:'5R110W TorqShift Transmission',fits:'Ford F-250 / F-350 / F-450 2003–2010',price:2499,msrp:2899,specs:['5-Speed Auto','4WD','Fits: Super Duty 6.0L 6.4L Diesel & Gas'],ford:true},
    {imgKey:'transhd',tag:'6-Speed',name:'6R140 TorqShift Transmission',fits:'Ford F-250 / F-350 / F-450 2011–2019',price:3199,msrp:3699,specs:['6-Speed Auto','4WD','Fits: Super Duty 6.2L 6.7L Powerstroke'],ford:true},
    {imgKey:'rwd',tag:'4-Speed',name:'4R100 Transmission',fits:'Ford F-150 / F-250 / E-Series 1998–2004',price:1799,msrp:2099,specs:['4-Speed Auto','4WD','Fits: F-150 4.6L 5.4L, F-250 5.4L V8, E-Series'],ford:true},
    {imgKey:'rwd',tag:'4-Speed',name:'4R70W Transmission',fits:'Ford F-150 / Mustang / Crown Victoria 1993–2008',price:1599,msrp:1899,specs:['4-Speed Auto','RWD','Fits: F-150 4.6L, Mustang, Crown Vic, T-Bird'],ford:true},
    {imgKey:'rwd',tag:'10-Speed',name:'10R60 Transmission',fits:'Ford Bronco / Ranger / Explorer 2019+',price:2499,msrp:2899,specs:['10-Speed Auto','4WD','Fits: Bronco 2021+, Ranger 2019+, Explorer 2020+'],ford:true},
    {imgKey:'rwd',tag:'6-Speed',name:'6HP26 / 6R60 Transmission',fits:'Ford F-150 / Edge / Explorer 2005–2012',price:1899,msrp:2299,specs:['ZF 6-Speed Auto','RWD/AWD','Fits: F-150 V8, Edge AWD, Explorer 4.0L 4.6L'],ford:true},
    {imgKey:'fwd',tag:'6-Speed',name:'6F50 SelectShift Transmission',fits:'Ford Taurus / Flex / Edge FWD/AWD 2008–2019',price:1699,msrp:1999,specs:['6-Speed Auto','FWD/AWD Transaxle','Fits: Taurus, Flex, Edge FWD/AWD, MKS'],ford:true},
    {imgKey:'rwd',tag:'4-Speed',name:'E4OD Transmission',fits:'Ford F-150 / F-250 / Bronco 4WD 1989–1998',price:1699,msrp:1999,specs:['4-Speed OD Auto','4WD','Fits: F-150 5.0L 5.8L, F-250, Bronco, E-Series'],ford:true},
    {imgKey:'rwd',tag:'3-Speed',name:'C6 Heavy Duty Transmission',fits:'Ford F-250 / F-350 / Bronco RWD/4WD 1966–1996',price:1399,msrp:1649,specs:['3-Speed Auto','HD Cast Iron','Fits: F-250 F-350 Big Block, Bronco, E-Series'],ford:true},
    {imgKey:'rwd',tag:'5-Speed',name:'5R55W / 5R55S Transmission',fits:'Ford Explorer / Ranger / Mountaineer 2002–2010',price:1799,msrp:2099,specs:['5-Speed Auto','RWD/4WD','Fits: Explorer 4.0L 4.6L, Ranger V6, Mountaineer'],ford:true},
    {imgKey:'rwd',tag:'4-Speed',name:'AODE / 4R70E Transmission',fits:'Ford F-150 / Mustang / Crown Victoria 1992–2002',price:1499,msrp:1799,specs:['4-Speed Auto OD','RWD','Fits: F-150 4.6L, Mustang 4.6L, Crown Vic, T-Bird'],ford:true},
    {imgKey:'fwd',tag:'4-Speed',name:'AX4N / 4F50N Transmission',fits:'Ford Taurus / Mercury Sable / Windstar FWD 1995–2005',price:1299,msrp:1549,specs:['4-Speed Auto','FWD Transaxle','Fits: Taurus 3.0L, Sable, Windstar 3.8L'],ford:true},
    {imgKey:'fwd',tag:'4-Speed',name:'CD4E Transmission',fits:'Ford Escape / Mazda Tribute / Focus 1994–2007',price:1299,msrp:1549,specs:['4-Speed Auto','FWD','Fits: Escape 2.0L 3.0L, Mazda Tribute, Contour'],ford:true},
    {imgKey:'fwd',tag:'6-Speed',name:'6F55 SelectShift Transmission',fits:'Ford Flex / Explorer / MKT AWD 2009–2019',price:1899,msrp:2249,specs:['6-Speed Auto','FWD/AWD Transaxle','Fits: Flex, Explorer, Taurus SHO, MKT, MKS AWD'],ford:true},
    {imgKey:'rwd',tag:'8-Speed',name:'8F57 / ZF 8HP70 Transmission',fits:'Ford F-150 / Expedition / Navigator 2018+',price:2999,msrp:3499,specs:['ZF 8-Speed','4WD','Fits: F-150 5.0L V8, Expedition, Navigator 2018+'],ford:true},
    {imgKey:'rwd',tag:'5-Speed',name:'5R55N Transmission',fits:'Ford Explorer / Lincoln LS / Thunderbird 2002–2005',price:1699,msrp:1999,specs:['5-Speed Auto','RWD','Fits: Explorer V8, Lincoln LS, Thunderbird 3.9L'],ford:true},
    {imgKey:'fwd',tag:'4-Speed',name:'4EAT / Aisin Transmission',fits:'Ford Probe / Mazda 626 / MX-6 FWD 1990–2002',price:1199,msrp:1449,specs:['4-Speed Auto','FWD Transaxle','Fits: Probe GT, 626 2.5L V6, MX-6 2.5L'],ford:true},
  ],
  'gmc-engines': [
    {imgKey:'v8ohv',tag:'LS 5.3L',name:'5.3L Vortec LM7 Engine',fits:'Chevy / GMC Truck & SUV 1999–2004',price:2799,msrp:3153,specs:['LM7 Block','Cast Iron','Fits: Silverado, Sierra, Tahoe, Yukon']},
    {imgKey:'v8ohv',tag:'LS 5.3L',name:'5.3L Vortec LM7 Engine',fits:'Chevy / GMC Truck & SUV 2005–2007',price:2849,msrp:3226,specs:['LM7 Block Gen III','Cast Iron','Fits: Silverado, Sierra, Tahoe, Suburban']},
    {imgKey:'v8ohv',tag:'LS 5.3L',name:'5.3L Vortec L33 Engine',fits:'Chevy / GMC High Output 2005–2007',price:3099,msrp:3496,specs:['L33 Aluminum Block','High Output','Fits: Silverado, Sierra HD']},
    {imgKey:'v8ohv',tag:'LS 5.3L',name:'5.3L Vortec LC9 / LH6 Engine',fits:'Chevy / GMC 2007–2009 (Aluminum)',price:3099,msrp:3499,specs:['Flex-Fuel Ready','Aluminum Block','Fits: Silverado, Sierra, Tahoe, Yukon']},
    {imgKey:'v8ohv',tag:'LS 5.3L',name:'5.3L Vortec Engine',fits:'Express / Savana Van 2010–2014 (Cast Iron)',price:3299,msrp:3748,specs:['Cast Iron Block','High Idle Cam','Fits: Express 2500 3500, Savana']},
    {imgKey:'v8ohv',tag:'L83 5.3L',name:'5.3L EcoTec3 L83 Engine',fits:'Chevy / GMC 2014–2020 (Aluminum/AFM)',price:4649,msrp:5255,specs:['AFM / Cylinder Deactivation','Direct Inject','Fits: Silverado, Sierra, Tahoe, Suburban, Yukon']},
    {imgKey:'v8ohv',tag:'LS 6.0L',name:'6.0L Vortec LQ4 / LQ9 Engine',fits:'Chevy / GMC HD Truck & SUV 1999–2007',price:3199,msrp:3799,specs:['LQ4 / LQ9 Block','Iron Block','Fits: Silverado HD, Sierra HD, Express']},
    {imgKey:'v8ohv',tag:'L96 6.0L',name:'6.0L Vortec L96 Engine',fits:'Chevy / GMC HD & Van 2008–2016',price:3499,msrp:3999,specs:['L96 Block','Iron Block','Fits: Silverado 2500 3500, Express 3500']},
    {imgKey:'v6na',tag:'4.3L',name:'4.3L Vortec V6 Engine',fits:'Chevy / GMC Truck & SUV 1996–2002',price:1799,msrp:2099,specs:['L35 Block','OHV V6','Fits: S10, Blazer, Sonoma, Jimmy']},
    {imgKey:'v8ohv',tag:'5.7L',name:'5.7L Vortec L31 Engine',fits:'Chevy / GMC Truck & SUV 1996–2002',price:2199,msrp:2599,specs:['L31 Block','OBD2','Fits: Silverado, Sierra, Tahoe, Suburban, Camaro']},
    {imgKey:'v8ohv',tag:'4.8L',name:'4.8L Vortec LR4 Engine',fits:'Chevy / GMC Silverado / Sierra / Tahoe 1999–2006',price:2299,msrp:2699,specs:['LR4 Block','Cast Iron','Fits: Silverado 1500, Sierra 1500, Tahoe base']},
    {imgKey:'v8ohv',tag:'6.2L',name:'6.2L EcoTec3 L86 Engine',fits:'Chevy / GMC Silverado / Sierra / Camaro SS 2014+',price:4299,msrp:4999,specs:['L86 Block','AFM + DI','Fits: Silverado 1500 HO, Sierra HO, Camaro SS']},
    {imgKey:'v8ohv',tag:'8.1L',name:'8.1L Vortec L18 Engine',fits:'Chevy / GMC Sierra / Silverado HD 2001–2006',price:3499,msrp:3999,specs:['L18 Big Block','Workhorse','Fits: Silverado 2500 3500, Sierra HD, Express']},
    {imgKey:'v8ohv',tag:'6.0L LS',name:'6.0L LS2 / L76 / LS3 Engine',fits:'Corvette / Camaro SS / CTS-V 2005–2013',price:4999,msrp:5699,specs:['Aluminum Block','LS Performance','Fits: Corvette C6, Camaro SS, CTS-V, G8 GT']},
    {imgKey:'v8ohv',tag:'L84 5.3L',name:'5.3L EcoTec3 L84 Engine',fits:'Chevy / GMC Silverado / Sierra / Suburban 2021–2024',price:4999,msrp:5699,specs:['Updated DFM','Aluminum Block','Fits: Silverado 1500, Sierra 1500, Tahoe, Suburban 2021+']},
    {imgKey:'v8ohv',tag:'L87 6.2L',name:'6.2L EcoTec3 L87 Engine',fits:'Chevy / GMC Silverado / Sierra / Tahoe 2019+',price:5299,msrp:6099,specs:['DFM + DI','Aluminum Block','Fits: Silverado 1500 HO, Sierra 1500 HO, Tahoe, Yukon']},
    {imgKey:'v6na',tag:'3.6L LFX',name:'3.6L LFX V6 Engine',fits:'Chevy / Cadillac / GMC 2010–2019',price:2599,msrp:2999,specs:['DOHC V6','Direct Inject','Fits: Camaro V6, Colorado V6, ATS, CT6, Traverse']},
    {imgKey:'i4',tag:'2.5L',name:'2.5L LKW I4 Engine',fits:'Chevy Colorado / GMC Canyon 2015–2022',price:1899,msrp:2199,specs:['DOHC Inline-4','GDI','Fits: Colorado 2.5L, Canyon 2.5L Base']},
    {imgKey:'v6na',tag:'4.3L LV3',name:'4.3L EcoTec3 LV3 Engine',fits:'Chevy / GMC Silverado / Sierra 2014–2021',price:2799,msrp:3199,specs:['EcoTec3 V6','AFM','Fits: Silverado 1500 V6, Sierra 1500 V6 2014–2021']},
    {imgKey:'v8diesel',tag:'6.6L LML',name:'6.6L Duramax LML Diesel Engine',fits:'Chevy / GMC Silverado / Sierra HD 2011–2016',price:6299,msrp:7299,specs:['LML Duramax','SCR Emissions','Fits: Silverado 2500 3500, Sierra HD Duramax 2011–2016']},
  ],
  'gmc-trans': [
    {imgKey:'rwd',tag:'4-Speed',name:'4L60E Transmission',fits:'Chevy / GMC 4WD 1993–2006',price:1849,msrp:2065,specs:['4-Speed Auto','4WD','Fits: Silverado, Sierra, Tahoe, Yukon, S10, Jimmy']},
    {imgKey:'rwd',tag:'4-Speed',name:'4L60E Transmission',fits:'Chevy / GMC 2WD 1993–2006',price:1699,msrp:1949,specs:['4-Speed Auto','2WD','Fits: Silverado, Sierra, Camaro, Corvette']},
    {imgKey:'rwd',tag:'4-Speed',name:'4L80E Transmission',fits:'Chevy / GMC HD 4WD 1991–2013',price:2399,msrp:2699,specs:['4-Speed Auto HD','4WD','Fits: Silverado HD, Sierra HD, Express, Savana']},
    {imgKey:'rwd',tag:'6-Speed',name:'6L80 Transmission',fits:'Chevy / GMC AWD 2010–2011',price:2599,msrp:2921,specs:['6-Speed Auto','AWD','Fits: Camaro SS, Silverado, Sierra, Tahoe']},
    {imgKey:'rwd',tag:'6-Speed',name:'6L80E Transmission',fits:'Chevy / GMC 4WD 2006–2017',price:2499,msrp:2849,specs:['6-Speed Auto','4WD','Fits: Silverado 1500, Sierra 1500, Tahoe, Yukon']},
    {imgKey:'rwd',tag:'6-Speed',name:'6L90E Transmission',fits:'Chevy / GMC HD 4WD 2006–2015',price:2899,msrp:3299,specs:['6-Speed Auto HD','4WD','Fits: Silverado HD, Sierra HD, Hummer H2']},
    {imgKey:'rwd',tag:'4-Speed',name:'4L65E Transmission',fits:'Chevy / GMC / Cadillac 2WD/4WD 2001–2006',price:1999,msrp:2299,specs:['Heavy-Duty 4L60E','4WD','Fits: Silverado, Sierra, Avalanche, SSR, Trailblazer']},
    {imgKey:'rwd',tag:'8-Speed',name:'8L90 Transmission',fits:'Chevy Corvette / Camaro / Silverado 2015+',price:3299,msrp:3799,specs:['8-Speed Auto','RWD/4WD','Fits: Corvette C7/C8, Camaro SS, Silverado HO']},
    {imgKey:'rwd',tag:'10-Speed',name:'10L80 Transmission',fits:'Chevy / GMC Silverado / Sierra / Camaro 2017+',price:3499,msrp:3999,specs:['10-Speed Auto','4WD','Fits: Silverado 1500 2019+, Sierra 1500 2019+']},
    {imgKey:'transhd',tag:'Allison',name:'Allison 1000 Transmission',fits:'Chevy / GMC 6.6L Duramax Diesel 2001–2016',price:3999,msrp:4599,specs:['5/6-Speed Auto','4WD','Fits: Silverado 2500 3500, Sierra HD Duramax']},
    {imgKey:'rwd',tag:'Classic',name:'TH400 / 3L80 Transmission',fits:'Chevy / GMC Classic 4WD 1964–1990',price:1299,msrp:1549,specs:['3-Speed Auto HD','RWD/4WD','Fits: C10 C20 Trucks, Blazer, K-Series, Classic SUVs']},
    {imgKey:'rwd',tag:'Classic',name:'700R4 / 4L60 Transmission',fits:'Chevy / GMC 4WD 1982–1993',price:1399,msrp:1649,specs:['4-Speed Auto','RWD/4WD','Fits: S10, C/K Trucks, Camaro, Blazer 1982–1993']},
    {imgKey:'fwd',tag:'4-Speed',name:'4T65E Transmission',fits:'Chevy / Buick / Pontiac FWD 1997–2011',price:1599,msrp:1849,specs:['4-Speed Auto','FWD Transaxle','Fits: Impala, Malibu, Grand Prix, LaCrosse, Aztek']},
    {imgKey:'fwd',tag:'4-Speed',name:'4T60E Transmission',fits:'Chevy / Buick FWD 1991–1998',price:1299,msrp:1549,specs:['4-Speed Auto','FWD Transaxle','Fits: Lumina, Regal, LeSabre, Riviera, Bonneville']},
    {imgKey:'fwd',tag:'6-Speed',name:'6T70 / 6T75 Transmission',fits:'Chevy / GMC / Buick FWD/AWD 2008–2018',price:1999,msrp:2299,specs:['6-Speed Auto','FWD/AWD Transaxle','Fits: Traverse, Acadia, Enclave, Malibu, Equinox AWD']},
    {imgKey:'rwd',tag:'8-Speed',name:'8L45 Transmission',fits:'Chevy Camaro / Cadillac ATS / CT4 2016+',price:2999,msrp:3449,specs:['8-Speed Auto','RWD','Fits: Camaro 2.0T/V6 2016+, ATS, CT4 2020+']},
    {imgKey:'rwd',tag:'6-Speed',name:'6L50 Transmission',fits:'Chevy / GMC / Cadillac RWD 2006–2018',price:2199,msrp:2549,specs:['6-Speed Auto','RWD','Fits: CTS, SRX, Camaro V6, Colorado/Canyon V6 RWD']},
    {imgKey:'fwd',tag:'4-Speed',name:'4T40E / 4T45E Transmission',fits:'Chevy / Pontiac / Saturn FWD 1994–2011',price:1199,msrp:1449,specs:['4-Speed Auto','FWD Transaxle','Fits: Cavalier, Cobalt, Sunfire, Ion, Vue 2.2L 2.4L']},
    {imgKey:'rwd',tag:'Classic',name:'TH350 / 3L60 Transmission',fits:'Chevy / GMC RWD Classic 1969–1985',price:1099,msrp:1299,specs:['3-Speed Auto','RWD','Fits: Camaro, Nova, C10 Trucks, El Camino, Malibu']},
    {imgKey:'rwd',tag:'5-Speed',name:'5L40E Transmission',fits:'Cadillac / BMW / Saab RWD/AWD 2000–2011',price:1699,msrp:1999,specs:['5-Speed Auto','RWD/AWD','Fits: CTS, SRX V8, DeVille, BMW 525i, Saab 9-5']},
  ]
};

function renderGrid(tabId) {
  const grid = document.getElementById('grid-' + tabId);
  if (!grid || grid.children.length > 0) return;
  const items = products[tabId];
  const isFordTab = tabId.startsWith('ford-');
  items.forEach(p => {
    const save = Math.round(((p.msrp - p.price) / p.msrp) * 100);
    const card = document.createElement('div');
    card.className = 'product-card' + (isFordTab ? ' ford' : '');
    card.innerHTML =
      (p.imgKey ? '<div class="product-img-wrap"><img src="' + (imgData[p.imgKey]||'') + '" class="product-img" alt="' + p.name + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'"></div>' : '') +
      '<div class="product-tag' + (isFordTab ? ' ford' : '') + '">' + p.tag + '</div>' +
      '<div class="product-name">' + p.name + '</div>' +
      '<div class="product-fits">' + p.fits + '</div>' +
      '<div class="product-specs">' + p.specs.map(s => '<span class="spec-pill">' + s + '</span>').join('') +
      '<span class="spec-pill">3yr/100K Warranty</span>' +
      '<span class="spec-pill">Free Drop-Ship</span></div>' +
      '<div class="ship-note">🚚 Ships in 2–4 business days</div>' +
      '<div class="product-bottom">' +
        '<div class="product-price-block">' +
          '<div class="product-price">$' + p.price.toLocaleString() + '</div>' +
          '<div class="product-strike">Comp: $' + p.msrp.toLocaleString() + '</div>' +
          '<div class="product-save">You save ~$' + (p.msrp - p.price).toLocaleString() + ' (' + save + '% off)</div>' +
        '</div>' +
        '<button class="btn-order' + (isFordTab ? ' ford' : '') + '" onclick="openModal(\'' + p.name.replace(/'/g,"\\'") + ' — ' + p.fits.substring(0,50).replace(/'/g,"\\'") + '\',' + p.price + ')">Order Now</button>' +
      '</div>';
    grid.appendChild(card);
  });
}

renderGrid('dcjr-engines');

function switchTab(tabId, btn, brand) {
  document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.classList.remove('active-ford'); });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add(brand === 'ford' ? 'active-ford' : 'active');
  document.getElementById(tabId).classList.add('active');
  renderGrid(tabId);
}

let currentProduct = '', currentPrice = 0;

function openModal(product, price) {
  currentProduct = product; currentPrice = price;
  document.getElementById('modal-product-name').textContent = product;
  document.getElementById('modal-price').textContent = '$' + price.toLocaleString();
  document.getElementById('modal-form-state').style.display = '';
  document.getElementById('modal-success').style.display = 'none';
  ['f-name','f-phone','f-email','f-address','f-vehicle'].forEach(id => { document.getElementById(id).value = ''; });
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) { if (e.target === document.getElementById('modal')) closeModalBtn(); }
function closeModalBtn() { document.getElementById('modal').classList.remove('open'); document.body.style.overflow = ''; }

function submitOrder() {
  const name = document.getElementById('f-name').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const address = document.getElementById('f-address').value.trim();
  const req = [['f-name',name],['f-phone',phone],['f-email',email],['f-address',address]];
  let bad = false;
  req.forEach(function(p){
    const el = document.getElementById(p[0]);
    if (!p[1]) { el.style.borderColor = '#e01b24'; bad = true; }
    else { el.style.borderColor = ''; }
  });
  let warn = document.getElementById('f-warn');
  if (bad) {
    if (!warn) {
      warn = document.createElement('p');
      warn.id = 'f-warn';
      warn.style.cssText = 'color:#ff8f95;font-size:13px;text-align:center;margin-top:12px;';
      document.querySelector('#modal-form-state .btn-submit').insertAdjacentElement('afterend', warn);
    }
    warn.textContent = 'Please fill in all required fields.';
    return;
  }
  if (warn) warn.remove();
  const vehicle = document.getElementById('f-vehicle').value.trim();
  const orderNum = 'APR-' + Date.now().toString().slice(-6);
  document.getElementById('success-details').innerHTML =
    '<strong>Order #:</strong> ' + orderNum + '<br>' +
    '<strong>Product:</strong> ' + currentProduct + '<br>' +
    '<strong>Price:</strong> $' + currentPrice.toLocaleString() + '<br>' +
    '<strong>Name:</strong> ' + name + '<br>' +
    '<strong>Phone:</strong> ' + phone + '<br>' +
    '<strong>Email:</strong> ' + email + '<br>' +
    '<strong>Ship To:</strong> ' + address +
    (vehicle ? '<br><strong>Vehicle:</strong> ' + vehicle : '');
  document.getElementById('modal-form-state').style.display = 'none';
  document.getElementById('modal-success').style.display = 'block';
}

function scrollToProducts() { document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' }); }
function filterByBrand(group) {
  const tabs = document.querySelectorAll('.tab');
  if (group === 'cdjr') { switchTab('dcjr-engines', tabs[0]); }
  else if (group === 'ford') { switchTab('ford-engines', tabs[2], 'ford'); }
  else if (group === 'gmc') { switchTab('gmc-engines', tabs[4]); }
  document.getElementById('catalog').scrollIntoView({behavior:'smooth'});
}

function decodeVin() {
  const vin = document.getElementById('vin-input').value.trim().toUpperCase();
  if (vin.length !== 17) { showVinError('Please enter a complete 17-character VIN.'); return; }
  const btn = document.getElementById('vin-btn');
  btn.disabled = true; btn.textContent = 'Looking Up…';
  document.getElementById('vin-output').style.display = 'none';
  document.getElementById('vin-error').style.display = 'none';
  fetch('https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVin/' + vin + '?format=json')
    .then(r => r.json())
    .then(data => {
      btn.disabled = false; btn.textContent = 'Look Up VIN';
      const R = data.Results;
      const g = v => { const i = R.find(x => x.Variable === v); return (i && i.Value && i.Value !== 'Not Applicable') ? i.Value : ''; };
      const year = g('Model Year'), make = g('Make'), model = g('Model');
      const dispRaw = g('Displacement (L)'), cyl = g('Engine Number of Cylinders');
      const tStyle = g('Transmission Style'), tSpeeds = g('Transmission Speeds');
      if (!make) { showVinError('VIN not recognized — please double-check the number and try again.'); return; }
      const makeU = make.toUpperCase();
      const dispL = dispRaw ? parseFloat(parseFloat(dispRaw).toFixed(1)) : null;
      const speedN = tSpeeds ? parseInt(tSpeeds) : null;
      const chips = [];
      if (dispL) chips.push(dispL + 'L');
      if (cyl) chips.push('V' + cyl);
      if (tStyle) chips.push(tStyle);
      if (speedN) chips.push(speedN + '-Speed');
      document.getElementById('vin-vehicle-card').innerHTML =
        '<div class="vin-vehicle-year">' + (year || '') + '</div>' +
        '<div class="vin-vehicle-name">' + makeU + ' ' + (model || '') + '</div>' +
        '<div class="vin-vehicle-specs">' + chips.map(c => '<span class="vin-spec-chip">' + c + '</span>').join('') + '</div>';
      document.getElementById('vin-output').style.display = '';
      const isCDJR = ['DODGE','CHRYSLER','JEEP','RAM'].some(m => makeU.includes(m));
      const isGM   = ['GMC','CHEVROLET'].some(m => makeU.includes(m));
      const isFord = ['FORD','LINCOLN','MERCURY'].some(m => makeU.includes(m));
      const grid = document.getElementById('vin-matches-grid');
      grid.innerHTML = '';
      if (!isCDJR && !isGM && !isFord) {
        setVinMsg('We specialize in CDJR, Ford & GM vehicles. Call us to confirm fitment for your ' + makeU + '.', 'no-match'); return;
      }
      const grp = isCDJR ? 'dcjr' : isFord ? 'ford' : 'gmc';
      const isAutoTrans = tStyle ? tStyle.toLowerCase().includes('automatic') : true;
      const engMatches = [], transMatches = [];
      if (dispL) {
        products[grp + '-engines'].forEach(p => {
          const m = p.name.match(/^(\d+\.\d+)/);
          if (m && Math.abs(parseFloat(m[1]) - dispL) < 0.15) engMatches.push(p);
        });
      }
      if (speedN && isAutoTrans) {
        products[grp + '-trans'].forEach(p => {
          const combined = p.tag + ' ' + p.specs.join(' ');
          const sm = combined.match(/(\d+)-Speed/i);
          if (sm && parseInt(sm[1]) === speedN) transMatches.push(p);
        });
      }
      const allMatches = [...engMatches, ...transMatches];
      if (allMatches.length > 0) {
        setVinMsg('✓ ' + allMatches.length + ' unit' + (allMatches.length > 1 ? 's' : '') + ' available for your ' + year + ' ' + makeU + ' ' + model, 'matched');
        allMatches.forEach(p => {
          const save = Math.round(((p.msrp - p.price) / p.msrp) * 100);
          const isFordCard = !!p.ford;
          const card = document.createElement('div');
          card.className = 'product-card vin-match' + (isFordCard ? ' ford' : '');
          card.innerHTML =
            '<div class="vin-badge' + (isFordCard ? ' ford' : '') + '">✓ Fits Your ' + year + ' ' + makeU + ' ' + model + '</div>' +
            '<div class="product-tag' + (isFordCard ? ' ford' : '') + '">' + p.tag + '</div>' +
            '<div class="product-name">' + p.name + '</div>' +
            '<div class="product-fits">' + p.fits + '</div>' +
            '<div class="product-specs">' + p.specs.map(s => '<span class="spec-pill">' + s + '</span>').join('') +
            '<span class="spec-pill">3yr/100K Warranty</span><span class="spec-pill">Free Drop-Ship</span></div>' +
            '<div class="ship-note">🚚 Ships in 2–4 business days</div>' +
            '<div class="product-bottom"><div class="product-price-block">' +
            '<div class="product-price">$' + p.price.toLocaleString() + '</div>' +
            '<div class="product-strike">Comp: $' + p.msrp.toLocaleString() + '</div>' +
            '<div class="product-save">You save ~$' + (p.msrp - p.price).toLocaleString() + ' (' + save + '% off)</div>' +
            '</div><button class="btn-order' + (isFordCard ? ' ford' : '') + '" onclick="openModal(\'' + p.name.replace(/'/g,"\\'") + ' — ' + p.fits.substring(0,50).replace(/'/g,"\\'") + '\',' + p.price + ')">Order Now</button></div>';
          grid.appendChild(card);
        });
      } else {
        setVinMsg('We don\'t currently carry units for this exact configuration — call us for fitment help.', 'no-match');
      }
    })
    .catch(() => {
      document.getElementById('vin-btn').disabled = false;
      document.getElementById('vin-btn').textContent = 'Look Up VIN';
      showVinError('Could not reach the VIN database. Please check your connection or call us for fitment help.');
    });
}

function setVinMsg(msg, cls) {
  const el = document.getElementById('vin-match-msg');
  el.textContent = msg; el.className = 'vin-match-msg ' + cls;
  setTimeout(function(){
    const out = document.getElementById('vin-output');
    if (out && out.style.display !== 'none') out.scrollIntoView({behavior:'smooth', block:'start'});
  }, 80);
}
function showVinError(msg) {
  const el = document.getElementById('vin-error');
  el.textContent = msg; el.style.display = '';
  document.getElementById('vin-output').style.display = 'none';
  document.getElementById('vin-btn').disabled = false;
  document.getElementById('vin-btn').textContent = 'Look Up VIN';
}

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
reveals.forEach(r => observer.observe(r));