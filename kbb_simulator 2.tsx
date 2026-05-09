import React, { useState, useEffect } from 'react';
import { Stethoscope, AlertTriangle, CheckCircle2, XCircle, Activity, Brain, Ear, Eye, Pill, Scissors, FileText, Microscope, Award, RotateCcw, ChevronRight, AlertOctagon, Clock, DollarSign } from 'lucide-react';

// ============ VAKA VERİTABANI ============
const CASE_DATABASE = [
  {
    id: 'ssnhl',
    subspecialty: 'Otoloji/Nörootoloji',
    age: 52,
    gender: 'Erkek',
    chiefComplaint: 'Sağ kulakta ani gelişen işitme kaybı ve dolgunluk hissi (3 gün)',
    diagnosis: 'Ani Sensörinöral İşitme Kaybı (SSNHL)',
    severity: 'urgent',
    findings: {
      anamnez_genel: '3 gün önce sabah uyandığında sağ kulağında dolgunluk ve işitme kaybı fark etmiş. Tinnitus (+) yüksek frekanslı. Vertigo şüphesi var ama şiddetli değil. Travma yok.',
      anamnez_ek: 'HT (+) 5 yıldır, DM yok, Sigara 20 paket/yıl, alkol sosyal. İlaç: Ramipril 5mg. Ototoksik ilaç kullanımı yok. Son zamanlarda ÜSYE geçirmemiş.',
      otoskopi: 'Sağ kulak: DKY temiz, MT intakt, parlak, mobil. Hava-sıvı seviyesi YOK. Sol kulak: Normal.',
      pnomatik_otoskopi: 'Bilateral normal mobilite. Patoloji yok.',
      otomikroskopi: 'Detaylı inceleme: Bilateral MT intakt, orta kulak efüzyonu yok.',
      diyapazon: 'Weber: SOLA lateralizasyon. Rinne: Sağ kulakta hava yolu > kemik yolu (azalmış ama pozitif). Sol normal. → Sensörinöral kayıp paterni.',
      fistul_testi: 'Negatif.',
      rinoskopi: 'Normal (bu vakaya uygun değil).',
      laringoskopi_indirekt: 'Bu vakaya uygun değil.',
      laringoskopi_fleksibl: 'Bu vakaya uygun değil.',
      videostrobaskopi: 'Bu vakaya uygun değil.',
      bb_palpasyon: 'Lenfadenopati yok, tiroid normal, parotis/submandibular normal.',
      kranial_sinir: 'Tüm kranial sinirler intakt. Fasiyal sinir normal (HB Grade I).',
      vertigo_muayene: 'Spontan nistagmus YOK. Bakışla vuran nistagmus YOK. Dix-Hallpike: Negatif bilateral. HIT: Sağda hafif pozitif (subtle catch-up sakkad). Romberg: Stabil. Serebellar testler normal.',
      odyometri: 'SAĞ: 250Hz-30dB, 500Hz-45dB, 1000Hz-55dB, 2000Hz-65dB, 4000Hz-70dB, 8000Hz-75dB. Yüksek frekansta düşen tip SNHL. SRT: 50dB. SDS: %68. SOL: Tüm frekanslarda 10-15dB (normal). SRT: 10dB, SDS: %100.',
      timpanometri: 'Bilateral Tip A. Stapedial refleks: Sağda 4kHz\'de yok, sol normal.',
      oae: 'Sağ: TEOAE alınamadı (yanıt yok). Sol: Normal yanıt alındı.',
      bera: 'Sağ: I-V interpik latans uzamış değil (retrokoklear patoloji düşük olasılıklı ama MR ile teyit gerekli). Sol normal.',
      vng: 'Spontan nistagmus yok. Optokinetik normal.',
      kalorik: 'Sağda %25 kanal parezisi (hafif). Sol normal.',
      vhit: 'Sağ posterior semisirküler kanal: hafif gain azalması (0.7), sakkadlar (+).',
      vemp: 'cVEMP: Sağda amplitüd azalmış, sol normal. oVEMP: Bilateral normal.',
      temporal_bt: 'NORMAL. Kemik yapı, ossiküler zincir, koklea ve labirent yapıları intakt. Patoloji yok.',
      mr_difuzyon: 'İç kulak ve internal akustik kanal MRG: Sağ kokleada hafif sinyal değişikliği (intralabirentin enflamasyon ile uyumlu olabilir). Vestibüler şvannom YOK. CPA temiz. Beyin sapı normal.',
      pns_bt: 'Bu vakaya uygun değil ama: Paranazal sinüsler normal aerasyonda.',
      boyun_bt: 'Bu vakaya uygun değil.',
      pet_bt: 'Bu vakaya uygun değil - GEREKSİZ TETKİK.',
      usg: 'Bu vakaya uygun değil.',
      hemogram: 'WBC 7.2, Hb 14.1, PLT 245. Normal. CRP 8 (hafif yüksek).',
      seroloji: 'Sifiliz (VDRL): Negatif. HIV: Negatif. Lyme: Negatif. ANA: Negatif. ANCA: Negatif.',
      iiab: 'Bu vakaya uygun değil.',
      biyopsi: 'Bu vakaya uygun değil.'
    },
    correctApproach: ['anamnez_genel', 'anamnez_ek', 'otoskopi', 'diyapazon', 'odyometri', 'timpanometri', 'mr_difuzyon'],
    irrelevantTests: ['pet_bt', 'boyun_bt', 'iiab', 'biyopsi', 'usg', 'rinoskopi', 'laringoskopi_fleksibl', 'videostrobaskopi'],
    treatment: {
      medical: 'Sistemik kortikosteroid (Prednizolon 1mg/kg/gün, max 60mg) 14 gün, taper. Intratimpanik steroid (deksametazon) salvaj/eş zamanlı. Hiperbarik oksijen tedavisi (HBO) düşünülebilir.',
      surgical: null,
      timing: 'İLK 2 HAFTA KRİTİK! Tedavi geciktikçe prognoz kötüleşir.'
    },
    guideline: 'AAO-HNS Clinical Practice Guideline (2019 update): SSNHL\'de ilk basamak sistemik steroid + intratimpanik steroid. MR ile retrokoklear patoloji ekartasyonu zorunlu. HBO 3 ay içinde başlanabilir.'
  },
  {
    id: 'cholesteatoma',
    subspecialty: 'Otoloji',
    age: 34,
    gender: 'Kadın',
    chiefComplaint: 'Sol kulakta 6 aydır kötü kokulu akıntı ve işitme azlığı',
    diagnosis: 'Sol Kronik Süpüratif Otitis Media + Kolesteatoma',
    severity: 'elective',
    findings: {
      anamnez_genel: 'Çocukluktan beri sol kulağında zaman zaman akıntı. Son 6 aydır akıntı sürekli, kötü kokulu. İşitme giderek azalıyor. Vertigo yok. Ateş yok. Fasiyal güçsüzlük yok.',
      anamnez_ek: 'Çocukluk döneminde tekrarlayan otitis media. Tüp takılmış 8 yaşında. Sigara yok. İlaç: Sadece zaman zaman damla. Ototoksik ilaç yok.',
      otoskopi: 'SOL: DKY\'de mukopürülan akıntı, kötü kokulu. Aspirasyon sonrası: Pars flaksida (atik) bölgesinde retraksiyon poşu, içinde beyaz keratin debris. Posterosuperior kadranda perforasyon, kenarlarında epidermal invazyon. Granülasyon dokusu (+). SAĞ: Normal.',
      pnomatik_otoskopi: 'Solda mobilite ileri derecede azalmış.',
      otomikroskopi: 'Mikroskopla detaylı inceleme: Atik kolesteatoması net görüldü. Skutum erozyonu (+). İnkudostapedial eklem görüntülenemedi (debris altında).',
      diyapazon: 'Weber: SOLA lateralizasyon. Rinne: SOLDA NEGATİF (kemik > hava). → İletim tipi işitme kaybı.',
      fistul_testi: 'POZİTİF! Pnömatik otoskopi ile baş dönmesi ve nistagmus. → Lateral semisirküler kanal fistülü şüphesi!',
      rinoskopi: 'Normal.',
      laringoskopi_indirekt: 'Normal.',
      laringoskopi_fleksibl: 'Bu vakaya uygun değil.',
      videostrobaskopi: 'Bu vakaya uygun değil.',
      bb_palpasyon: 'Postauriküler bölgede hafif hassasiyet. Lenfadenopati yok.',
      kranial_sinir: 'Fasiyal sinir intakt (HB Grade I). Diğer kranial sinirler normal.',
      vertigo_muayene: 'Spontan nistagmus yok. Fistül testi pozitif (yukarıda). HIT normal. Romberg stabil.',
      odyometri: 'SOL: İletim tipi işitme kaybı. Air-bone gap 35-45 dB. Saf ses ortalaması: 55 dB HL. SDS: %88. SAĞ: Normal.',
      timpanometri: 'SOL: Tip B (perforasyon nedeniyle düz). Refleks alınamadı. SAĞ: Tip A normal.',
      oae: 'Sol: Alınamadı. Sağ: Normal.',
      bera: 'Maskeli BERA: Kemik yolu eşikleri normal sınırlarda → koklear rezerv korunmuş.',
      vng: 'Spontan nistagmus yok.',
      kalorik: 'Sol: Hafif hipoaktif yanıt (perforasyon ve fistül nedeniyle dikkatli yorumlanmalı).',
      vhit: 'Sol lateral kanal: Gain 0.6 (azalmış), korrektif sakkadlar (+).',
      vemp: 'cVEMP sol: amplitüd düşük.',
      temporal_bt: 'YÜKSEK ÇÖZÜNÜRLÜKLÜ TEMPORAL BT: Sol mastoid hücrelerde opasifikasyon. Atik bölgesinde yumuşak doku dansitesi (kolesteatoma ile uyumlu). SKUTUM EROZYONU (+). İnkus uzun kolu erozyonu. LATERAL SEMİSİRKÜLER KANAL FİSTÜLÜ (+) - kemik kortikal defekt. Tegmen tympani intakt. Fasiyal kanal intakt.',
      mr_difuzyon: 'Non-EPI difüzyon ağırlıklı MR: Sol mastoid ve atik bölgesinde DİFÜZYON KISITLAMASI (+) - kolesteatoma için patognomonik. Komplikasyon (epidural abse, sinüs trombozu): YOK.',
      pns_bt: 'Bu vakaya uygun değil.',
      boyun_bt: 'Bu vakaya uygun değil.',
      pet_bt: 'GEREKSİZ.',
      usg: 'GEREKSİZ.',
      hemogram: 'WBC 9.5 (hafif yüksek), CRP 15. Akut enflamasyon hafif yüksek.',
      seroloji: 'GEREKSİZ.',
      iiab: 'GEREKSİZ.',
      biyopsi: 'Cerrahi sırasında patolojik inceleme yapılacak.'
    },
    correctApproach: ['anamnez_genel', 'otoskopi', 'otomikroskopi', 'diyapazon', 'fistul_testi', 'odyometri', 'timpanometri', 'temporal_bt', 'mr_difuzyon'],
    irrelevantTests: ['pet_bt', 'usg', 'iiab', 'seroloji', 'laringoskopi_fleksibl', 'videostrobaskopi'],
    treatment: {
      medical: 'Cerrahi öncesi: Topikal antibiyotik damla (kinolon-steroid kombinasyon, ototoksik olmayan). Sistemik antibiyotik akut alevlenmede.',
      surgical: 'CANLI ENDİKASYON CERRAHİ: Kanal Duvarı İndirilmiş (Canal Wall Down) Mastoidektomi + Timpanoplasti. Fistül varlığında dikkatli matriks eksizyonu, fasya/kıkırdak ile kapatma. Kolesteatoma matriksi tamamen temizlenmeli. İkinci look 6-12 ay sonra düşünülebilir.',
      timing: 'Elektif ama erken planlama (komplikasyon riski). Fistül varlığı cerrahiyi acilleştirir.'
    },
    guideline: 'EAONO/JOS Joint Consensus on Cholesteatoma (2017): Difüzyon MR altın standart. Cerrahi tek tedavi. Fistül varlığında deneyimli cerrah, intraoperatif dikkat. CWD vs CWU kararı kolesteatoma yaygınlığına göre.'
  },
  {
    id: 'laryngeal_ca',
    subspecialty: 'Laringoloji/Baş-Boyun',
    age: 64,
    gender: 'Erkek',
    chiefComplaint: '4 aydır geçmeyen ses kısıklığı ve son 1 ayda boyunda kitle',
    diagnosis: 'Glottik Larenks Kanseri (Skuamöz Hücreli Karsinom) + Boyun Metastazı',
    severity: 'urgent',
    findings: {
      anamnez_genel: '4 aydır ilerleyen ses kısıklığı. Son 1 ayda solunum sıkıntısı (hafif, eforla), disfaji yok ama "boğazda takılma" hissi. 6 kg istemsiz kilo kaybı. Son 1 ayda sol boyunda büyüyen sert kitle.',
      anamnez_ek: 'SİGARA: 50 paket/yıl (40 yıldır günde 1.5 paket). ALKOL: Günlük yüksek miktarda. Mesleki maruziyet: İnşaat işçisi (asbest şüphesi yok). Reflü öyküsü var. Aile öyküsünde malignite yok.',
      otoskopi: 'Bilateral normal.',
      pnomatik_otoskopi: 'Normal.',
      otomikroskopi: 'GEREKSİZ.',
      diyapazon: 'Normal.',
      fistul_testi: 'GEREKSİZ.',
      rinoskopi: 'Anterior rinoskopi: Normal mukoza, septum düz, türbinatlar normal.',
      laringoskopi_indirekt: 'Sol vokal kord üzerinde ülseröz, irregüler, beyaz-kırmızı renkte vejetan kitle. Sağ kord normal görünümde. Ön komissür tutulumu şüpheli.',
      laringoskopi_fleksibl: 'Detaylı: Sol gerçek vokal kord boyunca yaygın egzofitik kitle, ön komissürü kapsamış görünüyor. Subglottik uzanım net değerlendirilemiyor. Sol vokal kord HAREKETİ AZALMIŞ (T2-T3 düzeyi şüphesi). Sağ kord mobil. Aritenoidler simetrik. Hipofarinks ve piriform sinüsler temiz görünüyor.',
      videostrobaskopi: 'Sol kord mukozal dalga TAMAMEN KAYBOLMUŞ. Sağ kord normal mukozal dalga. Glottik kapanma yetersiz. Kitle dokusunda invazyon paterni.',
      bb_palpasyon: 'Sol Level III\'te 3.5 cm sert, fikse, ağrısız lenf nodu. Sol Level II\'de 1.5 cm ele gelen lenf nodu. Tiroid normal. Submandibular ve parotis normal. Sağ boyun temiz.',
      kranial_sinir: 'Tüm kranial sinirler intakt.',
      vertigo_muayene: 'GEREKSİZ.',
      odyometri: 'Yaşa uygun hafif presbiakuzi. Konuşma ayırt etme normal.',
      timpanometri: 'Bilateral Tip A.',
      oae: 'GEREKSİZ.',
      bera: 'GEREKSİZ.',
      vng: 'GEREKSİZ.',
      kalorik: 'GEREKSİZ.',
      vhit: 'GEREKSİZ.',
      vemp: 'GEREKSİZ.',
      temporal_bt: 'GEREKSİZ.',
      mr_difuzyon: 'Sınırlı endikasyon (kıkırdak invazyonu için tartışmalı).',
      pns_bt: 'GEREKSİZ (rutin değil).',
      boyun_bt: 'KONTRASTLI BOYUN BT: Sol gerçek vokal kord düzeyinde 2.8 x 2.2 cm boyutunda hipodens, kontrastlanan kitle. Ön komissüre uzanım (+). Tiroid kıkırdak invazyon ŞÜPHELİ (kemik korteks düzensiz). Subglottik uzanım yok. Paraglottik yağ silinmiş. Sol Level III\'te 3.6 cm santral nekrozlu, ekstrakapsüler uzanım şüpheli lenf nodu. Sol Level II\'de 1.6 cm lenf nodu. Karşı taraf temiz. → Klinik evre: cT3 (kord fikse + paraglottik) N2b M0',
      pet_bt: 'PET-BT: Larenks sol vokal kordda yoğun FDG tutulumu (SUVmax 18.5). Sol Level II ve III lenf nodlarında patolojik tutulum. UZAK METASTAZ YOK (akciğer, karaciğer, kemik temiz). İkinci primer yok.',
      usg: 'Boyun USG: Sol Level III\'te 3.6 cm hipoekoik, vasküler artışlı, hilus kaybolmuş lenf nodu. Tiroid normal.',
      hemogram: 'Hb 12.1 (hafif anemi), WBC normal, albümin 3.4 (hafif düşük).',
      seroloji: 'HPV testi (p16): Tümör örneğinde yapılacak. Glottik kanserlerde rutin değil.',
      iiab: 'Sol boyun lenf nodu USG eşliğinde İİAB: Skuamöz hücreli karsinom metastazı ile uyumlu malign sitoloji. Atipik keratinize hücreler.',
      biyopsi: 'Direkt laringoskopi + biyopsi (anestezi altında): Sol gerçek vokal korddan alınan biyopsi: İYİ-ORTA DİFERANSİYE SKUAMÖZ HÜCRELİ KARSİNOM. Keratinize tip. Stromaya invazyon (+). p16: Negatif (HPV bağımsız). Cerrahi sınırlar tümörlü.'
    },
    correctApproach: ['anamnez_genel', 'anamnez_ek', 'laringoskopi_fleksibl', 'videostrobaskopi', 'bb_palpasyon', 'boyun_bt', 'pet_bt', 'biyopsi', 'iiab'],
    irrelevantTests: ['otoskopi', 'otomikroskopi', 'diyapazon', 'fistul_testi', 'odyometri', 'oae', 'bera', 'vng', 'kalorik', 'vhit', 'vemp', 'temporal_bt', 'pns_bt'],
    treatment: {
      medical: 'Onkolojik konsey (multidisipliner) zorunlu. Beslenme desteği. Sigara/alkol bırakma.',
      surgical: 'Tedavi seçenekleri (T3N2bM0): 1) TOTAL LARENJEKTOMİ + BİLATERAL BOYUN DİSEKSİYONU (sol radikal modifiye/selektif Level II-IV, sağ profilaktik selektif II-IV) + adjuvan KRT (ekstrakapsüler uzanım veya pozitif sınır varsa) 2) ALTERNATİF: Konkomitan kemoradyoterapi (organ koruma protokolü) - ileri evre ama operabl. KRİTİK: Tiroid kıkırdak invazyonu doğrulanırsa cerrahi önerilir.',
      timing: 'ACİL onkolojik planlama. 4 hafta içinde tedavi başlamalı.'
    },
    guideline: 'NCCN Head and Neck Cancers Guidelines + AAO-HNS: T3 glottik kanserde organ koruma (KRT) veya total larenjektomi + adjuvan tedavi. Boyunda N2b → bilateral boyun yönetimi. Histopatolojik doğrulama zorunlu. PET-BT evrelemede standart.'
  },
  {
    id: 'bppv',
    subspecialty: 'Nörootoloji',
    age: 58,
    gender: 'Kadın',
    chiefComplaint: 'Yatağa uzanırken ve dönerken ortaya çıkan saniyelerce süren baş dönmesi atakları',
    diagnosis: 'Sağ Posterior Semisirküler Kanal BPPV',
    severity: 'routine',
    findings: {
      anamnez_genel: '2 haftadır şikayet. Başını sağa çevirdiğinde, yatağa uzanırken, kalkıdığında 10-30 saniye süren şiddetli rotatuar vertigo. Ataklar arasında normal. İşitme kaybı YOK, tinnitus YOK, dolgunluk YOK. Bulantı (+), kusma yok. Travma yok ama 1 ay önce diş tedavisi sırasında uzun süre yatmış.',
      anamnez_ek: 'HT (+), Osteoporoz (+) - alendronat kullanıyor. Migreni yok. Sigara yok. Ototoksik ilaç yok.',
      otoskopi: 'Bilateral normal.',
      pnomatik_otoskopi: 'Normal.',
      otomikroskopi: 'Normal.',
      diyapazon: 'Weber: orta hat. Rinne: bilateral pozitif. → Normal işitme.',
      fistul_testi: 'Negatif.',
      rinoskopi: 'GEREKSİZ.',
      laringoskopi_indirekt: 'GEREKSİZ.',
      laringoskopi_fleksibl: 'GEREKSİZ.',
      videostrobaskopi: 'GEREKSİZ.',
      bb_palpasyon: 'Normal.',
      kranial_sinir: 'Tüm kranial sinirler intakt.',
      vertigo_muayene: 'Spontan nistagmus YOK. Bakışla vuran nistagmus YOK. DIX-HALLPIKE SAĞ: POZİTİF! 3-5 saniye latans, yukarı vuran ve saat yönünde rotatuar (jeotropik) nistagmus, 20 saniye süreli, fatigability (+), şiddetli vertigo. DIX-HALLPIKE SOL: Negatif. Roll test: Sağa yönelim hafif vertigo (sekonder). HIT: Normal. Romberg: Stabil. Serebellar testler normal. Yürüyüş normal.',
      odyometri: 'Bilateral yaş uyumlu hafif yüksek frekans azalması, simetrik. SDS bilateral %96.',
      timpanometri: 'Bilateral Tip A. Refleksler normal.',
      oae: 'Bilateral normal.',
      bera: 'GEREKSİZ.',
      vng: 'Spontan nistagmus yok. Optokinetik normal. Pursuit normal.',
      kalorik: 'GEREKSİZ rutin BPPV\'de. Eğer yapılırsa: Bilateral simetrik normal yanıt.',
      vhit: 'Tüm kanallar normal gain. Sakkad yok.',
      vemp: 'cVEMP ve oVEMP bilateral normal.',
      temporal_bt: 'GEREKSİZ.',
      mr_difuzyon: 'GEREKSİZ rutin BPPV\'de. Atipik bulgular varsa endike.',
      pns_bt: 'GEREKSİZ.',
      boyun_bt: 'GEREKSİZ.',
      pet_bt: 'GEREKSİZ - CİDDİ MALİYET İSRAFI.',
      usg: 'GEREKSİZ.',
      hemogram: 'Normal.',
      seroloji: 'GEREKSİZ.',
      iiab: 'GEREKSİZ.',
      biyopsi: 'GEREKSİZ.'
    },
    correctApproach: ['anamnez_genel', 'otoskopi', 'vertigo_muayene', 'odyometri'],
    irrelevantTests: ['mr_difuzyon', 'temporal_bt', 'pet_bt', 'usg', 'boyun_bt', 'iiab', 'biyopsi', 'rinoskopi', 'laringoskopi_fleksibl'],
    treatment: {
      medical: 'Vestibüler süpresan İLAÇ ÖNERİLMEZ (iyileşmeyi geciktirir). Sadece akut bulantı için kısa süreli antiemetik.',
      surgical: 'EPLEY MANEVRASI (kanalit repozisyon manevrası) - SAĞ posterior kanal için. Hasta eğitimi. Brandt-Daroff egzersizleri ev programı. 1 hafta sonra kontrol Dix-Hallpike. Refrakter vakada Semont manevrası.',
      timing: 'Tanı anında manevra uygulanmalı.'
    },
    guideline: 'AAO-HNS Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update 2017): Tipik öykü + Dix-Hallpike pozitif → tanı kesin. Görüntüleme gereksiz. Birinci basamak: Kanalit repozisyon manevrası (Epley). Vestibüler süpresan rutin önerilmez.'
  }
];

// ============ TEST KATEGORİLERİ ============
const TEST_CATEGORIES = [
  {
    name: 'Anamnez',
    icon: FileText,
    color: 'sky',
    tests: [
      { key: 'anamnez_genel', label: 'Genel Anamnez (Şikayet detayı)', cost: 1 },
      { key: 'anamnez_ek', label: 'Ek Anamnez (Komorbidite, ilaç, alışkanlık)', cost: 1 }
    ]
  },
  {
    name: 'Otolojik Muayene',
    icon: Ear,
    color: 'amber',
    tests: [
      { key: 'otoskopi', label: 'Otoskopi', cost: 1 },
      { key: 'pnomatik_otoskopi', label: 'Pnömatik Otoskopi', cost: 1 },
      { key: 'otomikroskopi', label: 'Otomikroskopi', cost: 2 },
      { key: 'diyapazon', label: 'Diyapazon (Weber/Rinne)', cost: 1 },
      { key: 'fistul_testi', label: 'Fistül Testi', cost: 1 }
    ]
  },
  {
    name: 'Rinolojik Muayene',
    icon: Eye,
    color: 'rose',
    tests: [
      { key: 'rinoskopi', label: 'Anterior Rinoskopi / Endoskopi', cost: 1 }
    ]
  },
  {
    name: 'Laringeal Muayene',
    icon: Activity,
    color: 'fuchsia',
    tests: [
      { key: 'laringoskopi_indirekt', label: 'İndirekt Laringoskopi', cost: 1 },
      { key: 'laringoskopi_fleksibl', label: 'Fleksibl Fiberoptik Laringoskopi', cost: 2 },
      { key: 'videostrobaskopi', label: 'Videolaringostroboskopi', cost: 3 }
    ]
  },
  {
    name: 'Baş-Boyun Muayenesi',
    icon: Stethoscope,
    color: 'emerald',
    tests: [
      { key: 'bb_palpasyon', label: 'Boyun/Tiroid/Bez Palpasyonu', cost: 1 },
      { key: 'kranial_sinir', label: 'Kranial Sinir Muayenesi', cost: 1 }
    ]
  },
  {
    name: 'Vestibüler Muayene',
    icon: Brain,
    color: 'violet',
    tests: [
      { key: 'vertigo_muayene', label: 'Nistagmus + Dix-Hallpike + HIT + Romberg', cost: 2 }
    ]
  },
  {
    name: 'Odyolojik Tetkikler',
    icon: Activity,
    color: 'cyan',
    tests: [
      { key: 'odyometri', label: 'Saf Ses Odyometrisi', cost: 2 },
      { key: 'timpanometri', label: 'Timpanometri + Akustik Refleks', cost: 1 },
      { key: 'oae', label: 'Otoakustik Emisyon (OAE)', cost: 2 },
      { key: 'bera', label: 'BERA / ABR', cost: 3 }
    ]
  },
  {
    name: 'Vestibüler Tetkikler',
    icon: Brain,
    color: 'indigo',
    tests: [
      { key: 'vng', label: 'VNG / ENG', cost: 3 },
      { key: 'kalorik', label: 'Kalorik Test', cost: 3 },
      { key: 'vhit', label: 'Video HIT (vHIT)', cost: 3 },
      { key: 'vemp', label: 'VEMP (cVEMP/oVEMP)', cost: 3 }
    ]
  },
  {
    name: 'Görüntüleme',
    icon: Eye,
    color: 'orange',
    tests: [
      { key: 'temporal_bt', label: 'Temporal Kemik BT', cost: 4 },
      { key: 'mr_difuzyon', label: 'Difüzyon MR / İç Kulak MR', cost: 5 },
      { key: 'pns_bt', label: 'Paranazal Sinüs BT', cost: 3 },
      { key: 'boyun_bt', label: 'Kontrastlı Boyun BT/MR', cost: 5 },
      { key: 'pet_bt', label: 'PET-BT', cost: 10 },
      { key: 'usg', label: 'Boyun USG', cost: 2 }
    ]
  },
  {
    name: 'Laboratuvar',
    icon: Microscope,
    color: 'teal',
    tests: [
      { key: 'hemogram', label: 'Hemogram + Biyokimya + CRP', cost: 1 },
      { key: 'seroloji', label: 'Seroloji (sifiliz, ANA, vs.)', cost: 3 }
    ]
  },
  {
    name: 'Patoloji',
    icon: Microscope,
    color: 'red',
    tests: [
      { key: 'iiab', label: 'İİAB (İnce İğne Aspirasyon)', cost: 3 },
      { key: 'biyopsi', label: 'Biyopsi (Direkt Larengoskopi/İnsizyonel)', cost: 5 }
    ]
  }
];

const COLOR_MAP = {
  sky: 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900',
  amber: 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900',
  rose: 'border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900',
  fuchsia: 'border-fuchsia-300 bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-900',
  emerald: 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900',
  violet: 'border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900',
  cyan: 'border-cyan-300 bg-cyan-50 hover:bg-cyan-100 text-cyan-900',
  indigo: 'border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-900',
  orange: 'border-orange-300 bg-orange-50 hover:bg-orange-100 text-orange-900',
  teal: 'border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900',
  red: 'border-red-300 bg-red-50 hover:bg-red-100 text-red-900'
};

const HEADER_COLOR_MAP = {
  sky: 'bg-sky-600',
  amber: 'bg-amber-600',
  rose: 'bg-rose-600',
  fuchsia: 'bg-fuchsia-600',
  emerald: 'bg-emerald-600',
  violet: 'bg-violet-600',
  cyan: 'bg-cyan-600',
  indigo: 'bg-indigo-600',
  orange: 'bg-orange-600',
  teal: 'bg-teal-600',
  red: 'bg-red-600'
};

export default function KBBSimulator() {
  const [currentCase, setCurrentCase] = useState(null);
  const [performedTests, setPerformedTests] = useState([]);
  const [findings, setFindings] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [diagnosisInput, setDiagnosisInput] = useState('');
  const [treatmentInput, setTreatmentInput] = useState('');
  const [showFinalReport, setShowFinalReport] = useState(false);
  const [report, setReport] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const startNewCase = () => {
    const random = CASE_DATABASE[Math.floor(Math.random() * CASE_DATABASE.length)];
    setCurrentCase(random);
    setPerformedTests([]);
    setFindings([]);
    setTotalCost(0);
    setDiagnosisInput('');
    setTreatmentInput('');
    setShowFinalReport(false);
    setReport(null);
    setExpandedCategory(null);
  };

  const performTest = (testKey, testLabel, cost) => {
    if (performedTests.includes(testKey)) return;
    
    const result = currentCase.findings[testKey] || 'Bu tetkik için bulgu kaydedilmemiş.';
    
    setPerformedTests([...performedTests, testKey]);
    setFindings([...findings, { 
      key: testKey, 
      label: testLabel, 
      result, 
      timestamp: new Date().toLocaleTimeString('tr-TR'),
      cost 
    }]);
    setTotalCost(totalCost + cost);
  };

  const generateReport = () => {
    if (!currentCase) return;

    const correctTests = currentCase.correctApproach;
    const irrelevant = currentCase.irrelevantTests;

    const performedCorrect = performedTests.filter(t => correctTests.includes(t));
    const missed = correctTests.filter(t => !performedTests.includes(t));
    const unnecessary = performedTests.filter(t => irrelevant.includes(t));

    // Puanlama
    let score = 100;
    score -= missed.length * 8; // Atlanan kritik tetkik başına -8
    score -= unnecessary.length * 5; // Gereksiz tetkik başına -5
    
    // Tanı doğruluğu (basit kelime eşleştirmesi)
    const diagnosisLower = diagnosisInput.toLowerCase();
    const correctDxLower = currentCase.diagnosis.toLowerCase();
    const dxKeywords = correctDxLower.split(/[\s,()+]+/).filter(w => w.length > 3);
    const matchedKeywords = dxKeywords.filter(kw => diagnosisLower.includes(kw));
    const dxAccuracy = dxKeywords.length > 0 ? (matchedKeywords.length / dxKeywords.length) * 100 : 0;
    
    if (dxAccuracy < 50) score -= 20;
    else if (dxAccuracy < 80) score -= 10;

    score = Math.max(0, Math.min(100, score));

    setReport({
      score,
      performedCorrect,
      missed,
      unnecessary,
      dxAccuracy: Math.round(dxAccuracy),
      diagnosis: currentCase.diagnosis,
      treatment: currentCase.treatment,
      guideline: currentCase.guideline
    });
    setShowFinalReport(true);
  };

  const getTestLabel = (key) => {
    for (const cat of TEST_CATEGORIES) {
      const test = cat.tests.find(t => t.key === key);
      if (test) return test.label;
    }
    return key;
  };

  // ============ VAKA SEÇİM EKRANI ============
  if (!currentCase) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 shadow-2xl shadow-cyan-500/30">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
              KBB Klinik Simülatör
            </h1>
            <p className="text-cyan-300 text-lg font-medium">EBEORL-HNS Standartlarında</p>
            <p className="text-slate-400 mt-2">Otoloji • Rinoloji • Laringoloji • Baş-Boyun • Pediatrik KBB</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Simülasyon Kuralları
            </h2>
            <ul className="space-y-2 text-slate-300 text-sm mb-6">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Rastgele bir KBB vakası başlatılır, sadece şikayet verilir</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Tıbbi öykü, muayene, tetkik ve görüntüleme istemleri butonlarla yapılır</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Her tetkikin maliyet puanı vardır - gereksiz işlem eksi puan</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Tanı + tedavi planını yazıp gönder, AAO-HNS/UpToDate ile karşılaştırma alırsın</li>
            </ul>

            <button
              onClick={startNewCase}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Activity className="w-5 h-5" />
              YENİ VAKA BAŞLAT
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-slate-500 text-xs mt-6">
            ⚠️ Bu sistem eğitim amaçlıdır. Gerçek hasta yönetimi için kılavuz ve uzman görüşü esastır.
          </p>
        </div>
      </div>
    );
  }

  // ============ FİNAL RAPOR EKRANI ============
  if (showFinalReport && report) {
    const scoreColor = report.score >= 80 ? 'emerald' : report.score >= 60 ? 'amber' : 'red';
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Skor */}
          <div className={`bg-gradient-to-br ${scoreColor === 'emerald' ? 'from-emerald-500 to-teal-600' : scoreColor === 'amber' ? 'from-amber-500 to-orange-600' : 'from-red-500 to-rose-600'} rounded-3xl p-8 text-white shadow-2xl mb-6`}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-white/80 text-sm font-medium uppercase tracking-wider">Performans Skoru</p>
                <h1 className="text-7xl font-black tracking-tight">{report.score}<span className="text-4xl text-white/70">/100</span></h1>
                <p className="text-white/90 mt-2 font-medium">
                  {report.score >= 80 ? '🏆 Mükemmel! EBEORL standardında.' : 
                   report.score >= 60 ? '👍 İyi, geliştirilebilir.' :
                   '⚠️ Klinik yaklaşımı gözden geçir.'}
                </p>
              </div>
              <Award className="w-24 h-24 text-white/30" />
            </div>
          </div>

          {/* Tanı */}
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-cyan-600" />
              Doğru Tanı
            </h2>
            <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded-r-lg mb-4">
              <p className="font-bold text-cyan-900 text-lg">{report.diagnosis}</p>
            </div>
            <div className="text-sm text-slate-600">
              <span className="font-semibold">Tanı doğruluk skoru:</span> {report.dxAccuracy}%
              <p className="mt-2 italic">Senin tanın: "{diagnosisInput || 'Belirtilmedi'}"</p>
            </div>
          </div>

          {/* Doğru Yapılanlar */}
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h2 className="text-xl font-bold text-emerald-700 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              1. Doğru Klinik Yaklaşım ({report.performedCorrect.length}/{currentCase.correctApproach.length})
            </h2>
            {report.performedCorrect.length > 0 ? (
              <ul className="space-y-2">
                {report.performedCorrect.map(t => (
                  <li key={t} className="flex items-center gap-2 text-sm text-slate-700 bg-emerald-50 p-2 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    {getTestLabel(t)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-500 text-sm italic">Hiçbir kritik tetkik yapılmadı.</p>
            )}
          </div>

          {/* Atlananlar */}
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h2 className="text-xl font-bold text-amber-700 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              2. Atlanan Kritik Tetkikler ({report.missed.length})
            </h2>
            {report.missed.length > 0 ? (
              <ul className="space-y-2">
                {report.missed.map(t => (
                  <li key={t} className="flex items-center gap-2 text-sm text-slate-700 bg-amber-50 p-2 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    {getTestLabel(t)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-emerald-700 text-sm font-medium">✓ Tüm kritik tetkikler yapıldı!</p>
            )}
          </div>

          {/* Gereksiz */}
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h2 className="text-xl font-bold text-red-700 mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5" />
              3. Gereksiz / Maliyetli Tetkikler ({report.unnecessary.length})
            </h2>
            {report.unnecessary.length > 0 ? (
              <ul className="space-y-2">
                {report.unnecessary.map(t => (
                  <li key={t} className="flex items-center gap-2 text-sm text-slate-700 bg-red-50 p-2 rounded-lg">
                    <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                    {getTestLabel(t)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-emerald-700 text-sm font-medium">✓ Gereksiz tetkik istenmedi!</p>
            )}
            <p className="text-xs text-slate-500 mt-3">
              <DollarSign className="w-3 h-3 inline" /> Toplam maliyet skoru: {totalCost} birim
            </p>
          </div>

          {/* Doğru Tedavi */}
          <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
            <h2 className="text-xl font-bold text-blue-700 mb-3 flex items-center gap-2">
              <Pill className="w-5 h-5" />
              4. EBEORL/AAO-HNS Tedavi Algoritması
            </h2>
            <div className="space-y-3 text-sm">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded-r-lg">
                <p className="font-bold text-blue-900 mb-1">💊 Medikal Tedavi:</p>
                <p className="text-slate-700">{report.treatment.medical}</p>
              </div>
              {report.treatment.surgical && (
                <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg">
                  <p className="font-bold text-purple-900 mb-1 flex items-center gap-1">
                    <Scissors className="w-4 h-4" /> Cerrahi:
                  </p>
                  <p className="text-slate-700">{report.treatment.surgical}</p>
                </div>
              )}
              <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg">
                <p className="font-bold text-amber-900 mb-1 flex items-center gap-1">
                  <Clock className="w-4 h-4" /> Zamanlama:
                </p>
                <p className="text-slate-700">{report.treatment.timing}</p>
              </div>
            </div>
            <p className="text-slate-700 italic text-sm mt-3">Senin önerin: "{treatmentInput || 'Belirtilmedi'}"</p>
          </div>

          {/* Kılavuz */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-xl mb-6 text-white">
            <h2 className="text-xl font-bold text-cyan-300 mb-3">📚 Güncel Kılavuz Referansı</h2>
            <p className="text-slate-200 leading-relaxed text-sm">{report.guideline}</p>
          </div>

          {/* Yeni Vaka */}
          <button
            onClick={startNewCase}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            YENİ VAKA BAŞLAT
          </button>
        </div>
      </div>
    );
  }

  // ============ ANA SİMÜLASYON EKRANI ============
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Üst Bar - Hasta Bilgisi */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 sm:p-6 shadow-xl sticky top-0 z-30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Stethoscope className="w-3 h-3" />
              Aktif Hasta
            </span>
            <div className="flex items-center gap-3 text-xs">
              <span className="bg-amber-500/20 text-amber-300 px-2 py-1 rounded-full flex items-center gap-1">
                <DollarSign className="w-3 h-3" />
                Maliyet: {totalCost}
              </span>
              <span className="bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded-full">
                {performedTests.length} tetkik
              </span>
            </div>
          </div>
          <h1 className="text-lg sm:text-xl font-bold leading-tight">
            <span className="text-cyan-300">{currentCase.age} yaş, {currentCase.gender}</span> — {currentCase.chiefComplaint}
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SOL: TETKİK BUTONLARI */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-600" />
            Muayene & Tetkik İstemleri
          </h2>
          
          {TEST_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            const isExpanded = expandedCategory === idx;
            const colorClass = COLOR_MAP[category.color];
            const headerColor = HEADER_COLOR_MAP[category.color];
            const completedInCategory = category.tests.filter(t => performedTests.includes(t.key)).length;
            
            return (
              <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200">
                <button
                  onClick={() => setExpandedCategory(isExpanded ? null : idx)}
                  className={`w-full ${headerColor} text-white px-4 py-3 flex items-center justify-between font-semibold text-sm`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {category.name}
                    {completedInCategory > 0 && (
                      <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
                        {completedInCategory}/{category.tests.length}
                      </span>
                    )}
                  </div>
                  <ChevronDown_local expanded={isExpanded} />
                </button>
                
                {isExpanded && (
                  <div className="p-2 space-y-1.5 bg-slate-50">
                    {category.tests.map(test => {
                      const isDone = performedTests.includes(test.key);
                      return (
                        <button
                          key={test.key}
                          onClick={() => performTest(test.key, test.label, test.cost)}
                          disabled={isDone}
                          className={`w-full text-left px-3 py-2.5 rounded-lg border-2 text-sm font-medium transition-all flex items-center justify-between ${
                            isDone 
                              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' 
                              : `${colorClass} border-2 hover:shadow-sm active:scale-[0.98]`
                          }`}
                        >
                          <span className="flex-1">{test.label}</span>
                          <div className="flex items-center gap-2 ml-2">
                            <span className={`text-xs px-1.5 py-0.5 rounded ${isDone ? 'bg-slate-200 text-slate-400' : 'bg-white/60'}`}>
                              {test.cost}p
                            </span>
                            {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Tanı & Tedavi Girişi */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border-2 border-cyan-300 mt-4">
            <h3 className="font-bold text-cyan-900 mb-3 flex items-center gap-2">
              <Pill className="w-4 h-4" />
              Tanı & Tedavi Planı
            </h3>
            <textarea
              value={diagnosisInput}
              onChange={(e) => setDiagnosisInput(e.target.value)}
              placeholder="Klinik tanın..."
              className="w-full p-3 border border-slate-300 rounded-lg text-sm mb-2 resize-none"
              rows="2"
            />
            <textarea
              value={treatmentInput}
              onChange={(e) => setTreatmentInput(e.target.value)}
              placeholder="Tedavi planın (medikal/cerrahi)..."
              className="w-full p-3 border border-slate-300 rounded-lg text-sm mb-3 resize-none"
              rows="3"
            />
            <button
              onClick={generateReport}
              disabled={!diagnosisInput.trim()}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" />
              VAKAYI BİTİR & RAPOR AL
            </button>
          </div>

          <button
            onClick={() => { if(confirm('Bu vakayı bırakıp yeni vakaya geçmek istediğine emin misin?')) startNewCase(); }}
            className="w-full text-slate-500 hover:text-slate-700 text-sm py-2"
          >
            🔄 Vakayı sıfırla / Yeni vaka
          </button>
        </div>

        {/* SAĞ: KLİNİK BULGU PANELİ */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-600" />
            Klinik Bulgular Paneli
          </h2>
          
          <div className="bg-slate-900 rounded-xl shadow-lg overflow-hidden border border-slate-700">
            <div className="bg-slate-800 px-4 py-2 text-cyan-300 text-xs font-mono border-b border-slate-700 flex items-center justify-between">
              <span>📋 HASTA DOSYASI</span>
              <span>{findings.length} kayıt</span>
            </div>
            
            <div className="p-4 max-h-[600px] overflow-y-auto space-y-3">
              {findings.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Stethoscope className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm italic">Henüz tetkik yapılmadı.</p>
                  <p className="text-xs mt-2 text-slate-500">Sol panelden anamnez ve muayene başlat.</p>
                </div>
              ) : (
                findings.map((f, idx) => (
                  <div key={idx} className="bg-slate-800/80 rounded-lg p-3 border-l-4 border-cyan-500">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-cyan-300 text-sm">{f.label}</h4>
                      <span className="text-xs text-slate-500">{f.timestamp}</span>
                    </div>
                    <p className="text-slate-200 text-xs leading-relaxed whitespace-pre-wrap font-mono">{f.result}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Acil Uyarı */}
          {currentCase.severity === 'urgent' && performedTests.length > 8 && !diagnosisInput && (
            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 mt-4 flex gap-3">
              <AlertOctagon className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold text-red-900">⚠️ Acil Vaka Uyarısı</p>
                <p className="text-red-700 mt-1">Bu vakada zaman kritik. Tanı ve tedaviyi belirleme zamanı geldi.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChevronDown_local({ expanded }) {
  return (
    <svg className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
