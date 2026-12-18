"use strict";

const CONTACT_EMAIL = "iletisim@filamenttest.tr";

const I18N = {
  tr: {
    pageTitle: "3D Filament Fiyatları & Testleri (TL/kg) | FilamentTest",
    skipToContent: "İçeriğe geç",
    brandTag: "TL/kg Fiyat & Test",
    aboutBtn: "Amacımız",
    suggestBtn: "Bildir & Öner",
    suggestTitle: "Geri Bildirim, Hata & Öneri",
    suggestDesc:
      "Yanlış fiyat, kırık link, yeni satıcı önerisi veya gözden kaçan bir detay varsa buradan hemen iletebilirsiniz.",
    fbTopicBug: "Hata / Yanlış Fiyat",
    fbTopicStore: "Yeni Satıcı Öner",
    fbTopicIdea: "Fikir & İletişim",
    fbRefLabel: "İlgili link veya ürün adı (isteğe bağlı)",
    fbRefPlaceholder: "Örn: https://... veya marka / ürün adı",
    fbNoteLabel: "Kısa notunuz",
    fbNotePlaceholder: "Fiyat farkı, eksik satıcı, renk geçiş hatası veya önerinizi yazın...",
    fbGithubBtn: "GitHub'da Bildir ↗",
    copyEmail: "Kopyala",
    copiedEmail: "Kopyalandı",
    sendEmail: "E-posta ile Gönder",
    mailSubject: "FilamentTest.tr - Geri Bildirim",
    heroTitle: "Türkiye 3D Filament Fiyatları",
    heroDesc:
      "Satıcılar arası gerçek birim maliyeti tek tabloda görün. Tüm ürünler ağırlığa göre otomatik olarak TL/kg cinsinden hesaplanır.",
    kpiCheapest: "En Ucuz Stokta (TL/kg)",
    kpiInStock: "Stokta Ürün",
    kpiTotalOf: "Toplam {total} kayıt",
    kpiSellers: "Aktif Satıcı",
    kpiSellersSub: "Doğrulanmış kaynak",
    kpiUpdated: "Son Güncelleme",
    kpiUpdatedLive: "Güncel veri",
    kpiUpdatedSample: "Örnek veri",
    allMaterials: "Tümü",
    allSellers: "Tüm Satıcılar",
    sellerSearchPlaceholder: "Satıcı ara...",
    sellerNoMatch: "Satıcı bulunamadı",
    searchPlaceholder: "Marka, ürün veya renk ara...",
    sortKgAsc: "TL/kg (En Ucuz)",
    sortKgDesc: "TL/kg (En Pahalı)",
    sortPriceAsc: "Fiyat (En Ucuz)",
    sortPriceDesc: "Fiyat (En Pahalı)",
    inStockOnly: "Sadece stokta",
    includeTransition: "Renk Geçiş / Outlet dahil",
    transitionOnly: "Sadece Renk Geçiş / Outlet",
    resetFilters: "Sıfırla",
    resultsCount: "{shown} / {total} ürün gösteriliyor",
    colProduct: "Ürün",
    colSeller: "Satıcı",
    colMaterial: "Malzeme",
    colWeight: "Ağırlık",
    colPrice: "Fiyat",
    colPriceKg: "TL / kg",
    colRating: "Test Puanı",
    colStock: "Durum",
    colLink: "Satıcı",
    inStock: "Stokta",
    outOfStock: "Tükendi",
    bestBadge: "En İyi",
    goToSeller: "Siteye Git",
    loading: "Veriler yükleniyor...",
    emptyResults: "Seçili filtrelere uygun ürün bulunamadı. Filtreleri sıfırlamayı deneyin.",
    loadError: "Veriler yüklenemedi. Sayfayı yerel sunucu veya GitHub Pages üzerinden açın.",
    themeToggleLabel: "Koyu / Açık tema değiştir",
    footerDisclaimer:
      "FilamentTest.tr • Fiyatlar bilgi amaçlıdır; satın almadan önce satıcı sayfasını kontrol edin.",
    ecoTitle: "HaYTooL Ekosistemi",
    ecoSub: "Ücretsiz ve gizlilik odaklı diğer araçlarım ve projelerim",
    ecoPortalBtn: "HaYTooL PoRTaL ↗",
    ecoBadgeSite: "Web Sitesi",
    ecoBadgeCode: "Açık Kaynak",
    ecoPortalDesc: "Tüm HaYTooL yazılımları, araçları ve projeleri tek merkezde.",
    ecoGithubDesc: "Yeni sürümler, kaynak kodlar ve geliştirilen diğer projeleri takip edin.",
    rail3dTag: "3D Araç",
    railStlTitle: "STL Bölücü",
    railStlDesc: "Büyük STL dosyalarını 3D tablaya göre böl, hizalama pimi ekle ve ZIP indir.",
    toolsNavBtn: "3D Araçlar",
    toolsStlName: "STL Bölücü & Parçalayıcı",
    toolsGolgeName: "Gölge Lambası Stüdyosu",
    toolsCalibName: "CalibRing XY",
    toolsQualityName: "Filament Kalite Testi",
    toolsAllLink: "Tüm 3D Araçlar →",
    railGolgeTitle: "Gölge Lambası",
    railGolgeDesc: "Tarayıcıda çalışan, %100 çevrimdışı 3B Gölge Lambası & STL/3MF/SVG tasarım stüdyosu.",
    railCalibDesc: "Orca Slicer & Bambu Studio için hassas XY Kontur ve Delik Telafisi kalibrasyon stüdyosu.",
    railOpenBtn: "Ücretsiz Aç ↗",
    hwP3CSub: "Çok malzemeli F/P",
    hwH3CSub: "Çok malzemeli amiral",
    hwH2Sub: "Kişisel üretim merkezi",
    hwX2DSub: "Çift nozullu 3D yazıcı",
    hwP2SSub: "Çok yönlü F/P iş gücü",
    hwP1Sub: "Çok yönlü CoreXY",
    hwA2LSub: "Mega hacimli 3D yazıcı",
    hwA1Sub: "Tam boy çok renkli",
    hwA1MiniSub: "Giriş seviyesi efsane",
    hwX1CSub: "Amiral gemisi CoreXY",
    hwInspectBtn: "İncele ↗",
    shareFilter: "Filtre Linkini Kopyala",
    shareCopied: "Link Kopyalandı ✓",
    scrollTopLabel: "Yukarı çık",
    historyTitle: "Fiyat Geçmişi (En Ucuz / En Pahalı)",
    historyDays: "{n} gün kayıtlı",
    historyShowMax: "En Pahalı çizgisini göster",
    historyMinLabel: "En Ucuz Zaman (TL/kg)",
    historyAvgLabel: "Güncel Ortalama (TL/kg)",
    historyMaxLabel: "En Pahalı Zaman (TL/kg)",
    historySingleDayNote: "İlk gün verisi kaydedildi. Her fiyat güncellemesinde zaman çizgisi otomatik uzar.",
    historyMultiDayNote: "Yeşil çizgi günün en ucuz stokta TL/kg fiyatını, turuncu çizgi ortalama TL/kg fiyatını gösterir. Detay için noktaların üzerine gelin.",
    historyEmpty: "Bu malzeme için henüz fiyat geçmişi kaydı yok.",
    historyTooltipMin: "En Ucuz",
    historyTooltipAvg: "Ortalama",
    historyTooltipMax: "En Pahalı",
    ihpLowestBadge: "En Dip Fiyat",
    ihpHighestBadge: "En Yüksek",
    ihpFirstBadge: "İlk Kayıt",
    ihpMidBadge: "Takip Ediliyor",
    ihpCurrent: "Şu an",
    ihpFirstHint: "Her güncellemede tarihçe otomatik birikir",
    guideTitle: "3D Filament Seçim Rehberi ve TL/kg Karşılaştırma",
    guideIntro:
      "Türkiye'de 3D yazıcı filamenti alırken yalnızca etiket fiyatına bakmak yanıltıcı olabilir; çünkü makaralar 250 g, 500 g, 750 g, 1 kg veya 3 kg olarak satılır. FilamentTest.tr, 80'den fazla doğrulanmış Türkiye satıcısındaki tüm ürünleri ağırlığa göre otomatik olarak TL/kg birim maliyetine dönüştürerek adil karşılaştırma yapmanızı sağlar.",
    guidePlaTitle: "PLA ve PLA+ (Hyper PLA)",
    guidePlaDesc:
      "Düşük baskı sıcaklığı (195–220 °C), neredeyse sıfır çekme ve kolay tabla yapışması sayesinde yeni başlayanlar, figürler ve prototipler için en yaygın tercihtir. PLA+ ve Hyper PLA serileri standart PLA'ya göre daha yüksek darbe dayanımı ve hızlı baskı akışı sunar.",
    guidePetgTitle: "PETG Filament",
    guidePetgDesc:
      "PLA'nın kolay basılabilirliği ile ABS'nin ısı ve nem dayanımı arasında dengeli bir mühendislik malzemesidir. Mekanik parçalar, dış ortam aparatları ve esnekliğe ihtiyaç duyan fonksiyonel baskılar için idealdir; kapalı kabin gerektirmez.",
    guideAbsTitle: "ABS, ASA ve TPU",
    guideAbsDesc:
      "ABS ve UV dayanımlı ASA, yüksek sıcaklık ve dış mekan dayanımı gerektiren otomotiv veya teknik parçalarda (kapalı kabinle) tercih edilir. TPU ise 89A–98A sertlik değerleriyle esnek conta, kılıf ve darbe emici parçalar üretmek için kullanılır.",
    faq1Q: "TL/kg birim fiyatı nasıl hesaplanır?",
    faq1A:
      "Her ürünün güncel satış fiyatı gram cinsinden net filament ağırlığına bölünüp 1000 ile çarpılır. Örneğin 750 gramlık bir makaranın 300 TL olması, kilogram bazında 400 TL/kg maliyet anlamına gelir.",
    faq2Q: "Renk geçişli, defolu ve outlet filamentler neden varsayılan olarak gizli?",
    faq2A:
      "Üretim hattında renk değişimi sırasında çıkan ColorShift, üretim geçişli veya outlet makaralar standart tek renk filamentlerden daha ucuzdur. Normal fiyat sıralamasını bozmamak için ayrı filtrelenir; üstteki 'Renk Geçiş / Outlet dahil' kutusundan tek tıkla açılabilir.",
    faq3Q: "Bir ürünün geçmişte en ucuz ne kadar olduğunu nasıl görebilirim?",
    faq3A:
      "Tablodaki herhangi bir ürün satırının üzerine fare ile geldiğinizde (mobilde TL/kg fiyatına dokunduğunuzda) o ürüne özel şimdiye kadarki en ucuz ve en pahalı fiyat kartı açılır. Üstteki Fiyat Geçmişi panelinden ise malzeme bazlı genel piyasa ortalamasını izleyebilirsiniz.",
    loadMore: "Daha Fazla Göster ({shown} / {total})",
    matMatrixTitle: "Filament Teknik Özellikleri Karşılaştırma Tablosu (PLA / PLA+ / PETG / ABS / ASA / PC-ABS / TPU)",
    matEase: "Kolaylık",
    matImpact: "Darbe",
    matUv: "UV",
    matFlex: "Esneklik",
    matNozzle: "Ekstrüder",
    matBed: "Tabla",
    matHeat: "Isı Dayanımı",
    nearestBtn: "En Yakın Filamentçi",
    calcBtn: "Maliyet Hesapla",
    allBrands: "Tüm Markalar",
    brandSearchPlaceholder: "Marka ara...",
    brandNoMatch: "Marka bulunamadı",
    allColors: "Tüm Renkler",
    colorSearchPlaceholder: "Renk ara...",
    colorNoMatch: "Renk bulunamadı",
    dropsOnly: "Fiyatı düşenler",
    lowShipOnly: "≤1.500₺ Kargo",
    testedOnly: "✓ Test edilenler",
    testVerifiedPill: "✓ Bağımsız Baskı Testi",
    testBadgeLabel: "✓ Test Edildi",
    calcTitle: "3D Baskı Maliyet Hesaplayıcı",
    calcDesc: "Gramaj, canlı en ucuz filament fiyatı, elektrik ve fire payına göre gerçek baskı maliyetinizi hesaplayın.",
    calcKgPrice: "Filament (TL / kg)",
    calcPrinter: "Yazıcı Modeli (Otomatik Ortalama Watt)",
    calcPrinterCustom: "Özel / Elle Watt Gir",
    calcGrams: "Model Ağırlığı (gram)",
    calcHours: "Baskı Süresi (saat)",
    calcWatts: "Yazıcı Gücü (Watt)",
    calcKwh: "Elektrik (TL / kWh)",
    calcWaste: "Fire / Hata Payı (%)",
    calcMargin: "Kâr Marjı (% — satış fiyatı önerisi için)",
    calcOutFil: "Filament",
    calcOutElec: "Elektrik",
    calcOutTotal: "Toplam Maliyet",
    calcOutSale: "Önerilen Satış",
    welcomePill: "filamenttest.tr • Bağımsız Test Laboratuvarı",
    welcomeStatSellers: "Türkiye Satıcısı",
    welcomeStatSpools: "Canlı Filament",
    welcomeStatUnit: "Gerçek Birim Fiyat",
    welcomeTitle: "Filamentleri Sizin Yerinize Biz Test Ediyoruz",
    welcomeDesc:
      "Yeni bir makarada saatlerce kalibrasyon yapmak, tıkanan nozul ve çöpe giden baskılarla zaman kaybetmeyin diye filamentleri hem giriş seviyesi hem üst düzey 3D yazıcılarda (Bambu Lab, Creality vb.) bizzat basıyoruz. Çap tutarlılığı, katman kalitesi, ipliklenme (stringing), tabla yapışması ve PETG/ABS/ASA'da büzüşme (warping) sonuçlarını 80+ Türkiye satıcısındaki canlı TL/kg fiyatlarıyla tek tabloda paylaşıyoruz.",
    welcomeFeat1T: "Giriş & Üst Düzey Yazıcılar",
    welcomeFeat1D: "Bambu Lab, Creality vb. gerçek baskı",
    welcomeFeat2T: "5 Nokta Teknik Kontrol",
    welcomeFeat2D: "Yapışma, büzüşme, ipliklenme & çap",
    welcomeFeat3T: "80+ Mağaza Canlı TL/kg",
    welcomeFeat3D: "Her sabah otomatik, %100 bağımsız",
    welcomeNever: "Bir daha gösterme",
    welcomeStart: "Testleri & Fiyatları Gör →",
    dealsStripTitle: "▼ Günün En Büyük İndirimleri",
    dealsAllBtn: "Tüm İndirimler →",
    cmpClear: "Temizle",
    cmpOpen: "Kıyasla",
    cmpCopy: "Özeti Kopyala",
    cmpTitle: "Yan Yana Filament Karşılaştırma",
    cmpSub: "Birim maliyet (TL/kg), test puanı ve baskı karakteristiği yan yana.",
  },
  en: {
    pageTitle: "Turkey 3D Filament Prices & Tests (TRY/kg) | FilamentTest",
    skipToContent: "Skip to content",
    brandTag: "TRY/kg Price & Test",
    aboutBtn: "Our Mission",
    suggestBtn: "Feedback & Report",
    suggestTitle: "Feedback, Bug Report & Suggestions",
    suggestDesc:
      "Spotted a wrong price, broken link, missing store, or have an idea? Let us know directly from here.",
    fbTopicBug: "Bug / Wrong Price",
    fbTopicStore: "Suggest Store",
    fbTopicIdea: "Idea & Contact",
    fbRefLabel: "Related URL or product name (optional)",
    fbRefPlaceholder: "e.g. https://... or brand / product name",
    fbNoteLabel: "Your message",
    fbNotePlaceholder: "Describe the price mismatch, missing store, or suggestion...",
    fbGithubBtn: "Report on GitHub ↗",
    copyEmail: "Copy",
    copiedEmail: "Copied",
    sendEmail: "Send via Email",
    mailSubject: "FilamentTest.tr - Feedback",
    heroTitle: "Turkey 3D Filament Prices",
    heroDesc:
      "Compare real unit costs across Turkish 3D filament sellers in one table. Every listing is normalized to TRY/kg by weight.",
    kpiCheapest: "Cheapest In Stock (TRY/kg)",
    kpiInStock: "In Stock",
    kpiTotalOf: "Out of {total} listings",
    kpiSellers: "Active Sellers",
    kpiSellersSub: "Verified sources",
    kpiUpdated: "Last Updated",
    kpiUpdatedLive: "Live data",
    kpiUpdatedSample: "Sample data",
    allMaterials: "All",
    allSellers: "All Sellers",
    sellerSearchPlaceholder: "Search seller...",
    sellerNoMatch: "No seller found",
    searchPlaceholder: "Search brand, product, or color...",
    sortKgAsc: "TRY/kg (Lowest)",
    sortKgDesc: "TRY/kg (Highest)",
    sortPriceAsc: "Price (Lowest)",
    sortPriceDesc: "Price (Highest)",
    inStockOnly: "In stock only",
    includeTransition: "Include Transition / Outlet",
    transitionOnly: "Transition / Outlet only",
    resetFilters: "Reset",
    resultsCount: "Showing {shown} of {total} listings",
    colProduct: "Product",
    colSeller: "Seller",
    colMaterial: "Material",
    colWeight: "Weight",
    colPrice: "Price",
    colPriceKg: "TRY / kg",
    colRating: "Test Score",
    colStock: "Status",
    colLink: "Seller",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    bestBadge: "Best",
    goToSeller: "Visit Store",
    loading: "Loading prices...",
    emptyResults: "No listings match your current filters. Try resetting filters.",
    loadError: "Could not load data. Open this site via a local server or GitHub Pages.",
    themeToggleLabel: "Toggle dark or light theme",
    footerDisclaimer:
      "FilamentTest.tr • Prices are for reference only; verify on the seller's page before purchasing.",
    ecoTitle: "HaYTooL Ecosystem",
    ecoSub: "My other free, privacy-first tools and projects",
    ecoPortalBtn: "HaYTooL PoRTaL ↗",
    ecoBadgeSite: "Website",
    ecoBadgeCode: "Open Source",
    ecoPortalDesc: "All HaYTooL apps, tools, and projects in one portal.",
    ecoGithubDesc: "Follow new releases, source code, and upcoming open-source projects.",
    rail3dTag: "3D Tool",
    railStlTitle: "STL Splitter",
    railStlDesc: "Split oversized STL models to fit your build plate with dowel pins & ZIP export.",
    toolsNavBtn: "3D Tools",
    toolsStlName: "STL Splitter Studio",
    toolsGolgeName: "Shadow Lamp Studio",
    toolsCalibName: "CalibRing XY",
    toolsQualityName: "Filament Quality Lab",
    toolsAllLink: "All 3D Tools →",
    railGolgeTitle: "Shadow Lamp Studio",
    railGolgeDesc: "100% offline browser-based 3D Shadow Lamp & STL/3MF/SVG design studio.",
    railCalibDesc: "Precision XY Contour & Hole Compensation calibration studio for Orca & Bambu Studio.",
    railOpenBtn: "Open Free ↗",
    hwP3CSub: "Best value multi-material",
    hwH3CSub: "Flagship multi-material",
    hwH2Sub: "Personal manufacturing hub",
    hwX2DSub: "Dual-nozzle 3D printer",
    hwP2SSub: "All-round best value",
    hwP1Sub: "Versatile workhorse",
    hwA2LSub: "Mega-size 3D printer",
    hwA1Sub: "Full-size gateway printer",
    hwA1MiniSub: "Entry-level legend",
    hwX1CSub: "Flagship CoreXY printer",
    hwInspectBtn: "Explore ↗",
    shareFilter: "Copy Filter Link",
    shareCopied: "Link Copied ✓",
    scrollTopLabel: "Back to top",
    historyTitle: "Price History (Lowest / Highest)",
    historyDays: "{n} days logged",
    historyShowMax: "Show Highest line",
    historyMinLabel: "Lowest Recorded (TRY/kg)",
    historyAvgLabel: "Current Average (TRY/kg)",
    historyMaxLabel: "Highest Recorded (TRY/kg)",
    historySingleDayNote: "Baseline day logged. Every price update automatically extends the timeline.",
    historyMultiDayNote: "Teal line tracks daily lowest in-stock TRY/kg; amber line tracks daily average. Hover points for details.",
    historyEmpty: "No price history recorded for this material yet.",
    historyTooltipMin: "Lowest",
    historyTooltipAvg: "Average",
    historyTooltipMax: "Highest",
    ihpLowestBadge: "All-Time Low",
    ihpHighestBadge: "All-Time High",
    ihpFirstBadge: "First Record",
    ihpMidBadge: "Tracked",
    ihpCurrent: "Now",
    ihpFirstHint: "History grows automatically on each update",
    guideTitle: "3D Filament Buying Guide & TRY/kg Comparison",
    guideIntro:
      "Comparing 3D printer filaments by sticker price alone can be misleading because spools come in 250 g, 500 g, 750 g, 1 kg, and 3 kg weights. FilamentTest.tr normalizes listings from 80+ verified Turkish stores into real TRY/kg unit costs for fair side-by-side comparison.",
    guidePlaTitle: "PLA & PLA+ (Hyper PLA)",
    guidePlaDesc:
      "Low printing temperatures (195–220 °C), minimal warping, and effortless bed adhesion make PLA the go-to choice for beginners, figurines, and rapid prototypes. PLA+ and Hyper PLA blends improve toughness and high-speed flow.",
    guidePetgTitle: "PETG Filament",
    guidePetgDesc:
      "Bridges the gap between PLA's ease of printing and ABS's thermal and moisture resistance. Ideal for mechanical brackets, outdoor parts, and durable everyday prints without needing an enclosure.",
    guideAbsTitle: "ABS, ASA & TPU",
    guideAbsDesc:
      "ABS and UV-resistant ASA excel in high-heat and outdoor functional parts when printed in an enclosed chamber. Flexible TPU (89A–98A) is used for gaskets, phone cases, and impact-absorbing components.",
    faq1Q: "How is the TRY/kg unit price calculated?",
    faq1A:
      "Each spool's live price is divided by its net weight in grams and multiplied by 1000. For example, a 750 g spool priced at 300 TRY equals 400 TRY/kg.",
    faq2Q: "Why are transition, ColorShift, and outlet spools hidden by default?",
    faq2A:
      "Color-change and outlet spools are priced well below standard single-color rolls. Hiding them by default keeps comparisons fair, and you can include them anytime with one click.",
    faq3Q: "How can I see a product's all-time lowest and highest price?",
    faq3A:
      "Hover over any product row on desktop (or tap its TRY/kg price on mobile) to open that item's all-time low, all-time high, and price range card. Use the Price History bar above for overall market averages.",
    loadMore: "Load More ({shown} / {total})",
    matMatrixTitle: "Filament Technical Comparison Table (PLA / PLA+ / PETG / ABS / ASA / PC-ABS / TPU)",
    matEase: "Print Ease",
    matImpact: "Impact",
    matUv: "UV",
    matFlex: "Flex",
    matNozzle: "Nozzle",
    matBed: "Bed",
    matHeat: "Heat Resist",
    nearestBtn: "Nearest Store",
    calcBtn: "Cost Calculator",
    allBrands: "All Brands",
    brandSearchPlaceholder: "Search brand...",
    brandNoMatch: "No brand found",
    allColors: "All Colors",
    colorSearchPlaceholder: "Search color...",
    colorNoMatch: "No color found",
    dropsOnly: "Price Drops",
    lowShipOnly: "≤1,500₺ Shipping",
    testedOnly: "✓ Tested only",
    testVerifiedPill: "✓ Independent Print Test",
    testBadgeLabel: "✓ Tested",
    calcTitle: "3D Print Cost Calculator",
    calcDesc: "Calculate real print cost using model weight, live cheapest filament price, electricity, and waste factor.",
    calcKgPrice: "Filament (TRY / kg)",
    calcPrinter: "Printer Model (Auto Avg. Watts)",
    calcPrinterCustom: "Custom / Enter Watts Manually",
    calcGrams: "Model Weight (grams)",
    calcHours: "Print Time (hours)",
    calcWatts: "Printer Power (Watts)",
    calcKwh: "Electricity (TRY / kWh)",
    calcWaste: "Waste / Failure Margin (%)",
    calcMargin: "Profit Margin (% — suggested sale price)",
    calcOutFil: "Filament",
    calcOutElec: "Electricity",
    calcOutTotal: "Total Cost",
    calcOutSale: "Suggested Price",
    welcomePill: "filamenttest.tr • Independent Test Lab",
    welcomeStatSellers: "Turkish Stores",
    welcomeStatSpools: "Live Filaments",
    welcomeStatUnit: "True Unit Cost",
    welcomeTitle: "We Test Filaments So You Don't Have To",
    welcomeDesc:
      "Don't waste hours calibrating every new spool or losing money to clogs and failed prints. We physically test filaments across both entry-level and flagship 3D printers (Bambu Lab, Creality, etc.) — sharing diameter consistency, layer quality, stringing, bed adhesion, and warping alongside live TRY/kg prices from 80+ Turkish stores.",
    welcomeFeat1T: "Entry & Flagship Printers",
    welcomeFeat1D: "Real prints on Bambu Lab, Creality & more",
    welcomeFeat2T: "5-Point Lab Check",
    welcomeFeat2D: "Adhesion, warping, stringing & tolerance",
    welcomeFeat3T: "80+ Stores Live TRY/kg",
    welcomeFeat3D: "Updated daily, 100% independent",
    welcomeNever: "Don't show again",
    welcomeStart: "Explore Tests & Prices →",
    dealsStripTitle: "▼ Biggest Price Drops Today",
    dealsAllBtn: "View All Drops →",
    cmpClear: "Clear",
    cmpOpen: "Compare",
    cmpCopy: "Copy Summary",
    cmpTitle: "Side-by-Side Filament Comparison",
    cmpSub: "Compare real TRY/kg unit cost, test score, and print specs side by side.",
  },
};

const state = {
  lang: "tr",
  theme: "dark",
  sellersById: {},
  items: [],
  updatedAt: null,
  isSampleData: false,
  selectedMaterial: "",
  selectedSeller: "",
  selectedBrand: "",
  selectedColor: "",
  sortKey: "price_per_kg",
  sortDir: "asc",
  urlReady: false,
  fbTopic: "bug",
  historyData: null,
  reviews: [],
  historyMat: "ALL",
  historyShowMax: false,
  showUpdatedTime: false,
  filteredRows: [],
  renderedCount: 0,
  compareKeys: [],
  compareMap: {},
  bestVisibleKg: Number.POSITIVE_INFINITY,
};

const els = {
  langButtons: document.querySelectorAll(".lang-btn"),
  themeToggle: document.getElementById("theme-toggle"),
  kpiCheapestPla: document.getElementById("kpi-cheapest-pla"),
  kpiCheapestPlaMeta: document.getElementById("kpi-cheapest-pla-meta"),
  kpiCheapestPetg: document.getElementById("kpi-cheapest-petg"),
  kpiCheapestPetgMeta: document.getElementById("kpi-cheapest-petg-meta"),
  kpiCheapestAbs: document.getElementById("kpi-cheapest-abs"),
  kpiCheapestAbsMeta: document.getElementById("kpi-cheapest-abs-meta"),
  kpiCheapestAsa: document.getElementById("kpi-cheapest-asa"),
  kpiCheapestAsaMeta: document.getElementById("kpi-cheapest-asa-meta"),
  kpiCheapestTpu: document.getElementById("kpi-cheapest-tpu"),
  kpiCheapestTpuMeta: document.getElementById("kpi-cheapest-tpu-meta"),
  kpiPlaBtn: document.getElementById("kpi-pla-btn"),
  kpiPetgBtn: document.getElementById("kpi-petg-btn"),
  kpiAbsBtn: document.getElementById("kpi-abs-btn"),
  kpiAsaBtn: document.getElementById("kpi-asa-btn"),
  kpiTpuBtn: document.getElementById("kpi-tpu-btn"),
  kpiInStock: document.getElementById("kpi-instock"),
  kpiTotalMeta: document.getElementById("kpi-total-meta"),
  kpiSellers: document.getElementById("kpi-sellers"),
  kpiUpdated: document.getElementById("kpi-updated"),
  kpiUpdatedSub: document.getElementById("kpi-updated-sub"),
  materialPills: document.getElementById("material-pills"),
  search: document.getElementById("search-input"),
  sellerWrap: document.getElementById("seller-filter"),
  sellerBtn: document.getElementById("seller-filter-btn"),
  sellerLabel: document.getElementById("seller-filter-label"),
  sellerMenu: document.getElementById("seller-filter-menu"),
  sellerSearch: document.getElementById("seller-search-input"),
  sellerOptionsList: document.getElementById("seller-options-list"),
  brandSelect: document.getElementById("brand-select"),
  brandWrap: document.getElementById("brand-dropdown"),
  brandBtn: document.getElementById("brand-dropdown-btn"),
  brandLabel: document.getElementById("brand-dropdown-label"),
  brandMenu: document.getElementById("brand-dropdown-menu"),
  brandSearch: document.getElementById("brand-search-input"),
  brandList: document.getElementById("brand-options-list"),
  colorSelect: document.getElementById("color-select"),
  colorWrap: document.getElementById("color-dropdown"),
  colorBtn: document.getElementById("color-dropdown-btn"),
  colorLabel: document.getElementById("color-dropdown-label"),
  colorMenu: document.getElementById("color-dropdown-menu"),
  colorSearch: document.getElementById("color-search-input"),
  colorList: document.getElementById("color-options-list"),
  sort: document.getElementById("sort-select"),
  inStockOnly: document.getElementById("instock-only"),
  testedOnly: document.getElementById("tested-only"),
  dropsOnly: document.getElementById("drops-only"),
  lowShipOnly: document.getElementById("low-ship-only"),
  reviewModal: document.getElementById("review-modal"),
  reviewClose: document.getElementById("review-close"),
  reviewTitle: document.getElementById("review-modal-title"),
  reviewSub: document.getElementById("review-modal-sub"),
  reviewSpecs: document.getElementById("review-specs"),
  reviewSummary: document.getElementById("review-summary"),
  reviewFoot: document.getElementById("review-foot"),
  reviewPhotoWrap: document.getElementById("review-photo-wrap"),
  reviewPhotoImg: document.getElementById("review-photo-img"),
  dealsStrip: document.getElementById("deals-strip"),
  dealsGrid: document.getElementById("deals-grid"),
  dealsAllBtn: document.getElementById("deals-all-btn"),
  compareBar: document.getElementById("compare-bar"),
  comparePills: document.getElementById("compare-pills"),
  compareClearBtn: document.getElementById("compare-clear-btn"),
  compareOpenBtn: document.getElementById("compare-open-btn"),
  compareModal: document.getElementById("compare-modal"),
  compareClose: document.getElementById("compare-close"),
  compareCopyBtn: document.getElementById("compare-copy-btn"),
  compareGrid: document.getElementById("compare-grid"),
  sellerInfoPopover: document.getElementById("seller-info-popover"),
  includeTransition: document.getElementById("include-transition"),
  transitionOnly: document.getElementById("transition-only"),
  calcBtn: document.getElementById("calc-btn"),
  calcModal: document.getElementById("calc-modal"),
  calcClose: document.getElementById("calc-close"),
  calcPresets: document.getElementById("calc-presets"),
  calcPrinter: document.getElementById("calc-printer"),
  calcKgPrice: document.getElementById("calc-kg-price"),
  calcGrams: document.getElementById("calc-grams"),
  calcHours: document.getElementById("calc-hours"),
  calcWatts: document.getElementById("calc-watts"),
  calcKwh: document.getElementById("calc-kwh"),
  calcWaste: document.getElementById("calc-waste"),
  calcMargin: document.getElementById("calc-margin"),
  calcOutFil: document.getElementById("calc-out-fil"),
  calcOutElec: document.getElementById("calc-out-elec"),
  calcOutTotal: document.getElementById("calc-out-total"),
  calcOutSale: document.getElementById("calc-out-sale"),
  resetBtn: document.getElementById("reset-filters"),
  resultsCount: document.getElementById("results-count"),
  shareLinkBtn: document.getElementById("share-link-btn"),
  scrollTopBtn: document.getElementById("scroll-top-btn"),
  tbody: document.getElementById("price-tbody"),
  loadMoreWrap: document.getElementById("load-more-wrap"),
  loadMoreBtn: document.getElementById("load-more-btn"),
  sortHeaders: document.querySelectorAll("thead th.sortable"),
  suggestBtn: document.getElementById("suggest-btn"),
  suggestModal: document.getElementById("suggest-modal"),
  suggestClose: document.getElementById("suggest-close"),
  contactEmailText: document.getElementById("contact-email-text"),
  copyEmailBtn: document.getElementById("copy-email-btn"),
  mailtoLink: document.getElementById("mailto-link"),
  githubIssueLink: document.getElementById("github-issue-link"),
  fbTopicBtns: document.querySelectorAll("[data-fb-topic]"),
  fbRefInput: document.getElementById("fb-ref-input"),
  fbNoteInput: document.getElementById("fb-note-input"),
  historyToggle: document.getElementById("history-toggle"),
  historyBody: document.getElementById("history-body"),
  historyDaysBadge: document.getElementById("history-days-badge"),
  historyMatPills: document.getElementById("history-mat-pills"),
  historyShowMax: document.getElementById("history-show-max"),
  histMinVal: document.getElementById("hist-min-val"),
  histMinMeta: document.getElementById("hist-min-meta"),
  histAvgVal: document.getElementById("hist-avg-val"),
  histAvgMeta: document.getElementById("hist-avg-meta"),
  histMaxVal: document.getElementById("hist-max-val"),
  histMaxMeta: document.getElementById("hist-max-meta"),
  historyChartBox: document.getElementById("history-chart-box"),
  historyTooltip: document.getElementById("history-tooltip"),
  historyNote: document.getElementById("history-note"),
  itemHistPopover: document.getElementById("item-history-popover"),
  matInfoPopover: document.getElementById("mat-info-popover"),
  matMatrixTable: document.getElementById("mat-matrix-table"),
};

function t(key, vars) {
  const dict = I18N[state.lang] || I18N.tr;
  let text = dict[key] || I18N.tr[key] || key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      text = text.replace(`{${k}}`, String(vars[k]));
    });
  }
  return text;
}

function safeUrl(raw) {
  try {
    const parsed = new URL(String(raw || ""));
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch (e) {}
  return "#";
}

function appendUtm(raw) {
  const clean = safeUrl(raw);
  if (clean === "#") return "#";
  try {
    const u = new URL(clean);
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", "filamenttest.tr");
    }
    return u.toString();
  } catch (e) {
    return clean;
  }
}

const CUSTOM_FAVICON_URLS = {
  "refilfilament.com":
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0ea5e9"/><text x="16" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#ffffff">R</text></svg>'
    ),
  "solvix.com.tr":
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#6366f1"/><text x="16" y="22.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#ffffff">S</text></svg>'
    ),
};

function getFaviconUrl(sellerUrl) {
  try {
    const parsed = new URL(String(sellerUrl || ""));
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (CUSTOM_FAVICON_URLS[host]) return CUSTOM_FAVICON_URLS[host];
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsed.hostname)}&sz=32`;
    }
  } catch (e) {}
  return "";
}

function calcPricePerKg(item) {
  const weight = Number(item.weight_g);
  const price = Number(item.price_try);
  if (!Number.isFinite(weight) || weight <= 0 || !Number.isFinite(price)) {
    return Number.POSITIVE_INFINITY;
  }
  return (price / weight) * 1000;
}

function formatTRY(value) {
  const locale = state.lang === "en" ? "en-US" : "tr-TR";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatWeight(grams) {
  const g = Number(grams);
  if (!Number.isFinite(g) || g <= 0) return "—";
  if (g >= 1000 && g % 1000 === 0) return `${g / 1000} kg`;
  return `${g} g`;
}

const OWN_BRAND_PREFIX = {
  porima: /^porima(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  uzaras3d: /^uzaras(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  robo90: /^robo90\b[\s™®\-–|:/]*/i,
  elas3d: /^elas(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  fibromast: /^fibromast(?:\s*3d)?\b[\s™®\-–|:/]*/i,
  basfilament: /^bas(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  solvix: /^solvix\b[\s™®\-–|:/]*/i,
  valment: /^valment\b[\s™®\-–|:/]*/i,
  filameon: /^filameon\b[\s™®\-–|:/]*/i,
  zaxe: /^zaxe\b[\s™®\-–|:/]*/i,
  ccfilament: /^(?:cc\s*filament|ccf)\b[\s™®\-–|:/]*/i,
  robolink: /^robolink(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  microzey: /^microzey\b[\s™®\-–|:/]*/i,
  revofilament: /^revo(?:\s*filament)?\b[\s™®\-–|:/]*/i,
  apex3dtech: /^apex(?:\s*3d(?:\s*tech)?)?\b[\s™®\-–|:/]*/i,
  filamentsan: /^filamentsan\b[\s™®\-–|:/]*/i,
};

const KEEP_UPPER_TOKENS = new Set([
  "PLA", "PLA+", "PETG", "PETG+", "ABS", "ABS+", "ASA", "TPU", "TPE", "PA", "PA6", "PA12", "PPA",
  "PC", "CF", "GF", "PEEK", "PEI", "PEBA", "PVA", "HIPS", "PET", "PP", "HS", "HF", "HT", "UV",
  "3D", "AMS", "RFID", "BASF", "SAVA", "LW", "HR", "FR", "PRO", "MAX", "XL", "SE", "RGB", "XY",
  "95A", "92A", "90A", "85A", "82A", "75A", "60A", "100A", "CF15", "GF30", "CF08", "V60",
]);
const BRAND_CASE_TOKENS = { esun: "eSUN", epla: "ePLA", epc: "ePC", etpu: "eTPU", epetg: "ePETG" };
const LOWER_CONJUNCTIONS = new Set(["ve", "ile", "için", "icin", "de", "da"]);

function normalizeShoutyCase(text) {
  const letters = text.match(/[A-Za-zÇĞİÖŞÜçğıöşü]/g);
  if (!letters || letters.length < 6) return text;
  const upperCount = letters.filter((ch) => ch === ch.toLocaleUpperCase("tr-TR") && ch !== ch.toLocaleLowerCase("tr-TR")).length;
  if (upperCount / letters.length < 0.72) return text;

  const lower = text.toLocaleLowerCase("tr-TR");
  return lower.replace(/[A-Za-zÇĞİÖŞÜçğıöşü0-9+]+/g, (word, offset) => {
    const upAscii = word.replace(/ı/g, "I").replace(/i/g, "I").toUpperCase();
    if (KEEP_UPPER_TOKENS.has(upAscii)) return upAscii;
    if (BRAND_CASE_TOKENS[word]) return BRAND_CASE_TOKENS[word];
    if (offset > 0 && LOWER_CONJUNCTIONS.has(word)) return word;
    if (/^\d+(?:[a-z]+)?$/i.test(word)) {
      if (/^\d+a$/i.test(word)) return word.toUpperCase();
      return word;
    }
    return word.charAt(0).toLocaleUpperCase("tr-TR") + word.slice(1);
  });
}

function cleanDisplayName(rawName, sellerId) {
  const original = String(rawName || "").trim();
  if (!original) return "—";
  let s = original;
  // Remove redundant 1.75mm diameter (keep 2.85mm since it is non-standard)
  s = s.replace(/[\[(]?\s*1[.,]75\s*mm\s*[\])]?/gi, " ");
  // Remove redundant weight tokens (already shown in Weight column)
  s = s.replace(/[\[(]\s*\d+(?:[.,]\d+)?\s*(?:kg|gr|g|gram)\s*[\])]/gi, " ");
  s = s.replace(/(?:^|[\s\-–|,])(?:\d+(?:[.,]\d+)?\s*(?:kg|gr|gram)\b|(?:1000|750|500|300|250|200|100)\s*g\b)/gi, " ");
  // Clean empty brackets and dangling separators
  s = s.replace(/\(\s*\)|\[\s*\]/g, " ");
  s = s.replace(/\s*[-–|/,]\s*(?=[-–|/,]|$)/g, " ");
  s = s.replace(/^\s*[-–|/,]+\s*|\s*[-–|/,]+\s*$/g, "");
  s = s.replace(/\s{2,}/g, " ").trim();
  // Strip redundant own-brand prefix when seller column already names the same brand
  if (sellerId && OWN_BRAND_PREFIX[sellerId]) {
    const stripped = s.replace(OWN_BRAND_PREFIX[sellerId], "").trim();
    if (stripped && stripped.toLowerCase() !== "filament") {
      s = stripped;
    }
  }
  return normalizeShoutyCase(s || original);
}

const TR_ASCII_MAP = {
  Ç: "c", ç: "c",
  Ğ: "g", ğ: "g",
  İ: "i", I: "i", ı: "i",
  Ö: "o", ö: "o",
  Ş: "s", ş: "s",
  Ü: "u", ü: "u",
};

function itemHistoryKey(item) {
  const seller = String(item.seller_id || "").trim().toLowerCase();
  const rawName = String(item.name || "").replace(/[ÇçĞğİIıÖöŞşÜü]/g, (ch) => TR_ASCII_MAP[ch] || ch).toLowerCase();
  const normName = rawName.replace(/[^a-z0-9]+/g, " ").trim();
  const weightG = Math.round(Number(item.weight_g) || 0);
  return `${seller}|${normName}|${weightG}`;
}

let ihpHideTimer = null;

function hideItemHistoryPopover() {
  if (ihpHideTimer) {
    clearTimeout(ihpHideTimer);
    ihpHideTimer = null;
  }
  if (els.itemHistPopover) {
    els.itemHistPopover.hidden = true;
  }
}

function showItemHistoryPopover(item, anchorEl) {
  if (!els.itemHistPopover || !anchorEl) return;
  if (ihpHideTimer) {
    clearTimeout(ihpHideTimer);
    ihpHideTimer = null;
  }

  const perKg = calcPricePerKg(item);
  if (!Number.isFinite(perKg)) return;

  const itemsMap = state.historyData && state.historyData.items ? state.historyData.items : null;
  const rec = itemsMap ? itemsMap[itemHistoryKey(item)] : null;

  const todayDate = state.updatedAt ? String(state.updatedAt).slice(0, 10) : "";
  const minVal = rec && Number.isFinite(rec.min) ? Math.min(rec.min, perKg) : perKg;
  const maxVal = rec && Number.isFinite(rec.max) ? Math.max(rec.max, perKg) : perKg;
  const minDate = rec && rec.min_d ? rec.min_d : todayDate;
  const maxDate = rec && rec.max_d ? rec.max_d : todayDate;
  const pts = rec && Array.isArray(rec.pts) ? rec.pts : [];

  const pop = els.itemHistPopover;
  pop.textContent = "";

  // Header: title + status badge
  const head = document.createElement("div");
  head.className = "ihp-head";
  const title = document.createElement("span");
  title.className = "ihp-title";
  title.textContent = cleanDisplayName(item.name);
  head.appendChild(title);

  const badge = document.createElement("span");
  badge.className = "ihp-badge";
  if (pts.length <= 1 || Math.abs(maxVal - minVal) < 0.01) {
    badge.classList.add("ihp-badge-base");
    badge.textContent = t("ihpFirstBadge");
  } else if (perKg <= minVal + 0.01) {
    badge.classList.add("ihp-badge-low");
    badge.textContent = t("ihpLowestBadge");
  } else if (perKg >= maxVal - 0.01) {
    badge.classList.add("ihp-badge-high");
    badge.textContent = t("ihpHighestBadge");
  } else {
    badge.classList.add("ihp-badge-base");
    badge.textContent = t("ihpMidBadge");
  }
  head.appendChild(badge);
  pop.appendChild(head);

  // Min / Max boxes
  const grid = document.createElement("div");
  grid.className = "ihp-grid";

  const makeBox = (labelText, val, dateStr, valClass) => {
    const box = document.createElement("div");
    box.className = "ihp-box";
    const lbl = document.createElement("span");
    lbl.className = "ihp-lbl";
    lbl.textContent = labelText;
    const v = document.createElement("strong");
    v.className = `ihp-val tabular ${valClass}`;
    v.textContent = formatTRY(val);
    const d = document.createElement("span");
    d.className = "ihp-date";
    d.textContent = dateStr ? formatShortDay(dateStr) : "—";
    box.append(lbl, v, d);
    return box;
  };

  grid.appendChild(makeBox(t("historyTooltipMin"), minVal, minDate, "ihp-val-min"));
  grid.appendChild(makeBox(t("historyTooltipMax"), maxVal, maxDate, "ihp-val-max"));
  pop.appendChild(grid);

  // Price position gauge
  const gauge = document.createElement("div");
  gauge.className = "ihp-gauge";
  const dot = document.createElement("span");
  dot.className = "ihp-dot";
  const pct = maxVal > minVal ? Math.min(100, Math.max(0, ((perKg - minVal) / (maxVal - minVal)) * 100)) : 50;
  dot.style.left = `${pct.toFixed(1)}%`;
  gauge.appendChild(dot);
  pop.appendChild(gauge);

  // Mini SVG Sparkline when 2+ days exist
  if (pts.length >= 2) {
    const sparkWrap = document.createElement("div");
    sparkWrap.className = "ihp-spark";
    const SVG_NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 240 36");
    const vals = pts.map((p) => Number(p[1]));
    const sMin = Math.min(...vals);
    const sMax = Math.max(...vals);
    const sSpan = Math.max(1, sMax - sMin);
    const coords = pts
      .map((p, idx) => {
        const x = 6 + (idx / (pts.length - 1)) * 228;
        const y = 30 - ((Number(p[1]) - sMin) / sSpan) * 24;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    const poly = document.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", "var(--ok)");
    poly.setAttribute("stroke-width", "2.2");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("stroke-linejoin", "round");
    poly.setAttribute("points", coords);
    svg.appendChild(poly);
    sparkWrap.appendChild(svg);
    pop.appendChild(sparkWrap);
  }

  // Footer
  const foot = document.createElement("div");
  foot.className = "ihp-foot";
  const curSpan = document.createElement("span");
  curSpan.textContent = `${t("ihpCurrent")}: ${formatTRY(perKg)}/kg`;
  foot.appendChild(curSpan);
  if (pts.length <= 1) {
    const hint = document.createElement("span");
    hint.textContent = `${pts.length || 1} ${state.lang === "en" ? "day" : "gün"}`;
    foot.appendChild(hint);
  }
  pop.appendChild(foot);

  // Position cleanly near anchorEl in next animation frame (avoids forced reflow)
  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, left));
    let top = rect.top - popRect.height - 10;
    if (top < 72) {
      top = rect.bottom + 10;
    }
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(72, window.innerHeight - popRect.height - 12);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function formatDate(isoStr, withTime = false) {
  if (!isoStr) return "—";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  const locale = state.lang === "en" ? "en-GB" : "tr-TR";
  const opts = withTime
    ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }
    : { day: "2-digit", month: "short", year: "numeric" };
  return new Intl.DateTimeFormat(locale, opts).format(d);
}

function applyTheme(theme, silent = false) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "light" ? "#F8FAFC" : "#0D1117");
  }
  try {
    localStorage.setItem("fh_theme", state.theme);
  } catch (e) {}
  if (!silent) {
    window.dispatchEvent(new CustomEvent("ft-pref-changed", { detail: { theme: state.theme } }));
  }
}

function updateLangDropdownUI() {
  const codeEl = document.getElementById("lang-dd-code");
  const flagEl = document.getElementById("lang-dd-flag");
  if (codeEl) codeEl.textContent = state.lang.toUpperCase();
  if (flagEl) {
    const activeBtn = document.querySelector(`.lang-btn[data-lang="${state.lang}"] svg.flag-icon`);
    if (activeBtn) {
      flagEl.textContent = "";
      flagEl.appendChild(activeBtn.cloneNode(true));
    }
  }
}

function applyLanguage(lang, silent = false) {
  state.lang = lang === "en" ? "en" : "tr";
  document.documentElement.lang = state.lang;
  document.title = t("pageTitle");

  els.langButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });
  updateLangDropdownUI();

  const suggestBtn = document.getElementById("suggest-btn");
  if (suggestBtn) {
    const sbLbl = t("suggestBtn");
    suggestBtn.setAttribute("title", sbLbl);
    suggestBtn.setAttribute("aria-label", sbLbl);
  }

  if (els.themeToggle) {
    const label = t("themeToggleLabel");
    els.themeToggle.setAttribute("aria-label", label);
    els.themeToggle.setAttribute("title", label);
  }

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
  });

  if (els.contactEmailText) {
    els.contactEmailText.textContent = CONTACT_EMAIL;
  }
  if (els.mailtoLink) {
    updateFeedbackLinks();
  }
  if (els.scrollTopBtn) {
    els.scrollTopBtn.setAttribute("aria-label", t("scrollTopLabel"));
    els.scrollTopBtn.setAttribute("title", t("scrollTopLabel"));
  }

  try {
    localStorage.setItem("fh_lang", state.lang);
  } catch (e) {}
  if (!silent) {
    window.dispatchEvent(new CustomEvent("ft-pref-changed", { detail: { lang: state.lang } }));
  }

  populateSellerSelect();
  populateBrandSelect();
  populateColorSelect();
  renderMaterialPills();
  renderKpis();
  renderHistoryPanel();
  renderMaterialMatrix();
  renderTable();
}

function makeFaviconImg(sellerUrl) {
  const favUrl = getFaviconUrl(sellerUrl);
  if (!favUrl) return null;
  const img = document.createElement("img");
  img.className = "seller-favicon";
  img.src = favUrl;
  img.alt = "";
  img.width = 18;
  img.height = 18;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
  return img;
}

function updateSellerTriggerLabel() {
  if (!els.sellerLabel) return;
  els.sellerLabel.textContent = "";
  if (!state.selectedSeller || !state.sellersById[state.selectedSeller]) {
    els.sellerLabel.textContent = t("allSellers");
    return;
  }
  const s = state.sellersById[state.selectedSeller];
  const img = makeFaviconImg(s.url);
  if (img) els.sellerLabel.appendChild(img);
  const span = document.createElement("span");
  span.textContent = s.name;
  els.sellerLabel.appendChild(span);
}

function populateSellerSelect() {
  const listEl = els.sellerOptionsList || els.sellerMenu;
  if (!listEl) return;
  listEl.textContent = "";

  const countsBySeller = {};
  state.items.forEach((i) => {
    countsBySeller[i.seller_id] = (countsBySeller[i.seller_id] || 0) + 1;
  });

  if (state.selectedSeller && !countsBySeller[state.selectedSeller]) {
    state.selectedSeller = "";
  }

  const filterQ = (els.sellerSearch ? els.sellerSearch.value : "").trim().toLocaleLowerCase("tr-TR");

  const makeOption = (value, label, url, count) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seller-option";
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(state.selectedSeller === value));

    const left = document.createElement("span");
    left.className = "seller-option-left";
    if (url) {
      const img = makeFaviconImg(url);
      if (img) left.appendChild(img);
    }
    const text = document.createElement("span");
    text.textContent = label;
    left.appendChild(text);
    btn.appendChild(left);

    const cnt = document.createElement("span");
    cnt.className = "seller-option-count";
    cnt.textContent = String(count);
    btn.appendChild(cnt);

    btn.addEventListener("click", () => {
      state.selectedSeller = value;
      els.sellerMenu.hidden = true;
      els.sellerBtn.setAttribute("aria-expanded", "false");
      if (els.sellerSearch) els.sellerSearch.value = "";
      populateSellerSelect();
      renderTable();
    });
    return btn;
  };

  if (!filterQ) {
    listEl.appendChild(makeOption("", t("allSellers"), "", state.items.length));
  }

  const sellers = Object.values(state.sellersById)
    .filter((s) => countsBySeller[s.id])
    .filter((s) => {
      if (!filterQ) return true;
      const hay = `${s.name || ""} ${s.short_name || ""} ${s.id || ""}`.toLocaleLowerCase("tr-TR");
      return hay.includes(filterQ);
    })
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));

  if (sellers.length === 0) {
    const empty = document.createElement("div");
    empty.className = "seller-empty";
    empty.textContent = t("sellerNoMatch");
    listEl.appendChild(empty);
  } else {
    sellers.forEach((s) => {
      listEl.appendChild(makeOption(s.id, s.name, s.url, countsBySeller[s.id]));
    });
  }

  updateSellerTriggerLabel();
}

function isTransitionOrOutlet(item) {
  const text = `${item.name || ""} ${item.color || ""}`.toLocaleLowerCase("tr-TR");
  const url = String(item.url || "").toLowerCase();
  return (
    /(colorshift|renk\s*ge[çc]i[şs]|[üu]retim\s*ge[çc]i[şs]|ge[çc]i[şs]\s*filament|karma\s*renk|kar[ıi][şs][ıi]k\s*renk|s[üu]rpriz\s*renk|rastgele\s*renk|transition|prototip|outlet|defolu|kelepir|2\.\s*kalite)/i.test(text) ||
    /(?:^|\/|-)(?:renk-gecisi|prototip-filament)(?:$|[/?#-])/i.test(url)
  );
}

function getBaseItems() {
  if (els.transitionOnly && els.transitionOnly.checked) {
    return state.items.filter((item) => isTransitionOrOutlet(item));
  }
  if (els.includeTransition && els.includeTransition.checked) {
    return state.items;
  }
  return state.items.filter((item) => !isTransitionOrOutlet(item));
}

function renderMaterialPills() {
  els.materialPills.textContent = "";
  const baseItems = getBaseItems();
  const counts = {};
  baseItems.forEach((item) => {
    const m = item.material || "Diğer";
    counts[m] = (counts[m] || 0) + 1;
  });

  const materials = Object.keys(counts).sort((a, b) => {
    if (a === "Diğer") return 1;
    if (b === "Diğer") return -1;
    return counts[b] - counts[a] || a.localeCompare(b, "tr");
  });

  const makePill = (value, label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.setAttribute("aria-pressed", String(state.selectedMaterial === value));
    btn.textContent = label;
    btn.addEventListener("click", () => {
      state.selectedMaterial = value;
      hideMaterialPopover();
      renderMaterialPills();
      renderTable();
    });
    if (value && getMaterialSpec(value)) {
      btn.addEventListener("mouseenter", () => showMaterialPopover(value, btn));
      btn.addEventListener("mouseleave", scheduleHideMaterialPopover);
    }
    return btn;
  };

  els.materialPills.appendChild(makePill("", `${t("allMaterials")} (${baseItems.length})`));
  materials.forEach((m) => {
    els.materialPills.appendChild(makePill(m, `${m} (${counts[m]})`));
  });
}

function renderKpis() {
  const baseItems = getBaseItems();
  const inStockItems = baseItems.filter((i) => Boolean(i.in_stock));
  const activeSellerCount = new Set(baseItems.map((i) => i.seller_id)).size;

  const setMatBest = (mat, priceEl, metaEl) => {
    if (!priceEl || !metaEl) return;
    const pool = inStockItems.filter((i) => i.material === mat);
    if (pool.length > 0) {
      const best = pool.reduce((min, cur) =>
        calcPricePerKg(cur) < calcPricePerKg(min) ? cur : min
      );
      const seller = state.sellersById[best.seller_id];
      const sellerLabel = seller ? (seller.short_name || seller.name) : best.seller_id;
      priceEl.textContent = formatTRY(calcPricePerKg(best));
      metaEl.textContent = sellerLabel;
      metaEl.title = `${sellerLabel} • ${cleanDisplayName(best.name, best.seller_id)}`;
    } else {
      priceEl.textContent = "—";
      metaEl.textContent = "—";
    }
  };

  setMatBest("PLA", els.kpiCheapestPla, els.kpiCheapestPlaMeta);
  setMatBest("PETG", els.kpiCheapestPetg, els.kpiCheapestPetgMeta);
  setMatBest("ABS", els.kpiCheapestAbs, els.kpiCheapestAbsMeta);
  setMatBest("ASA", els.kpiCheapestAsa, els.kpiCheapestAsaMeta);
  setMatBest("TPU", els.kpiCheapestTpu, els.kpiCheapestTpuMeta);

  els.kpiInStock.textContent = String(inStockItems.length);
  els.kpiTotalMeta.textContent = t("kpiTotalOf", { total: baseItems.length });
  els.kpiSellers.textContent = String(activeSellerCount);
  els.kpiUpdated.textContent = formatDate(state.updatedAt, state.showUpdatedTime);
  els.kpiUpdatedSub.textContent = state.isSampleData ? t("kpiUpdatedSample") : t("kpiUpdatedLive");
}

function createEmptyRow(message) {
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 9;
  td.className = "empty";
  td.textContent = message;
  tr.appendChild(td);
  return tr;
}

function getItemReview(item) {
  if (!state.reviews || state.reviews.length === 0) return null;
  const itemBrand = getCanonicalBrand(item).toLowerCase();
  const itemMat = String(item.material || "").toLowerCase();
  const itemName = String(item.name || "").toLowerCase();
  for (const rev of state.reviews) {
    if (!rev || rev.active === false) continue;
    if (rev.brand && itemBrand !== String(rev.brand).toLowerCase()) continue;
    if (rev.material && itemMat !== String(rev.material).toLowerCase()) continue;
    if (rev.series_match && !itemName.includes(String(rev.series_match).toLowerCase())) continue;
    return rev;
  }
  return null;
}

function openReviewModal(item, rev) {
  if (!els.reviewModal || !rev) return;
  if (els.reviewTitle) els.reviewTitle.textContent = `${rev.brand || getCanonicalBrand(item)} ${rev.material || item.material || ""}`.trim();
  if (els.reviewSub) els.reviewSub.textContent = cleanDisplayName(item.name, item.seller_id);
  if (els.reviewPhotoWrap && els.reviewPhotoImg) {
    const rawPhoto = typeof rev.photo === "string" ? rev.photo.trim() : "";
    if (rawPhoto && /^media\/[a-zA-Z0-9._/-]+$/.test(rawPhoto)) {
      els.reviewPhotoImg.src = rawPhoto;
      els.reviewPhotoImg.alt = `${rev.brand || getCanonicalBrand(item)} ${rev.material || ""} — Baskı Test Fotoğrafı`.trim();
      els.reviewPhotoWrap.hidden = false;
    } else {
      els.reviewPhotoImg.removeAttribute("src");
      els.reviewPhotoWrap.hidden = true;
    }
  }
  if (els.reviewSpecs) {
    els.reviewSpecs.textContent = "";
    const pairs = [
      [state.lang === "en" ? "Test Score" : "Test Puanı", `${rev.rating}/10`],
      [state.lang === "en" ? "Test Printer" : "Test Yazıcısı", rev.printer || "—"],
      [state.lang === "en" ? "Nozzle / Bed" : "Nozul / Tabla", `${rev.nozzle_temp || "—"} / ${rev.bed_temp || "—"}`],
      [state.lang === "en" ? "Winding / Stringing" : "Sarım / İpliklenme", `${rev.winding || "—"} / ${rev.stringing || "—"}`],
      [state.lang === "en" ? "Bed Adhesion" : "Tabla Yapışması", rev.adhesion || "—"],
      [state.lang === "en" ? "Warping / Shrinkage" : "Tablada Büzüşme", rev.warping || "—"],
    ];
    pairs.forEach(([lbl, val]) => {
      const box = document.createElement("div");
      box.className = "review-spec-box";
      const l = document.createElement("span");
      l.className = "review-spec-lbl";
      l.textContent = lbl;
      const v = document.createElement("strong");
      v.className = "review-spec-val";
      v.textContent = val;
      box.append(l, v);
      els.reviewSpecs.appendChild(box);
    });
  }
  if (els.reviewSummary) els.reviewSummary.textContent = rev.summary || "";
  if (els.reviewFoot) {
    els.reviewFoot.textContent = "";
    const dtSpan = document.createElement("span");
    dtSpan.textContent = rev.tested_at
      ? `${state.lang === "en" ? "Tested on" : "Test tarihi"}: ${formatDate(rev.tested_at, false)}`
      : "";
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "review-share-btn";
    const defaultLbl = state.lang === "en" ? "Copy Test Link" : "Test Linkini Kopyala";
    shareBtn.textContent = defaultLbl;
    shareBtn.addEventListener("click", () => {
      const q = encodeURIComponent(rev.brand || getCanonicalBrand(item) || "");
      const shareUrl = `https://filamenttest.tr/?q=${q}&tested=1`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          shareBtn.textContent = state.lang === "en" ? "Copied ✓" : "Kopyalandı ✓";
          setTimeout(() => { shareBtn.textContent = defaultLbl; }, 1800);
        }).catch(() => {});
      }
    });
    els.reviewFoot.append(dtSpan, shareBtn);
  }
  els.reviewModal.hidden = false;
  if (els.reviewClose) els.reviewClose.focus();
}

function getRatingValue(item) {
  const rev = getItemReview(item);
  if (rev && Number.isFinite(Number(rev.rating))) {
    return Math.min(10, Math.max(0, Number(rev.rating)));
  }
  return null;
}

const BRAND_CANON_RULES = [
  [/\bsoleyin\b/i, "Soleyin"],
  [/\bpanchroma\b/i, "Panchroma"],
  [/\besun\b/i, "eSUN"],
  [/\bcreality\b/i, "Creality"],
  [/\bbambu\s*lab\b|\bbambu\b/i, "Bambu Lab"],
  [/\bpolymaker\b/i, "Polymaker"],
  [/\bsunlu\b/i, "Sunlu"],
  [/\belegoo\b/i, "Elegoo"],
  [/\bfilamix\b/i, "Filamix"],
  [/\bporima\b/i, "Porima"],
  [/\belas\b/i, "Elas 3D"],
  [/\bbeta\b/i, "Beta"],
  [/\bfilenta\b/i, "Filenta"],
  [/\bkingroon\b/i, "Kingroon"],
  [/\bmicrozey\b/i, "Microzey"],
  [/\bfibromast\b/i, "Fibromast"],
  [/\bflashforge\b/i, "Flashforge"],
  [/\banycubic\b/i, "Anycubic"],
  [/\braise3d\b/i, "Raise3D"],
  [/\bultimaker\b/i, "Ultimaker"],
  [/\bbasf\b|\bultrafuse\b/i, "BASF"],
  [/\br3d\b/i, "R3D"],
  [/\bnanelab\b/i, "Nanelab"],
  [/\bvalment\b/i, "Valment"],
  [/\bmarka\s*filament\b/i, "Marka Filament"],
  [/\brevo\b/i, "Revo"],
  [/\bapex(?:3d)?\b/i, "Apex 3D"],
  [/\bfiletto\b/i, "Filetto"],
  [/\bfilamer\b/i, "Filamer"],
  [/\brhinolab\b/i, "RhinoLab"],
  [/\btinylab\b/i, "Tinylab"],
  [/\buzaras\b/i, "Uzaras 3D"],
  [/\bzaxe\b/i, "Zaxe"],
  [/\brobo90\b/i, "Robo90"],
  [/\bbiqu\b/i, "BIQU"],
  [/\bsnapmaker\b/i, "Snapmaker"],
];

function getCanonicalBrand(item) {
  const txt = `${item.name || ""} ${item.brand || ""}`;
  for (const [re, label] of BRAND_CANON_RULES) {
    if (re.test(txt)) return label;
  }
  const b = String(item.brand || "").trim();
  if (b && b.length >= 2 && b.split(/\s+/).length <= 2) return b;
  return "";
}

function getItemDropPct(item) {
  const itemsMap = state.historyData && state.historyData.items ? state.historyData.items : null;
  if (!itemsMap) return 0;
  const rec = itemsMap[itemHistoryKey(item)];
  if (!rec || !Number.isFinite(rec.max) || rec.max <= 0) return 0;
  const perKg = calcPricePerKg(item);
  if (!Number.isFinite(perKg) || perKg >= rec.max) return 0;
  const pct = Math.round(((rec.max - perKg) / rec.max) * 100);
  return pct >= 2 ? pct : 0;
}

function updateBrandTrigger() {
  if (!els.brandLabel) return;
  els.brandLabel.textContent = state.selectedBrand || t("allBrands");
}

function setBrandSelection(value) {
  state.selectedBrand = value;
  if (els.brandSelect) els.brandSelect.value = value;
  if (els.brandMenu) els.brandMenu.hidden = true;
  if (els.brandBtn) els.brandBtn.setAttribute("aria-expanded", "false");
  if (els.brandSearch) els.brandSearch.value = "";
  populateBrandSelect();
  renderTable();
}

function populateBrandSelect() {
  if (!els.brandSelect && !els.brandList) return;
  const counts = {};
  const baseItems = getBaseItems();
  baseItems.forEach((item) => {
    const b = getCanonicalBrand(item);
    if (b) counts[b] = (counts[b] || 0) + 1;
  });
  const brands = Object.keys(counts)
    .filter((b) => counts[b] >= 3 || b === state.selectedBrand)
    .sort((a, b) => a.localeCompare(b, "tr"));

  if (els.brandSelect) {
    els.brandSelect.textContent = "";
    const allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = t("allBrands");
    els.brandSelect.appendChild(allOpt);

    brands.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = `${b} (${counts[b]})`;
      els.brandSelect.appendChild(opt);
    });
    els.brandSelect.value = state.selectedBrand || "";
  }

  if (els.brandList) {
    els.brandList.textContent = "";
    const filterQ = (els.brandSearch ? els.brandSearch.value : "").trim().toLocaleLowerCase("tr-TR");
    const addRow = (value, label, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seller-option";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String((state.selectedBrand || "") === value));
      btn.dataset.value = value;
      const left = document.createElement("span");
      left.className = "seller-option-left";
      const name = document.createElement("span");
      name.textContent = label;
      left.appendChild(name);
      btn.appendChild(left);
      if (count !== null) {
        const cnt = document.createElement("span");
        cnt.className = "seller-option-count";
        cnt.textContent = String(count);
        btn.appendChild(cnt);
      }
      btn.addEventListener("click", () => setBrandSelection(value));
      els.brandList.appendChild(btn);
    };

    if (!filterQ) {
      addRow("", t("allBrands"), baseItems.length);
    }
    const visibleBrands = brands.filter((b) => !filterQ || b.toLocaleLowerCase("tr-TR").includes(filterQ));
    if (visibleBrands.length === 0) {
      const empty = document.createElement("div");
      empty.className = "seller-empty";
      empty.textContent = t("brandNoMatch");
      els.brandList.appendChild(empty);
    } else {
      visibleBrands.forEach((b) => addRow(b, b, counts[b]));
    }
  }
  updateBrandTrigger();
}

const COLOR_CANON_RULES = [
  [/\bsiyah\b|\bblack\b|\bantrasit\b|\bcharcoal\b/i, "Siyah"],
  [/\bbeyaz\b|\bwhite\b|\bfildi[şs]i\b|\bivory\b|\bkemik\b/i, "Beyaz"],
  [/\bk[ıi]rm[ıi]z[ıi]\b|\bred\b|\bcrimson\b/i, "Kırmızı"],
  [/\blacivert\b|\bnavy\b/i, "Lacivert"],
  [/\bturkuaz\b|\bturquoise\b|\bcyan\b|\baqua\b|\bteal\b/i, "Turkuaz"],
  [/\bmavi\b|\bblue\b/i, "Mavi"],
  [/\bmint\b|\bnane\b/i, "Mint"],
  [/\bye[şs]il\b|\bgreen\b|\bzeytin\b|\bolive\b|\bhaki\b|\bkhaki\b|\bemerald\b/i, "Yeşil"],
  [/\bsar[ıi]\b|\byellow\b|\blimon\b|\blemon\b/i, "Sarı"],
  [/\bturuncu\b|\borange\b|\b[şs]eftali\b|\bpeach\b|\bmercan\b|\bcoral\b|\bsomon\b/i, "Turuncu"],
  [/\blila\b|\blilac\b|\blavanta\b|\blavender\b/i, "Lila"],
  [/\bmor\b|\bpurple\b|\bviolet\b|\bmagenta\b|\beflatun\b/i, "Mor"],
  [/\bpembe\b|\bpink\b|\bfu[şs]ya\b|\bfuchsia\b|\brose\b/i, "Pembe"],
  [/\bbordo\b|\bburgundy\b|\bvi[şs]ne\b|\bmaroon\b/i, "Bordo"],
  [/\bg[üu]m[üu][şs]\b|\bsilver\b/i, "Gümüş"],
  [/\bgri\b|\bgr[ae]y\b|\bash\b|\bslate\b/i, "Gri"],
  [/\bkahverengi\b|\bkahve\b|\bbrown\b|\b[çc]ikolata\b|\bterracotta\b|\bkiremit\b/i, "Kahverengi"],
  [/\balt[ıi]n\b|\bgold\b/i, "Altın"],
  [/\bbak[ıi]r\b|\bcopper\b/i, "Bakır"],
  [/\bbronz\b|\bbronze\b/i, "Bronz"],
  [/\bbej\b|\bbeige\b|\bkum\b|\bsand\b|\bkraft\b/i, "Bej"],
  [/\bkrem\b|\bcream\b|\bskin\b/i, "Krem"],
  [/\b[şs]effaf\b|\btransparan\b|\btransparent\b|\bclear\b|\btranslucent\b|\bcrystal\b/i, "Şeffaf"],
  [/\bnat[üu]rel\b|\bnatural\b/i, "Natürel"],
  [/\bg[öo]kku[şs]a[ğg][ıi]\b|\brainbow\b|\bmulticolor\b/i, "Gökkuşağı"],
  [/\bmermer\b|\bmarble\b/i, "Mermer"],
];

let singletonColorSet = new Set();

function getItemColors(item) {
  if (Array.isArray(item.colors) && item.colors.length > 0) return item.colors;
  const txt = `${item.name || ""} ${item.color || ""}`;
  const found = [];
  for (const [re, label] of COLOR_CANON_RULES) {
    if (re.test(txt) && !found.includes(label)) found.push(label);
  }
  return found;
}

const COLOR_SWATCH = {
  Siyah: "#15171c",
  Beyaz: "#ffffff",
  Kırmızı: "#e53935",
  Lacivert: "#1a2a6c",
  Turkuaz: "#1cc5c5",
  Mavi: "#1e88e5",
  Mint: "#8be3b5",
  Yeşil: "#43a047",
  Sarı: "#fdd835",
  Turuncu: "#fb8c00",
  Lila: "#c9a8ee",
  Mor: "#8e24aa",
  Pembe: "#ec407a",
  Bordo: "#7b1b2e",
  Gümüş: "linear-gradient(135deg, #f2f2f2, #9a9a9a 55%, #e6e6e6)",
  Gri: "#9e9e9e",
  Kahverengi: "#6d4c41",
  Altın: "linear-gradient(135deg, #f6e27a, #c79a1b 55%, #f1d36b)",
  Bakır: "linear-gradient(135deg, #e8a073, #b4591f 60%, #e39a66)",
  Bronz: "linear-gradient(135deg, #d9a55f, #8c5a1e 60%, #cf9a52)",
  Bej: "#e6d3ae",
  Krem: "#fff1cf",
  Şeffaf: "repeating-conic-gradient(#c9ced6 0% 25%, #ffffff 0% 50%) 50% / 8px 8px",
  Natürel: "#e9dfc6",
  Gökkuşağı: "conic-gradient(#e53935, #fb8c00, #fdd835, #43a047, #1e88e5, #8e24aa, #e53935)",
  Mermer: "linear-gradient(135deg, #ffffff 0%, #b9bec7 35%, #f4f4f4 60%, #8d939e 100%)",
  __OTHER__: "conic-gradient(#7e57c2, #26a69a, #ffa726, #ec407a, #7e57c2)",
  __ALL__: "conic-gradient(#e53935, #fdd835, #43a047, #1e88e5, #8e24aa, #e53935)",
};

function makeColorSwatch(key) {
  const sw = document.createElement("span");
  sw.className = "color-swatch";
  sw.setAttribute("aria-hidden", "true");
  sw.style.background = COLOR_SWATCH[key] || "#9e9e9e";
  return sw;
}

function updateColorTrigger() {
  if (!els.colorLabel) return;
  const v = state.selectedColor || "";
  const key = v === "" ? "__ALL__" : v;
  const text = v === "" ? t("allColors") : v === "__OTHER__" ? (state.lang === "en" ? "Other" : "Diğer") : v;
  els.colorLabel.textContent = "";
  els.colorLabel.appendChild(makeColorSwatch(key));
  const span = document.createElement("span");
  span.textContent = text;
  els.colorLabel.appendChild(span);
}

function setColorSelection(value) {
  state.selectedColor = value;
  if (els.colorSelect) els.colorSelect.value = value;
  if (els.colorMenu) els.colorMenu.hidden = true;
  if (els.colorBtn) els.colorBtn.setAttribute("aria-expanded", "false");
  if (els.colorSearch) els.colorSearch.value = "";
  populateColorSelect();
  renderTable();
}

function populateColorMenuSelection() {
  if (!els.colorList) return;
  els.colorList.querySelectorAll(".seller-option").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.value === (state.selectedColor || "")));
  });
}

function buildColorMenu(mainColors, counts, otherCount) {
  if (!els.colorList) return;
  els.colorList.textContent = "";
  const filterQ = (els.colorSearch ? els.colorSearch.value : "").trim().toLocaleLowerCase("tr-TR");
  const addRow = (value, key, label, count) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seller-option";
    btn.setAttribute("role", "option");
    btn.dataset.value = value;
    const left = document.createElement("span");
    left.className = "seller-option-left";
    left.appendChild(makeColorSwatch(key));
    const name = document.createElement("span");
    name.textContent = label;
    left.appendChild(name);
    btn.appendChild(left);
    if (count !== null) {
      const cnt = document.createElement("span");
      cnt.className = "seller-option-count";
      cnt.textContent = String(count);
      btn.appendChild(cnt);
    }
    btn.addEventListener("click", () => setColorSelection(value));
    els.colorList.appendChild(btn);
  };
  let shown = 0;
  if (!filterQ) {
    addRow("", "__ALL__", t("allColors"), null);
    shown += 1;
  }
  mainColors.forEach((c) => {
    if (!filterQ || c.toLocaleLowerCase("tr-TR").includes(filterQ)) {
      addRow(c, c, c, counts[c]);
      shown += 1;
    }
  });
  const otherLabel = state.lang === "en" ? "Other" : "Diğer";
  if (otherCount > 0 && (!filterQ || otherLabel.toLocaleLowerCase("tr-TR").includes(filterQ))) {
    addRow("__OTHER__", "__OTHER__", otherLabel, otherCount);
    shown += 1;
  }
  if (shown === 0) {
    const empty = document.createElement("div");
    empty.className = "seller-empty";
    empty.textContent = t("colorNoMatch");
    els.colorList.appendChild(empty);
  }
  populateColorMenuSelection();
  updateColorTrigger();
}

function populateColorSelect() {
  if (!els.colorSelect) return;
  const counts = {};
  getBaseItems().forEach((item) => {
    getItemColors(item).forEach((c) => {
      counts[c] = (counts[c] || 0) + 1;
    });
  });

  // 2+ items -> own color category; 1 item -> grouped into "Diğer"
  const mainColors = [];
  singletonColorSet = new Set();
  let otherCount = 0;
  Object.keys(counts).forEach((c) => {
    if (counts[c] >= 2) {
      mainColors.push(c);
    } else {
      singletonColorSet.add(c);
      otherCount += counts[c];
    }
  });
  mainColors.sort((a, b) => a.localeCompare(b, "tr"));

  els.colorSelect.textContent = "";
  const allOpt = document.createElement("option");
  allOpt.value = "";
  allOpt.textContent = t("allColors");
  els.colorSelect.appendChild(allOpt);

  mainColors.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = `${c} (${counts[c]})`;
    els.colorSelect.appendChild(opt);
  });

  if (otherCount > 0) {
    const oOpt = document.createElement("option");
    oOpt.value = "__OTHER__";
    oOpt.textContent = `${state.lang === "en" ? "Other" : "Diğer"} (${otherCount})`;
    els.colorSelect.appendChild(oOpt);
  }
  els.colorSelect.value = state.selectedColor || "";
  buildColorMenu(mainColors, counts, otherCount);
}

function renderTable() {
  const query = els.search.value.trim().toLowerCase();
  const material = state.selectedMaterial;
  const sellerId = state.selectedSeller;
  const brandSel = state.selectedBrand;
  const colorSel = state.selectedColor;
  const onlyInStock = els.inStockOnly.checked;
  const onlyDrops = Boolean(els.dropsOnly && els.dropsOnly.checked);
  const onlyLowShip = Boolean(els.lowShipOnly && els.lowShipOnly.checked);

  const baseItems = getBaseItems();
  const filtered = baseItems.filter((item) => {
    if (material && item.material !== material) return false;
    if (sellerId && item.seller_id !== sellerId) return false;
    if (brandSel && getCanonicalBrand(item) !== brandSel) return false;
    if (onlyLowShip) {
      const sObj = state.sellersById[item.seller_id];
      const fmin = sObj?.free_shipping_min_try != null && sObj.free_shipping_min_try !== "" ? Number(sObj.free_shipping_min_try) : NaN;
      if (!Number.isFinite(fmin) || fmin < 0 || fmin > 1500) return false;
    }
    if (colorSel) {
      const cols = getItemColors(item);
      if (colorSel === "__OTHER__") {
        if (!cols.some((c) => singletonColorSet.has(c))) return false;
      } else if (!cols.includes(colorSel)) {
        return false;
      }
    }
    if (onlyInStock && !item.in_stock) return false;
    if (els.testedOnly && els.testedOnly.checked && !getItemReview(item)) return false;
    if (onlyDrops && getItemDropPct(item) < 2) return false;
    if (query) {
      const sellerName = state.sellersById[item.seller_id]?.name || "";
      const hay = `${item.brand || ""} ${item.name || ""} ${cleanDisplayName(item.name)} ${item.color || ""} ${item.material || ""} ${sellerName}`.toLocaleLowerCase("tr");
      const tokens = query.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean);
      if (!tokens.every((tok) => hay.includes(tok))) return false;
    }
    return true;
  });

  const dir = state.sortDir === "desc" ? -1 : 1;
  const locale = state.lang === "en" ? "en" : "tr";

  filtered.sort((a, b) => {
    switch (state.sortKey) {
      case "name":
        return dir * String(a.name || "").localeCompare(String(b.name || ""), locale);
      case "seller": {
        const sa = state.sellersById[a.seller_id]?.name || a.seller_id || "";
        const sb = state.sellersById[b.seller_id]?.name || b.seller_id || "";
        return dir * sa.localeCompare(sb, locale);
      }
      case "material":
        return dir * String(a.material || "").localeCompare(String(b.material || ""), locale);
      case "weight":
        return dir * ((Number(a.weight_g) || 0) - (Number(b.weight_g) || 0));
      case "price":
        return dir * ((Number(a.price_try) || 0) - (Number(b.price_try) || 0));
      case "rating": {
        const ra = getRatingValue(a) ?? -1;
        const rb = getRatingValue(b) ?? -1;
        return dir * (rb - ra);
      }
      case "stock":
        return dir * (Number(Boolean(b.in_stock)) - Number(Boolean(a.in_stock)));
      case "price_per_kg":
      default:
        return dir * (calcPricePerKg(a) - calcPricePerKg(b));
    }
  });

  syncSortUI();

  els.resultsCount.textContent = t("resultsCount", {
    shown: filtered.length,
    total: baseItems.length,
  });

  els.tbody.textContent = "";
  state.filteredRows = filtered;
  state.renderedCount = 0;

  if (filtered.length === 0) {
    if (els.loadMoreWrap) els.loadMoreWrap.hidden = true;
    els.tbody.appendChild(createEmptyRow(t("emptyResults")));
    syncUrlParams();
    return;
  }

  // Best TL/kg among visible in-stock rows
  const inStockVisible = filtered.filter((i) => i.in_stock);
  state.bestVisibleKg =
    inStockVisible.length > 0
      ? Math.min(...inStockVisible.map((i) => calcPricePerKg(i)))
      : Number.POSITIVE_INFINITY;

  appendNextRows(80);
  syncUrlParams();
}

function appendNextRows(chunkSize) {
  const total = state.filteredRows.length;
  if (state.renderedCount >= total) {
    if (els.loadMoreWrap) els.loadMoreWrap.hidden = true;
    return;
  }

  const end = Math.min(total, state.renderedCount + chunkSize);
  const slice = state.filteredRows.slice(state.renderedCount, end);
  const bestKg = state.bestVisibleKg;
  const fragment = document.createDocumentFragment();

  slice.forEach((item) => {
    const tr = document.createElement("tr");
    const sellerObj = state.sellersById[item.seller_id];
    const sellerFullName = sellerObj?.name || item.seller_id || "—";
    const sellerName = sellerObj?.short_name || sellerFullName;
    const perKg = calcPricePerKg(item);
    const isBest = item.in_stock && Math.abs(perKg - bestKg) < 0.01;

    // 1. Product cell (name + color/variant subtext)
    const tdProd = document.createElement("td");
    const titleSpan = document.createElement("span");
    titleSpan.className = "product-title";
    titleSpan.textContent = cleanDisplayName(item.name, item.seller_id);
    tdProd.appendChild(titleSpan);

    if (item.color && item.color !== "-") {
      const subSpan = document.createElement("span");
      subSpan.className = "product-sub";
      subSpan.textContent = item.color;
      tdProd.appendChild(subSpan);
    }
    tr.appendChild(tdProd);

    // 2. Seller (clickable homepage link with site favicon)
    const tdSeller = document.createElement("td");
    tdSeller.setAttribute("data-label", t("colSeller"));
    const sellerHomeUrl = appendUtm(sellerObj?.url || "");
    const sellerWrap = document.createElement(sellerHomeUrl !== "#" ? "a" : "span");
    sellerWrap.className = "seller-cell seller-link";
    if (sellerHomeUrl !== "#") {
      sellerWrap.href = sellerHomeUrl;
      sellerWrap.target = "_blank";
      sellerWrap.rel = "nofollow noopener noreferrer";
      sellerWrap.title = sellerFullName;
    }
    const favUrl = getFaviconUrl(sellerObj?.url || item.url);
    if (favUrl) {
      const img = document.createElement("img");
      img.className = "seller-favicon";
      img.src = favUrl;
      img.alt = "";
      img.width = 18;
      img.height = 18;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.style.display = "none";
      });
      sellerWrap.appendChild(img);
    }
    const sellerText = document.createElement("span");
    sellerText.textContent = sellerName;
    sellerWrap.appendChild(sellerText);
    if (sellerObj && (sellerObj.free_shipping_min_try != null || sellerObj.shipping_fee_try)) {
      const sIco = document.createElement("span");
      sIco.className = "seller-ship-ico";
      sIco.setAttribute("aria-hidden", "true");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("width", "13");
      svg.setAttribute("height", "13");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      const p1 = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      p1.setAttribute("x", "1"); p1.setAttribute("y", "3"); p1.setAttribute("width", "15"); p1.setAttribute("height", "13");
      const p2 = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      p2.setAttribute("points", "16 8 20 8 23 11 23 16 16 16 16 8");
      const c1 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c1.setAttribute("cx", "5.5"); c1.setAttribute("cy", "18.5"); c1.setAttribute("r", "2.5");
      const c2 = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c2.setAttribute("cx", "18.5"); c2.setAttribute("cy", "18.5"); c2.setAttribute("r", "2.5");
      svg.append(p1, p2, c1, c2);
      sIco.appendChild(svg);
      sellerWrap.appendChild(sIco);
    }
    if (sellerObj && (sellerObj.free_shipping_min_try != null || sellerObj.shipping_fee_try || sellerObj.city || sellerObj.whatsapp)) {
      sellerWrap.addEventListener("mouseenter", (e) => {
        e.stopPropagation();
        hideItemHistoryPopover();
        showSellerInfoPopover(sellerObj, item, sellerWrap);
      });
      sellerWrap.addEventListener("mouseleave", scheduleHideSellerInfoPopover);
    }
    tdSeller.appendChild(sellerWrap);
    tr.appendChild(tdSeller);

    // 3. Material
    const tdMat = document.createElement("td");
    tdMat.setAttribute("data-label", t("colMaterial"));
    const matTag = document.createElement("span");
    matTag.className = "material-tag";
    matTag.textContent = item.material || "—";
    if (item.material && getMaterialSpec(item.material)) {
      matTag.addEventListener("mouseenter", (e) => {
        e.stopPropagation();
        hideItemHistoryPopover();
        showMaterialPopover(item.material, matTag);
      });
      matTag.addEventListener("mouseleave", scheduleHideMaterialPopover);
    }
    tdMat.appendChild(matTag);
    tr.appendChild(tdMat);

    // 4. Weight
    const tdWeight = document.createElement("td");
    tdWeight.className = "num-col tabular";
    tdWeight.setAttribute("data-label", t("colWeight"));
    tdWeight.textContent = formatWeight(item.weight_g);
    tr.appendChild(tdWeight);

    // 5. Price
    const tdPrice = document.createElement("td");
    tdPrice.className = "num-col tabular";
    tdPrice.setAttribute("data-label", t("colPrice"));
    tdPrice.textContent = formatTRY(item.price_try);
    tr.appendChild(tdPrice);

    // 6. TL / kg
    const tdKg = document.createElement("td");
    tdKg.className = "num-col tabular";
    tdKg.setAttribute("data-label", t("colPriceKg"));
    const kgStrong = document.createElement("span");
    kgStrong.className = isBest ? "price-kg price-kg-best" : "price-kg";
    kgStrong.textContent = formatTRY(perKg);
    if (isBest) {
      kgStrong.title = t("bestBadge");
    }
    tdKg.appendChild(kgStrong);
    const dropPct = getItemDropPct(item);
    if (dropPct >= 2) {
      const dBadge = document.createElement("span");
      dBadge.className = "drop-badge";
      dBadge.textContent = `▼ -%${dropPct}`;
      dBadge.title = state.lang === "en" ? `${dropPct}% below logged peak` : `Kayıtlı en yüksek fiyattan %${dropPct} ucuz`;
      tdKg.appendChild(dBadge);
    }
    tr.appendChild(tdKg);

    // 7. Test Rating (compact clickable score pill)
    const tdRating = document.createElement("td");
    tdRating.className = "num-col tabular";
    tdRating.setAttribute("data-label", t("colRating"));
    const rev = getItemReview(item);
    const ratingVal = getRatingValue(item);
    if (ratingVal !== null && rev) {
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      const tone = ratingVal < 5 ? " test-badge-low" : ratingVal < 7.5 ? " test-badge-mid" : "";
      tBtn.className = `test-verified-badge${tone}`;
      const scoreText = Number.isInteger(ratingVal) ? `${ratingVal}.0` : ratingVal.toFixed(1);
      tBtn.textContent = `★ ${scoreText}`;
      tBtn.title = `${t("testBadgeLabel")} (${scoreText}/10) — ${rev.summary || ""}`;
      tBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openReviewModal(item, rev);
      });
      tdRating.appendChild(tBtn);
    } else {
      const emptyR = document.createElement("span");
      emptyR.className = "rating-empty";
      emptyR.textContent = "—";
      tdRating.appendChild(emptyR);
    }
    tr.appendChild(tdRating);

    // 8. Stock
    const tdStock = document.createElement("td");
    tdStock.setAttribute("data-label", t("colStock"));
    const badge = document.createElement("span");
    badge.className = item.in_stock ? "badge badge-ok" : "badge badge-out";
    badge.textContent = item.in_stock ? t("inStock") : t("outOfStock");
    tdStock.appendChild(badge);
    tr.appendChild(tdStock);

    // 8. Link + Compare toggle
    const tdLink = document.createElement("td");
    tdLink.className = "action-col";
    const actWrap = document.createElement("div");
    actWrap.className = "action-col-wrap";

    const cmpKey = getCompareKey(item);
    const isCmp = state.compareKeys.includes(cmpKey);
    const cmpBtn = document.createElement("button");
    cmpBtn.type = "button";
    cmpBtn.className = "cmp-toggle-btn";
    cmpBtn.setAttribute("data-cmp-key", cmpKey);
    cmpBtn.setAttribute("aria-pressed", String(isCmp));
    cmpBtn.textContent = isCmp ? "✓" : "+";
    cmpBtn.title = state.lang === "en" ? "Add to compare (max 3)" : "Kıyaslamaya ekle (en fazla 3)";
    cmpBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleCompareItem(item);
    });

    const alertBtn = document.createElement("button");
    alertBtn.type = "button";
    alertBtn.className = "cmp-toggle-btn";
    alertBtn.textContent = "🔔";
    alertBtn.title = state.lang === "en" ? "Set price drop alert" : "Fiyat düşünce e-posta ile haber ver";
    alertBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.FTAuth && typeof window.FTAuth.openAlertModal === "function") {
        const perKg = item.weight_g > 0 ? Math.round((item.price_try / item.weight_g) * 1000) : Math.round(item.price_try || 0);
        window.FTAuth.openAlertModal({
          itemType: "filament",
          itemId: cmpKey,
          itemName: cleanDisplayName(item.name),
          sellerName,
          currentPrice: perKg,
          unit: "TL/kg",
        });
      }
    });

    const link = document.createElement("a");
    link.className = "visit-btn";
    link.href = appendUtm(item.url);
    link.target = "_blank";
    link.rel = "nofollow noopener noreferrer";
    link.title = `${cleanDisplayName(item.name)} — ${sellerName}`;
    link.textContent = t("goToSeller");
    actWrap.append(cmpBtn, alertBtn, link);
    tdLink.appendChild(actWrap);
    tr.appendChild(tdLink);

    tr.addEventListener("mouseenter", () => showItemHistoryPopover(item, tdKg));
    tr.addEventListener("mouseleave", () => {
      if (ihpHideTimer) clearTimeout(ihpHideTimer);
      ihpHideTimer = setTimeout(hideItemHistoryPopover, 110);
    });
    tdKg.addEventListener("click", (e) => {
      e.stopPropagation();
      showItemHistoryPopover(item, tdKg);
    });

    fragment.appendChild(tr);
  });

  els.tbody.appendChild(fragment);
  state.renderedCount = end;

  if (els.loadMoreWrap && els.loadMoreBtn) {
    const remaining = total - state.renderedCount;
    els.loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      els.loadMoreBtn.textContent = t("loadMore", { shown: state.renderedCount, total });
    }
  }
}

function readFiltersFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) els.search.value = q;

    const mat = params.get("mat");
    if (mat) state.selectedMaterial = mat;

    const seller = params.get("seller");
    if (seller) state.selectedSeller = seller;

    const brand = params.get("brand");
    if (brand) state.selectedBrand = brand;

    const color = params.get("color");
    if (color) state.selectedColor = color;

    if (params.get("tested") === "1" && els.testedOnly) {
      els.testedOnly.checked = true;
    }

    if (params.get("drops") === "1" && els.dropsOnly) {
      els.dropsOnly.checked = true;
    }

    const sort = params.get("sort");
    const allowedSorts = new Set(["name", "seller", "material", "weight", "price", "price_per_kg", "rating", "stock"]);
    if (sort && allowedSorts.has(sort)) {
      state.sortKey = sort;
    }

    const dir = params.get("dir");
    if (dir === "asc" || dir === "desc") {
      state.sortDir = dir;
    }

    if (params.get("stock") === "0") {
      els.inStockOnly.checked = false;
    }
    if (params.get("tr") === "only" && els.transitionOnly) {
      els.transitionOnly.checked = true;
      els.includeTransition.checked = false;
    } else if (params.get("tr") === "1") {
      els.includeTransition.checked = true;
    }
  } catch (e) {}
}

function syncUrlParams() {
  if (!state.urlReady) return;
  try {
    const params = new URLSearchParams();
    if (state.lang === "en") params.set("lang", "en");
    const q = els.search.value.trim();
    if (q) params.set("q", q);
    if (state.selectedMaterial) params.set("mat", state.selectedMaterial);
    if (state.selectedSeller) params.set("seller", state.selectedSeller);
    if (state.selectedBrand) params.set("brand", state.selectedBrand);
    if (state.selectedColor) params.set("color", state.selectedColor);
    if (els.testedOnly && els.testedOnly.checked) params.set("tested", "1");
    if (els.dropsOnly && els.dropsOnly.checked) params.set("drops", "1");
    if (state.sortKey !== "price_per_kg") params.set("sort", state.sortKey);
    if (state.sortDir !== "asc") params.set("dir", state.sortDir);
    if (!els.inStockOnly.checked) params.set("stock", "0");
    if (els.transitionOnly && els.transitionOnly.checked) params.set("tr", "only");
    else if (els.includeTransition.checked) params.set("tr", "1");

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, "", nextUrl);
    }
  } catch (e) {}
}

function initPreferences() {
  const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(initialTheme, true);

  let savedLang = "tr";
  try {
    const urlLang = (new URLSearchParams(window.location.search).get("lang") || "").toLowerCase();
    if (urlLang === "en" || urlLang === "tr") {
      savedLang = urlLang;
    } else {
      const stored = localStorage.getItem("fh_lang");
      if (stored === "en" || stored === "tr") {
        savedLang = stored;
      } else {
        const navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || "tr").toLowerCase();
        savedLang = navLang.startsWith("tr") ? "tr" : "en";
      }
    }
  } catch (e) {}
  state.lang = savedLang;
  window.FTPrefs = {
    applyTheme: (th) => applyTheme(th, true),
    applyLanguage: (lg) => applyLanguage(lg, true),
    getTheme: () => state.theme,
    getLang: () => state.lang,
  };
}

function syncSortUI() {
  els.sortHeaders.forEach((th) => {
    const key = th.getAttribute("data-sort");
    if (key === state.sortKey) {
      th.setAttribute("aria-sort", state.sortDir === "desc" ? "descending" : "ascending");
    } else {
      th.setAttribute("aria-sort", "none");
    }
  });

  if (state.sortKey === "price_per_kg") {
    els.sort.value = state.sortDir === "desc" ? "price_per_kg_desc" : "price_per_kg_asc";
  } else if (state.sortKey === "price") {
    els.sort.value = state.sortDir === "desc" ? "price_desc" : "price_asc";
  }
}

function updateFeedbackLinks() {
  const topicLabels = {
    bug: t("fbTopicBug"),
    store: t("fbTopicStore"),
    idea: t("fbTopicIdea"),
  };
  const topicLabel = topicLabels[state.fbTopic] || topicLabels.bug;
  const refVal = els.fbRefInput ? els.fbRefInput.value.trim() : "";
  const noteVal = els.fbNoteInput ? els.fbNoteInput.value.trim() : "";
  const subject = `FilamentTest.tr — ${topicLabel}`;
  const bodyLines = [`Kategori: ${topicLabel}`];
  if (refVal) bodyLines.push(`Link / Ürün: ${refVal}`);
  if (noteVal) bodyLines.push(`Not: ${noteVal}`);
  bodyLines.push(`Sayfa: ${window.location.href}`);
  const bodyText = bodyLines.join("\n");

  if (els.mailtoLink) {
    els.mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }
}

function bindEvents() {
  if (els.kpiUpdated) {
    const updCard = els.kpiUpdated.closest(".kpi-card");
    if (updCard) {
      updCard.addEventListener("click", () => {
        state.showUpdatedTime = !state.showUpdatedTime;
        els.kpiUpdated.textContent = formatDate(state.updatedAt, state.showUpdatedTime);
      });
    }
  }

  [
    [els.kpiPlaBtn, "PLA"],
    [els.kpiPetgBtn, "PETG"],
    [els.kpiAbsBtn, "ABS"],
    [els.kpiAsaBtn, "ASA"],
    [els.kpiTpuBtn, "TPU"],
  ].forEach(([btn, mat]) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      state.selectedMaterial = state.selectedMaterial === mat ? "" : mat;
      renderMaterialPills();
      renderTable();
      const tbl = document.getElementById("price-table");
      if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const toolsDdBtn = document.getElementById("tools-dd-btn");
  const toolsDdMenu = document.getElementById("tools-dd-menu");
  if (toolsDdBtn && toolsDdMenu) {
    toolsDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = toolsDdMenu.hidden;
      toolsDdMenu.hidden = !opening;
      toolsDdBtn.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", (e) => {
      if (!toolsDdMenu.hidden && !toolsDdMenu.contains(e.target) && e.target !== toolsDdBtn) {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !toolsDdMenu.hidden) {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      }
    });
    if (els.calcBtn) {
      els.calcBtn.addEventListener("click", () => {
        toolsDdMenu.hidden = true;
        toolsDdBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  const langDdBtn = document.getElementById("lang-dd-btn");
  const langDdMenu = document.getElementById("lang-dd-menu");
  if (langDdBtn && langDdMenu) {
    langDdBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = langDdMenu.hidden;
      langDdMenu.hidden = !opening;
      langDdBtn.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", (e) => {
      if (!langDdMenu.hidden && !langDdMenu.contains(e.target) && e.target !== langDdBtn) {
        langDdMenu.hidden = true;
        langDdBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      if (langDdMenu && langDdBtn) {
        langDdMenu.hidden = true;
        langDdBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  [els.search, els.inStockOnly].forEach((el) => {
    el.addEventListener("input", renderTable);
    el.addEventListener("change", renderTable);
  });

  if (els.sellerBtn && els.sellerMenu) {
    els.sellerBtn.addEventListener("click", () => {
      const opening = els.sellerMenu.hidden;
      els.sellerMenu.hidden = !opening;
      els.sellerBtn.setAttribute("aria-expanded", String(opening));
      if (opening && els.sellerSearch) {
        els.sellerSearch.value = "";
        populateSellerSelect();
        requestAnimationFrame(() => els.sellerSearch.focus());
      }
    });

    if (els.sellerSearch) {
      els.sellerSearch.addEventListener("input", populateSellerSelect);
      els.sellerSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.sellerOptionsList || els.sellerMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (!els.sellerMenu.hidden && els.sellerWrap && !els.sellerWrap.contains(e.target)) {
        els.sellerMenu.hidden = true;
        els.sellerBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.sellerMenu.hidden) {
        els.sellerMenu.hidden = true;
        els.sellerBtn.setAttribute("aria-expanded", "false");
        els.sellerBtn.focus();
      }
    });
  }

  if (els.brandSelect) {
    els.brandSelect.addEventListener("change", () => {
      state.selectedBrand = els.brandSelect.value;
      updateBrandTrigger();
      renderTable();
    });
  }

  if (els.brandBtn && els.brandMenu) {
    els.brandBtn.addEventListener("click", () => {
      const willOpen = els.brandMenu.hidden;
      els.brandMenu.hidden = !willOpen;
      els.brandBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && els.brandSearch) {
        els.brandSearch.value = "";
        populateBrandSelect();
        requestAnimationFrame(() => els.brandSearch.focus());
      }
    });
    if (els.brandSearch) {
      els.brandSearch.addEventListener("input", populateBrandSelect);
      els.brandSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.brandList || els.brandMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }
    document.addEventListener("click", (e) => {
      if (!els.brandMenu.hidden && els.brandWrap && !els.brandWrap.contains(e.target)) {
        els.brandMenu.hidden = true;
        els.brandBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.brandMenu.hidden) {
        els.brandMenu.hidden = true;
        els.brandBtn.setAttribute("aria-expanded", "false");
        els.brandBtn.focus();
      }
    });
  }

  if (els.colorBtn && els.colorMenu) {
    els.colorBtn.addEventListener("click", () => {
      const willOpen = els.colorMenu.hidden;
      els.colorMenu.hidden = !willOpen;
      els.colorBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && els.colorSearch) {
        els.colorSearch.value = "";
        populateColorSelect();
        requestAnimationFrame(() => els.colorSearch.focus());
      }
    });
    if (els.colorSearch) {
      els.colorSearch.addEventListener("input", populateColorSelect);
      els.colorSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstOpt = (els.colorList || els.colorMenu).querySelector(".seller-option");
          if (firstOpt) firstOpt.click();
        }
      });
    }
    document.addEventListener("click", (e) => {
      if (!els.colorMenu.hidden && els.colorWrap && !els.colorWrap.contains(e.target)) {
        els.colorMenu.hidden = true;
        els.colorBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.colorMenu.hidden) {
        els.colorMenu.hidden = true;
        els.colorBtn.setAttribute("aria-expanded", "false");
        els.colorBtn.focus();
      }
    });
  }

  if (els.testedOnly) {
    els.testedOnly.addEventListener("change", renderTable);
  }
  if (els.reviewModal) {
    const closeRev = () => { els.reviewModal.hidden = true; };
    if (els.reviewClose) els.reviewClose.addEventListener("click", closeRev);
    els.reviewModal.addEventListener("click", (e) => { if (e.target === els.reviewModal) closeRev(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !els.reviewModal.hidden) closeRev(); });
  }

  if (els.dropsOnly) {
    els.dropsOnly.addEventListener("change", renderTable);
  }
  if (els.lowShipOnly) {
    els.lowShipOnly.addEventListener("change", renderTable);
  }

  els.includeTransition.addEventListener("change", () => {
    if (els.includeTransition.checked && els.transitionOnly) els.transitionOnly.checked = false;
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  if (els.transitionOnly) {
    els.transitionOnly.addEventListener("change", () => {
      if (els.transitionOnly.checked && els.includeTransition) els.includeTransition.checked = false;
      populateBrandSelect();
      populateColorSelect();
      renderMaterialPills();
      renderKpis();
      renderTable();
    });
  }

  els.sort.addEventListener("change", () => {
    const v = els.sort.value;
    if (v === "price_asc") {
      state.sortKey = "price";
      state.sortDir = "asc";
    } else if (v === "price_desc") {
      state.sortKey = "price";
      state.sortDir = "desc";
    } else if (v === "price_per_kg_desc") {
      state.sortKey = "price_per_kg";
      state.sortDir = "desc";
    } else {
      state.sortKey = "price_per_kg";
      state.sortDir = "asc";
    }
    renderTable();
  });

  els.sortHeaders.forEach((th) => {
    const btn = th.querySelector(".sort-header");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const key = th.getAttribute("data-sort");
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = "asc";
      }
      renderTable();
    });
  });

  els.resetBtn.addEventListener("click", () => {
    state.selectedMaterial = "";
    state.selectedSeller = "";
    state.selectedBrand = "";
    state.selectedColor = "";
    state.sortKey = "price_per_kg";
    state.sortDir = "asc";
    els.search.value = "";
    if (els.sellerSearch) els.sellerSearch.value = "";
    if (els.brandSearch) els.brandSearch.value = "";
    if (els.colorSearch) els.colorSearch.value = "";
    els.sort.value = "price_per_kg_asc";
    els.inStockOnly.checked = true;
    if (els.testedOnly) els.testedOnly.checked = false;
    if (els.dropsOnly) els.dropsOnly.checked = false;
    if (els.lowShipOnly) els.lowShipOnly.checked = false;
    els.includeTransition.checked = false;
    if (els.transitionOnly) els.transitionOnly.checked = false;
    populateSellerSelect();
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();
  });

  // 3D Print Cost Calculator Modal
  if (els.calcBtn && els.calcModal) {
    const computeCalc = () => {
      const kgPrice = Math.max(0, Number(els.calcKgPrice?.value) || 0);
      const grams = Math.max(0, Number(els.calcGrams?.value) || 0);
      const hours = Math.max(0, Number(els.calcHours?.value) || 0);
      const watts = Math.max(0, Number(els.calcWatts?.value) || 0);
      const kwh = Math.max(0, Number(els.calcKwh?.value) || 0);
      const waste = Math.max(0, Number(els.calcWaste?.value) || 0);
      const margin = Math.max(0, Number(els.calcMargin?.value) || 0);

      const filCost = (grams / 1000) * kgPrice * (1 + waste / 100);
      const elecCost = (watts / 1000) * hours * kwh;
      const totalCost = filCost + elecCost;
      const salePrice = totalCost * (1 + margin / 100);

      if (els.calcOutFil) els.calcOutFil.textContent = formatTRY(filCost);
      if (els.calcOutElec) els.calcOutElec.textContent = formatTRY(elecCost);
      if (els.calcOutTotal) els.calcOutTotal.textContent = formatTRY(totalCost);
      if (els.calcOutSale) els.calcOutSale.textContent = formatTRY(salePrice);
    };

    const closeCalc = () => {
      els.calcModal.hidden = true;
    };

    els.calcBtn.addEventListener("click", () => {
      // Auto-fill live cheapest PLA on first open if still default
      const plaItems = getBaseItems().filter((i) => i.in_stock && i.material === "PLA");
      if (plaItems.length > 0 && els.calcKgPrice && Number(els.calcKgPrice.value) === 450) {
        const minPla = Math.min(...plaItems.map((i) => calcPricePerKg(i)));
        if (Number.isFinite(minPla) && minPla > 0) els.calcKgPrice.value = String(Math.round(minPla));
      }
      computeCalc();
      els.calcModal.hidden = false;
      if (els.calcGrams) els.calcGrams.focus();
    });

    if (els.calcClose) els.calcClose.addEventListener("click", closeCalc);
    els.calcModal.addEventListener("click", (e) => {
      if (e.target === els.calcModal) closeCalc();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.calcModal.hidden) closeCalc();
    });

    [els.calcKgPrice, els.calcGrams, els.calcHours, els.calcWatts, els.calcKwh, els.calcWaste, els.calcMargin].forEach((inp) => {
      if (inp) inp.addEventListener("input", computeCalc);
    });

    if (els.calcPrinter && els.calcWatts) {
      els.calcPrinter.addEventListener("change", () => {
        const w = els.calcPrinter.value;
        if (w) {
          els.calcWatts.value = w;
          computeCalc();
        }
      });
      els.calcWatts.addEventListener("input", () => {
        if (els.calcPrinter.value && els.calcPrinter.value !== String(els.calcWatts.value).trim()) {
          els.calcPrinter.value = "";
        }
      });
    }

    if (els.calcPresets) {
      els.calcPresets.querySelectorAll("[data-calc-mat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mat = btn.getAttribute("data-calc-mat");
          const pool = getBaseItems().filter((i) => i.in_stock && i.material === mat);
          if (pool.length > 0 && els.calcKgPrice) {
            const cheapest = Math.min(...pool.map((i) => calcPricePerKg(i)));
            if (Number.isFinite(cheapest) && cheapest > 0) {
              els.calcKgPrice.value = String(Math.round(cheapest));
              computeCalc();
            }
          }
        });
      });
    }
  }

  if (els.suggestBtn && els.suggestModal) {
    const closeModal = () => {
      els.suggestModal.hidden = true;
    };
    els.suggestBtn.addEventListener("click", () => {
      updateFeedbackLinks();
      els.suggestModal.hidden = false;
      if (els.fbNoteInput) els.fbNoteInput.focus();
      else if (els.suggestClose) els.suggestClose.focus();
    });
    if (els.suggestClose) {
      els.suggestClose.addEventListener("click", closeModal);
    }
    els.suggestModal.addEventListener("click", (e) => {
      if (e.target === els.suggestModal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.suggestModal.hidden) closeModal();
    });
  }

  if (els.fbTopicBtns && els.fbTopicBtns.length) {
    els.fbTopicBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fbTopic = btn.getAttribute("data-fb-topic") || "bug";
        els.fbTopicBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        updateFeedbackLinks();
      });
    });
  }

  [els.fbRefInput, els.fbNoteInput].forEach((field) => {
    if (field) {
      field.addEventListener("input", updateFeedbackLinks);
    }
  });

  if (els.copyEmailBtn) {
    els.copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        els.copyEmailBtn.textContent = t("copiedEmail");
        setTimeout(() => {
          els.copyEmailBtn.textContent = t("copyEmail");
        }, 1800);
      } catch (e) {}
    });
  }

  document.querySelectorAll("[data-close-rail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-rail");
      const rail = targetId ? document.getElementById(targetId) : null;
      if (rail) rail.hidden = true;
    });
  });

  if (els.shareLinkBtn) {
    els.shareLinkBtn.addEventListener("click", async () => {
      syncUrlParams();
      try {
        await navigator.clipboard.writeText(window.location.href);
        els.shareLinkBtn.textContent = t("shareCopied");
        els.shareLinkBtn.classList.add("is-copied");
        setTimeout(() => {
          els.shareLinkBtn.textContent = t("shareFilter");
          els.shareLinkBtn.classList.remove("is-copied");
        }, 1800);
      } catch (e) {}
    });
  }

  if (els.scrollTopBtn) {
    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        els.scrollTopBtn.hidden = window.scrollY < 420;
        hideItemHistoryPopover();
        hideMaterialPopover();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    els.scrollTopBtn.addEventListener("click", () => {
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  document.addEventListener("click", () => {
    hideItemHistoryPopover();
    hideMaterialPopover();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideItemHistoryPopover();
      hideMaterialPopover();
    }
  });

  if (els.historyToggle && els.historyBody) {
    els.historyToggle.addEventListener("click", () => {
      const opening = els.historyBody.hidden;
      els.historyBody.hidden = !opening;
      els.historyToggle.setAttribute("aria-expanded", String(opening));
      if (opening) renderHistoryPanel();
    });
  }

  if (els.historyShowMax) {
    els.historyShowMax.addEventListener("change", () => {
      state.historyShowMax = els.historyShowMax.checked;
      renderHistoryPanel();
    });
  }

  if (els.loadMoreBtn) {
    els.loadMoreBtn.addEventListener("click", () => appendNextRows(100));
  }
  if (els.loadMoreWrap && typeof IntersectionObserver === "function") {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && state.renderedCount < state.filteredRows.length) {
          appendNextRows(100);
        }
      },
      { rootMargin: "350px 0px" }
    );
    io.observe(els.loadMoreWrap);
  }
}

function formatShortDay(ymd) {
  const parts = String(ymd || "").split("-");
  if (parts.length !== 3) return ymd;
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const locale = state.lang === "en" ? "en-GB" : "tr-TR";
  return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short" }).format(d);
}

function renderHistoryPanel() {
  if (!els.historyChartBox || !els.historyDaysBadge) return;
  const doc = state.historyData;
  const days = doc && Array.isArray(doc.days) ? doc.days : [];
  els.historyDaysBadge.textContent = t("historyDays", { n: days.length });

  if (!days.length) {
    els.historyChartBox.textContent = "";
    if (els.historyNote) els.historyNote.textContent = t("historyEmpty");
    return;
  }

  const mats = Array.isArray(doc.materials) && doc.materials.length ? doc.materials : ["ALL", "PLA", "PLA+", "PETG", "ABS", "ASA", "TPU"];
  if (els.historyMatPills) {
    els.historyMatPills.textContent = "";
    mats.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.setAttribute("aria-pressed", String(state.historyMat === m));
      btn.textContent = m === "ALL" ? t("allMaterials") : m;
      btn.addEventListener("click", () => {
        state.historyMat = m;
        renderHistoryPanel();
      });
      els.historyMatPills.appendChild(btn);
    });
  }

  const series = days
    .map((d) => ({ date: d.date, stat: d.stats ? d.stats[state.historyMat] : null }))
    .filter((entry) => entry.stat && Number.isFinite(entry.stat.min));

  if (!series.length) {
    els.historyChartBox.textContent = "";
    if (els.historyNote) els.historyNote.textContent = t("historyEmpty");
    return;
  }

  const bestMin = series.reduce((a, b) => (b.stat.min < a.stat.min ? b : a));
  const bestMax = series.reduce((a, b) => (b.stat.max > a.stat.max ? b : a));
  const latest = series[series.length - 1];

  if (els.histMinVal) els.histMinVal.textContent = formatTRY(bestMin.stat.min);
  if (els.histMinMeta) {
    els.histMinMeta.textContent = `${formatShortDay(bestMin.date)} • ${bestMin.stat.cheapest_seller || ""}`;
  }
  if (els.histAvgVal) els.histAvgVal.textContent = formatTRY(latest.stat.avg);
  if (els.histAvgMeta) {
    els.histAvgMeta.textContent = `${formatShortDay(latest.date)} • ${latest.stat.count} ${state.lang === "en" ? "listings" : "ürün"}`;
  }
  if (els.histMaxVal) els.histMaxVal.textContent = formatTRY(bestMax.stat.max);
  if (els.histMaxMeta) {
    els.histMaxMeta.textContent = `${formatShortDay(bestMax.date)} • ${bestMax.stat.priciest_seller || ""}`;
  }

  // Build responsive pure-SVG chart (XSS-safe createElementNS)
  const SVG_NS = "http://www.w3.org/2000/svg";
  const W = 760;
  const H = 210;
  const pad = { top: 20, right: 24, bottom: 32, left: 62 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const allVals = [];
  series.forEach((p) => {
    allVals.push(p.stat.min, p.stat.avg);
    if (state.historyShowMax) allVals.push(p.stat.max);
  });
  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const yMin = Math.max(0, Math.floor((rawMin * 0.85) / 50) * 50);
  const yMax = Math.ceil(((rawMax === rawMin ? rawMax + 200 : rawMax * 1.12)) / 50) * 50;
  const ySpan = Math.max(1, yMax - yMin);

  const xFor = (i) => (series.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (series.length - 1)) * plotW);
  const yFor = (val) => pad.top + plotH - ((val - yMin) / ySpan) * plotH;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", t("historyTitle"));

  // Horizontal grid lines + Y axis labels
  for (let g = 0; g <= 4; g += 1) {
    const val = yMin + (ySpan * g) / 4;
    const y = yFor(val);
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(pad.left));
    line.setAttribute("x2", String(W - pad.right));
    line.setAttribute("y1", y.toFixed(1));
    line.setAttribute("y2", y.toFixed(1));
    line.setAttribute("stroke", "var(--border)");
    line.setAttribute("stroke-dasharray", g === 0 ? "" : "3 4");
    svg.appendChild(line);

    const lbl = document.createElementNS(SVG_NS, "text");
    lbl.setAttribute("x", String(pad.left - 8));
    lbl.setAttribute("y", (y + 4).toFixed(1));
    lbl.setAttribute("text-anchor", "end");
    lbl.setAttribute("fill", "var(--muted)");
    lbl.setAttribute("font-size", "11");
    lbl.textContent = `${Math.round(val)} ₺`;
    svg.appendChild(lbl);
  }

  const addLine = (key, strokeVar) => {
    if (series.length < 2) return;
    const pts = series.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.stat[key]).toFixed(1)}`).join(" ");
    const poly = document.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", strokeVar);
    poly.setAttribute("stroke-width", "2.6");
    poly.setAttribute("stroke-linejoin", "round");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("points", pts);
    svg.appendChild(poly);
  };

  if (state.historyShowMax) addLine("max", "var(--danger)");
  addLine("avg", "var(--accent)");
  addLine("min", "var(--ok)");

  const showTip = (p) => {
    if (!els.historyTooltip) return;
    els.historyTooltip.textContent = "";
    const dLine = document.createElement("div");
    dLine.style.fontWeight = "700";
    dLine.textContent = `${formatShortDay(p.date)} (${p.date})`;
    const mLine = document.createElement("div");
    mLine.textContent = `${t("historyTooltipMin")}: ${formatTRY(p.stat.min)} (${p.stat.cheapest_seller || "—"})`;
    const aLine = document.createElement("div");
    aLine.textContent = `${t("historyTooltipAvg")}: ${formatTRY(p.stat.avg)}`;
    const xLine = document.createElement("div");
    xLine.textContent = `${t("historyTooltipMax")}: ${formatTRY(p.stat.max)}`;
    els.historyTooltip.append(dLine, mLine, aLine, xLine);
    els.historyTooltip.hidden = false;
  };

  const labelStep = Math.max(1, Math.ceil(series.length / 7));
  series.forEach((p, i) => {
    const cx = xFor(i);
    const drawDot = (val, fillVar) => {
      const c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", cx.toFixed(1));
      c.setAttribute("cy", yFor(val).toFixed(1));
      c.setAttribute("r", series.length === 1 ? "6" : "4.2");
      c.setAttribute("fill", fillVar);
      c.setAttribute("stroke", "var(--surface)");
      c.setAttribute("stroke-width", "1.6");
      c.style.cursor = "pointer";
      c.addEventListener("mouseenter", () => showTip(p));
      c.addEventListener("click", () => showTip(p));
      svg.appendChild(c);
    };

    if (state.historyShowMax) drawDot(p.stat.max, "var(--danger)");
    drawDot(p.stat.avg, "var(--accent)");
    drawDot(p.stat.min, "var(--ok)");

    if (i % labelStep === 0 || i === series.length - 1) {
      const xLbl = document.createElementNS(SVG_NS, "text");
      xLbl.setAttribute("x", cx.toFixed(1));
      xLbl.setAttribute("y", String(H - 8));
      xLbl.setAttribute("text-anchor", "middle");
      xLbl.setAttribute("fill", "var(--muted)");
      xLbl.setAttribute("font-size", "11");
      xLbl.textContent = formatShortDay(p.date);
      svg.appendChild(xLbl);
    }
  });

  svg.addEventListener("mouseleave", () => {
    if (els.historyTooltip) els.historyTooltip.hidden = true;
  });

  els.historyChartBox.textContent = "";
  els.historyChartBox.appendChild(svg);
  if (els.historyNote) {
    els.historyNote.textContent = series.length === 1 ? t("historySingleDayNote") : t("historyMultiDayNote");
  }
}

let sipHideTimer = null;
function hideSellerInfoPopover() {
  if (sipHideTimer) {
    clearTimeout(sipHideTimer);
    sipHideTimer = null;
  }
  if (els.sellerInfoPopover) els.sellerInfoPopover.hidden = true;
}
function scheduleHideSellerInfoPopover() {
  if (sipHideTimer) clearTimeout(sipHideTimer);
  sipHideTimer = setTimeout(hideSellerInfoPopover, 90);
}
function showSellerInfoPopover(seller, item, anchorEl) {
  const pop = els.sellerInfoPopover;
  if (!pop || !seller || !anchorEl) return;
  if (sipHideTimer) {
    clearTimeout(sipHideTimer);
    sipHideTimer = null;
  }
  const isEn = state.lang === "en";
  pop.textContent = "";

  const head = document.createElement("div");
  head.className = "sip-head";
  const nmWrap = document.createElement("span");
  nmWrap.className = "sip-name-wrap";
  const sipFav = getFaviconUrl(seller.url || item?.url);
  if (sipFav) {
    const fImg = document.createElement("img");
    fImg.className = "seller-favicon";
    fImg.src = sipFav;
    fImg.alt = "";
    fImg.width = 18;
    fImg.height = 18;
    fImg.decoding = "async";
    fImg.addEventListener("error", () => { fImg.style.display = "none"; });
    nmWrap.appendChild(fImg);
  }
  const nm = document.createElement("span");
  nm.className = "sip-name";
  nm.textContent = seller.name || seller.id;
  nmWrap.appendChild(nm);
  head.appendChild(nmWrap);
  if (seller.city) {
    const ct = document.createElement("span");
    ct.className = "sip-city";
    ct.textContent = seller.city;
    head.appendChild(ct);
  }
  pop.appendChild(head);

  const hasFreeMin = seller.free_shipping_min_try != null && seller.free_shipping_min_try !== "";
  const freeMin = hasFreeMin ? Number(seller.free_shipping_min_try) : NaN;
  if (Number.isFinite(freeMin) && freeMin === 0) {
    const box = document.createElement("div");
    box.className = "sip-box";
    const lbl = document.createElement("span");
    lbl.className = "sip-box-lbl";
    lbl.textContent = isEn ? "Shipping" : "Kargo Durumu";
    const val = document.createElement("strong");
    val.className = "sip-box-val";
    val.textContent = isEn ? "Free on all orders" : "Tüm siparişlerde ücretsiz";
    box.append(lbl, val);
    pop.appendChild(box);
    const calc = document.createElement("div");
    calc.className = "sip-calc sip-calc-ok";
    calc.textContent = isEn
      ? "✓ Free shipping with no minimum order"
      : "✓ Alt limit olmadan ücretsiz kargo";
    pop.appendChild(calc);
  } else if (Number.isFinite(freeMin) && freeMin > 0) {
    const box = document.createElement("div");
    box.className = "sip-box";
    const lbl = document.createElement("span");
    lbl.className = "sip-box-lbl";
    lbl.textContent = isEn ? "Free Shipping Threshold" : "Ücretsiz Kargo Barajı";
    const val = document.createElement("strong");
    val.className = "sip-box-val tabular";
    val.textContent = isEn
      ? `Free over ${formatTRY(freeMin)}`
      : `${formatTRY(freeMin)} ve üzeri ücretsiz`;
    box.append(lbl, val);
    pop.appendChild(box);

    const itemPrice = Number(item?.price_try);
    if (Number.isFinite(itemPrice) && itemPrice > 0) {
      const calc = document.createElement("div");
      if (itemPrice >= freeMin) {
        calc.className = "sip-calc sip-calc-ok";
        calc.textContent = isEn
          ? "✓ This spool alone qualifies for free shipping"
          : "✓ Bu ürün tek başına ücretsiz kargo barajını geçiyor";
      } else {
        const diff = freeMin - itemPrice;
        const needSpools = Math.ceil(freeMin / itemPrice);
        calc.className = "sip-calc";
        calc.textContent = isEn
          ? `Add ${formatTRY(diff)} more for free shipping (~${needSpools} spools)`
          : `Ücretsiz kargo için +${formatTRY(diff)} daha (~${needSpools} makara)`;
      }
      pop.appendChild(calc);
    }
  } else {
    const noInfo = document.createElement("div");
    noInfo.className = "sip-meta";
    noInfo.textContent = isEn
      ? "Shipping fee is calculated at seller checkout."
      : "Kargo ücreti satıcı sepet ekranında hesaplanır.";
    pop.appendChild(noInfo);
  }

  const fee = Number(seller.shipping_fee_try);
  if (Number.isFinite(fee) && fee > 0) {
    const fEl = document.createElement("div");
    fEl.className = "sip-meta tabular";
    fEl.textContent = isEn ? `Standard shipping: ~${formatTRY(fee)}` : `Standart kargo: ~${formatTRY(fee)}`;
    pop.appendChild(fEl);
  }

  const foot = document.createElement("div");
  foot.className = "sip-foot";
  foot.textContent = isEn
    ? "Shipping rules may vary by campaign — verify at checkout."
    : "Kargo kampanyaları satıcıya göre değişebilir; sepette kontrol edin.";
  pop.appendChild(foot);

  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - pr.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, left));
    let top = rect.bottom + 8;
    if (top + pr.height > window.innerHeight - 12) {
      top = Math.max(72, rect.top - pr.height - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function getCompareKey(item) {
  return String(item.id || `${item.seller_id || ""}::${item.url || ""}::${item.weight_g || ""}`);
}

function toggleCompareItem(item) {
  const key = getCompareKey(item);
  const idx = state.compareKeys.indexOf(key);
  if (idx >= 0) {
    state.compareKeys.splice(idx, 1);
    delete state.compareMap[key];
  } else {
    if (state.compareKeys.length >= 3) {
      const oldest = state.compareKeys.shift();
      delete state.compareMap[oldest];
    }
    state.compareKeys.push(key);
    state.compareMap[key] = item;
  }
  syncCompareButtons();
  renderCompareBar();
}

function syncCompareButtons() {
  document.querySelectorAll(".cmp-toggle-btn[data-cmp-key]").forEach((btn) => {
    const active = state.compareKeys.includes(btn.getAttribute("data-cmp-key"));
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? "✓" : "+";
  });
}

function renderCompareBar() {
  if (!els.compareBar || !els.comparePills || !els.compareOpenBtn) return;
  if (state.compareKeys.length === 0) {
    els.compareBar.hidden = true;
    return;
  }
  els.compareBar.hidden = false;
  els.comparePills.textContent = "";
  state.compareKeys.forEach((key) => {
    const item = state.compareMap[key];
    if (!item) return;
    const pill = document.createElement("span");
    pill.className = "compare-pill";
    const lbl = document.createElement("span");
    lbl.textContent = `${getCanonicalBrand(item)} ${item.material || ""} (${formatTRY(calcPricePerKg(item))}/kg)`.trim();
    const rm = document.createElement("button");
    rm.type = "button";
    rm.textContent = "×";
    rm.setAttribute("aria-label", "Kaldır");
    rm.addEventListener("click", () => toggleCompareItem(item));
    pill.append(lbl, rm);
    els.comparePills.appendChild(pill);
  });
  els.compareOpenBtn.disabled = state.compareKeys.length < 2;
  els.compareOpenBtn.textContent = `${t("cmpOpen")} (${state.compareKeys.length}/3)`;
}

function openCompareModal() {
  if (!els.compareModal || !els.compareGrid || state.compareKeys.length < 2) return;
  const items = state.compareKeys.map((k) => state.compareMap[k]).filter(Boolean);
  const minKg = Math.min(...items.map((i) => calcPricePerKg(i)));
  els.compareGrid.textContent = "";

  items.forEach((item) => {
    const perKg = calcPricePerKg(item);
    const rev = getItemReview(item);
    const seller = state.sellersById[item.seller_id];
    const col = document.createElement("article");
    col.className = perKg === minKg ? "compare-col compare-best" : "compare-col";

    const title = document.createElement("div");
    title.className = "compare-col-title";
    title.textContent = cleanDisplayName(item.name, item.seller_id);

    const price = document.createElement("div");
    price.className = "compare-col-price tabular";
    price.textContent = `${formatTRY(perKg)} / kg`;

    const rows = document.createElement("div");
    rows.className = "compare-rows";
    const specs = [
      [state.lang === "en" ? "Seller" : "Satıcı", seller ? seller.name : item.seller_id],
      [state.lang === "en" ? "Material" : "Malzeme", item.material || "—"],
      [state.lang === "en" ? "Weight" : "Ağırlık", formatWeight(item.weight_g)],
      [state.lang === "en" ? "Pack Price" : "Paket Fiyatı", formatTRY(item.price_try)],
      [state.lang === "en" ? "Test Score" : "Test Puanı", rev ? `★ ${rev.rating}/10` : "—"],
      [state.lang === "en" ? "Nozzle / Bed" : "Nozul / Tabla", rev ? `${rev.nozzle_temp || "—"} / ${rev.bed_temp || "—"}` : "—"],
      [state.lang === "en" ? "Bed Adhesion" : "Tabla Yapışması", rev ? (rev.adhesion || "—") : "—"],
      [state.lang === "en" ? "Warping" : "Büzüşme (Warp)", rev ? (rev.warping || "—") : "—"],
      [state.lang === "en" ? "Stock" : "Stok", item.in_stock ? t("inStock") : t("outOfStock")],
    ];
    specs.forEach(([k, v]) => {
      const r = document.createElement("div");
      r.className = "compare-row";
      const s1 = document.createElement("span");
      s1.textContent = k;
      const s2 = document.createElement("strong");
      s2.textContent = v;
      r.append(s1, s2);
      rows.appendChild(r);
    });

    const go = document.createElement("a");
    go.className = "visit-btn";
    go.style.justifyContent = "center";
    go.style.marginTop = "6px";
    go.href = appendUtm(item.url);
    go.target = "_blank";
    go.rel = "nofollow noopener noreferrer";
    go.textContent = t("goToSeller");

    col.append(title, price, rows, go);
    els.compareGrid.appendChild(col);
  });

  els.compareModal.hidden = false;
  if (els.compareClose) els.compareClose.focus();
}

function renderTopDealsStrip() {
  if (!els.dealsStrip || !els.dealsGrid || !state.historyData) return;
  const pool = getBaseItems()
    .filter((i) => i.in_stock)
    .map((item) => ({ item, drop: getItemDropPct(item), perKg: calcPricePerKg(item) }))
    .filter((x) => x.drop >= 3 && Number.isFinite(x.perKg))
    .sort((a, b) => b.drop - a.drop || a.perKg - b.perKg);

  const picked = [];
  const seen = new Set();
  for (const x of pool) {
    const sig = `${x.item.seller_id}::${getCanonicalBrand(x.item)}::${x.item.material || ""}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    picked.push(x);
    if (picked.length >= 4) break;
  }

  if (picked.length === 0) {
    els.dealsStrip.hidden = true;
    return;
  }

  els.dealsGrid.textContent = "";
  picked.forEach(({ item, drop, perKg }) => {
    const seller = state.sellersById[item.seller_id];
    const card = document.createElement("a");
    card.className = "deal-card";
    card.href = appendUtm(item.url);
    card.target = "_blank";
    card.rel = "nofollow noopener noreferrer";
    card.title = `${cleanDisplayName(item.name, item.seller_id)} — ${formatTRY(perKg)}/kg`;

    const top = document.createElement("div");
    top.className = "deal-top";
    const pill = document.createElement("span");
    pill.className = "deal-drop-pill";
    pill.textContent = `▼ -%${drop}`;
    const pr = document.createElement("strong");
    pr.className = "deal-price tabular";
    pr.textContent = `${formatTRY(perKg)}/kg`;
    top.append(pill, pr);

    const nm = document.createElement("span");
    nm.className = "deal-name";
    nm.textContent = `${getCanonicalBrand(item)} ${item.material || ""}`.trim();

    const sl = document.createElement("span");
    sl.className = "deal-seller";
    sl.textContent = seller ? seller.name : item.seller_id;

    card.append(top, nm, sl);
    els.dealsGrid.appendChild(card);
  });

  els.dealsStrip.hidden = false;
}

function initCompareAndDealsEvents() {
  if (els.dealsAllBtn && els.dropsOnly) {
    els.dealsAllBtn.addEventListener("click", () => {
      els.dropsOnly.checked = true;
      renderTable();
      const tbl = document.getElementById("price-table");
      if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (els.compareClearBtn) {
    els.compareClearBtn.addEventListener("click", () => {
      state.compareKeys = [];
      state.compareMap = {};
      syncCompareButtons();
      renderCompareBar();
    });
  }
  if (els.compareOpenBtn) {
    els.compareOpenBtn.addEventListener("click", openCompareModal);
  }
  if (els.compareCopyBtn) {
    els.compareCopyBtn.addEventListener("click", () => {
      const items = state.compareKeys.map((k) => state.compareMap[k]).filter(Boolean);
      if (!items.length || !navigator.clipboard) return;
      const lines = items.map((it) => {
        const sObj = state.sellersById[it.seller_id];
        const rev = getItemReview(it);
        const rTxt = rev ? ` | Test ★${rev.rating}/10` : "";
        return `• ${cleanDisplayName(it.name, it.seller_id)} (${sObj ? sObj.name : it.seller_id}) — ${formatTRY(calcPricePerKg(it))}/kg${rTxt}`;
      });
      const text = `${state.lang === "en" ? "Filament Comparison" : "Filament Karşılaştırması"}:\n${lines.join("\n")}\nhttps://filamenttest.tr/`;
      navigator.clipboard.writeText(text).then(() => {
        const orig = t("cmpCopy");
        els.compareCopyBtn.textContent = state.lang === "en" ? "Copied ✓" : "Kopyalandı ✓";
        setTimeout(() => { els.compareCopyBtn.textContent = orig; }, 1800);
      }).catch(() => {});
    });
  }
  // Global '/' shortcut to focus search, Escape to clear when focused
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea" && tag !== "select" && els.search) {
        e.preventDefault();
        els.search.focus();
        els.search.select();
      }
    } else if (e.key === "Escape" && document.activeElement === els.search && els.search) {
      if (els.search.value) {
        els.search.value = "";
        renderTable();
      } else {
        els.search.blur();
      }
    }
  });
  if (els.compareClose && els.compareModal) {
    els.compareClose.addEventListener("click", () => {
      els.compareModal.hidden = true;
    });
    els.compareModal.addEventListener("click", (e) => {
      if (e.target === els.compareModal) els.compareModal.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.compareModal.hidden) els.compareModal.hidden = true;
    });
  }
}

function initStickyTheadOffset() {
  const fp = document.querySelector(".filter-panel");
  if (!fp) return;
  const sync = () => {
    const h = Math.round(fp.getBoundingClientRect().height || 152);
    document.documentElement.style.setProperty("--sticky-thead-top", `${133 + h}px`);
  };
  sync();
  window.addEventListener("resize", sync, { passive: true });
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(sync).observe(fp);
  }
}

function initWelcomeModal() {
  const modal = document.getElementById("welcome-modal");
  if (!modal) return;
  const closeBtn = document.getElementById("welcome-close");
  const neverBtn = document.getElementById("welcome-never-btn");
  const startBtn = document.getElementById("welcome-start-btn");
  const STORAGE_KEY = "ft_welcome_dismissed";
  const reel = document.getElementById("welcome-reel");
  const wScenes = reel ? Array.from(reel.querySelectorAll(".w-scene")) : [];
  const wTabs = reel ? Array.from(reel.querySelectorAll(".w-tab")) : [];
  let wIdx = 0;
  let wTimer = null;

  const showWScene = (idx) => {
    if (!wScenes.length) return;
    wIdx = ((idx % wScenes.length) + wScenes.length) % wScenes.length;
    wScenes.forEach((sc, i) => sc.classList.toggle("is-active", i === wIdx));
    wTabs.forEach((tb, i) => {
      tb.classList.remove("is-active", "is-done");
      if (i < wIdx) tb.classList.add("is-done");
      if (i === wIdx) {
        void tb.offsetWidth;
        tb.classList.add("is-active");
      }
    });
  };

  const startWReel = () => {
    if (!wScenes.length) return;
    if (wTimer) clearInterval(wTimer);
    showWScene(wIdx);
    wTimer = setInterval(() => {
      if (!modal.hidden) showWScene(wIdx + 1);
    }, 4000);
  };

  wTabs.forEach((tb, i) => {
    tb.addEventListener("click", () => {
      wIdx = i;
      startWReel();
    });
  });

  const hideModal = (persist) => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (wTimer) {
      clearInterval(wTimer);
      wTimer = null;
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch (e) {}
    }
  };

  if (closeBtn) closeBtn.addEventListener("click", () => hideModal(false));
  if (startBtn) startBtn.addEventListener("click", () => hideModal(false));
  if (neverBtn) neverBtn.addEventListener("click", () => hideModal(true));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) hideModal(false);
  });

  // Skip auto-open for bots/automated Lighthouse audits or dismissed users
  let dismissed = false;
  try {
    dismissed = localStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {}
  if (dismissed || navigator.webdriver) return;

  setTimeout(() => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    startWReel();
  }, 500);
}

async function init() {
  initPreferences();
  bindEvents();
  applyLanguage(state.lang);
  initCompareAndDealsEvents();
  initWelcomeModal();
  initStickyTheadOffset();

  try {
    const [sellersRes, pricesRes, reviewsRes] = await Promise.all([
      fetch("data/sellers.json", { cache: "no-store" }),
      fetch("data/prices.json", { cache: "no-store" }),
      fetch("data/reviews.json", { cache: "no-store" }).catch(() => null),
    ]);

    if (!sellersRes.ok || !pricesRes.ok) {
      throw new Error("HTTP error loading JSON data");
    }

    const sellers = await sellersRes.json();
    const prices = await pricesRes.json();
    if (reviewsRes && reviewsRes.ok) {
      const revDoc = await reviewsRes.json().catch(() => null);
      state.reviews = revDoc && Array.isArray(revDoc.reviews) ? revDoc.reviews : [];
    }

    sellers.forEach((s) => {
      state.sellersById[s.id] = s;
    });

    state.items = Array.isArray(prices.items) ? prices.items : [];
    state.updatedAt = prices.updated_at || null;
    state.isSampleData = Boolean(prices.is_sample_data);

    readFiltersFromUrl();
    state.urlReady = true;
    populateSellerSelect();
    populateBrandSelect();
    populateColorSelect();
    renderMaterialPills();
    renderKpis();
    renderTable();

    // Load history.json in background after first paint (off critical path)
    const loadHistory = () => {
      fetch("data/history.json", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((hist) => {
          if (hist) {
            state.historyData = hist;
            renderHistoryPanel();
            renderTopDealsStrip();
            if (els.dropsOnly && els.dropsOnly.checked) {
              renderTable();
            }
          }
        })
        .catch(() => {});
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(loadHistory, { timeout: 1200 });
    } else {
      setTimeout(loadHistory, 60);
    }
  } catch (err) {
    els.tbody.textContent = "";
    els.tbody.appendChild(createEmptyRow(t("loadError")));
    console.error(err);
  }
}

const MATERIAL_SPECS = {
  PLA: {
    label: "PLA",
    use: { tr: "Başlangıç seviyesi, figürler, dekoratif modeller ve hızlı prototipler için en kolay filament.", en: "Easiest all-round filament for beginners, figurines, decor, and rapid prototypes." },
    ease: 5, heat: "60°C", load: 5, impact: 3, uv: 2, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "200–230°C", bed: "60–75°C",
  },
  "PLA+": {
    label: "PLA+ / Tough PLA",
    use: { tr: "Standart PLA'dan daha tok ve darbe dayanımlı; hızlı baskı ve günlük fonksiyonel parçalar için.", en: "Tougher and more impact-resistant than standard PLA for everyday functional prints." },
    ease: 5, heat: "60°C", load: 4, impact: 4, uv: 2, tough: 4, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "200–230°C", bed: "60–75°C",
  },
  PETG: {
    label: "PETG",
    use: { tr: "Isı, nem ve UV dayanımı dengeli; kapalı kabin gerektirmeyen mekanik ve dış ortam parçaları.", en: "Balanced heat, moisture, and UV resistance for mechanical parts without an enclosure." },
    ease: 4, heat: "85°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 4, dissolve: 1, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "230–260°C", bed: "70–100°C",
  },
  ABS: {
    label: "ABS",
    use: { tr: "Yüksek ısı ve darbe dayanımı gereken teknik ve otomotiv parçaları (asetonla pürüzsüzleştirilebilir).", en: "High-heat, impact-resistant engineering and automotive parts (acetone smoothable)." },
    ease: 2, heat: "100°C", load: 4, impact: 4, uv: 3, tough: 4, warp: 5, odor: 4, surface: 5, dissolve: 5, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "220–260°C", bed: "80–110°C",
    note: { tr: "Kapalı kabin ve havalandırma önerilir", en: "Enclosed chamber & ventilation recommended" },
  },
  ASA: {
    label: "ASA",
    use: { tr: "Güneş ışığına ve dış hava koşullarına maksimum UV dayanımı gereken dış mekan parçaları.", en: "Superior UV and weather resistance for outdoor functional enclosures and brackets." },
    ease: 3, heat: "110°C", load: 4, impact: 3, uv: 5, tough: 4, warp: 4, odor: 3, surface: 5, dissolve: 5, flex: 4, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "250–280°C", bed: "100–110°C",
    note: { tr: "Kapalı kabin önerilir", en: "Enclosed chamber recommended" },
  },
  PC: {
    label: "PC / PC-ABS",
    use: { tr: "120°C'ye varan sıcaklık ve yüksek yük taşıma gerektiren ağır mühendislik uygulamaları.", en: "Heavy-duty engineering parts requiring up to 120°C heat resistance and high load." },
    ease: 1, heat: "120°C", load: 5, impact: 4, uv: 5, tough: 4, warp: 5, odor: 3, surface: 4, dissolve: 4, flex: 4, speed: 3, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "260–290°C", bed: "100–120°C",
    note: { tr: "Yüksek ısı + kapalı kabin gerekli", en: "High-temp hotend & enclosure required" },
  },
  TPU: {
    label: "TPU Flex",
    use: { tr: "Esnek conta, telefon kılıfı, lastik ve darbe emici kauçuk benzeri parçalar için idealdir.", en: "Flexible rubber-like filament for gaskets, phone cases, tires, and shock absorbers." },
    ease: 2, heat: "70°C", load: 3, impact: 5, uv: 4, tough: 5, warp: 2, odor: 1, surface: 1, dissolve: 5, flex: 5, speed: 2, abrasion: { tr: "Yok", en: "None" }, support: 1, nozzle: "220–240°C", bed: "50–70°C",
    note: { tr: "Direct Drive ekstrüder ve düşük hız önerilir", en: "Direct Drive extruder & slow speed recommended" },
  },
  "PLA Silk": {
    label: "PLA Silk",
    use: { tr: "İpeksi parlak yüzeyli dekoratif vazolar, heykeller ve görsel sergileme modelleri.", en: "Glossy silk-finish decorative vases, sculptures, and visual display models." },
    ease: 5, heat: "60°C", load: 3, impact: 2, uv: 2, tough: 3, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "205–225°C", bed: "60°C",
  },
  "PLA Wood": {
    label: "PLA Wood",
    use: { tr: "Ahşap dokulu ve kokulu dekoratif objeler; zımparalanıp verniklenebilir.", en: "Wood-filled filament for organic decor pieces; sandable and stainable." },
    ease: 4, heat: "60°C", load: 3, impact: 2, uv: 2, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Orta", en: "Medium" }, support: 4, nozzle: "195–220°C", bed: "60°C",
    note: { tr: "0.4mm+ sertleştirilmiş nozul önerilir", en: "Hardened nozzle (0.4mm+) recommended" },
  },
  "PLA Glow": {
    label: "PLA Glow (Fosforlu)",
    use: { tr: "Karanlıkta parlayan dekoratif modeller, gece lambaları, işaret levhaları ve aksesuarlar.", en: "Glow-in-the-dark decorative prints, night lamps, signage, and props." },
    ease: 4, heat: "60°C", load: 3, impact: 2, uv: 3, tough: 3, warp: 1, odor: 2, surface: 4, dissolve: 2, flex: 2, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "200–225°C", bed: "60°C",
    note: { tr: "Sertleştirilmiş çelik nozul önerilir (pirinç nozulu aşındırır)", en: "Hardened steel nozzle recommended (abrasive pigment)" },
  },
  PP: {
    label: "PP (Polipropilen)",
    use: { tr: "Kimyasal dayanımlı kaplar, canlı menteşeler (living hinge) ve su geçirmez hafif parçalar.", en: "Chemical-resistant containers, living hinges, and waterproof lightweight parts." },
    ease: 2, heat: "100°C", load: 3, impact: 5, uv: 3, tough: 5, warp: 5, odor: 1, surface: 3, dissolve: 1, flex: 4, speed: 3, abrasion: { tr: "Yok / GF: Yüksek", en: "None / GF: High" }, support: 2, nozzle: "220–250°C", bed: "80–100°C",
    note: { tr: "PP tabla yapıştırıcısı + kapalı kabin önerilir", en: "PP bed adhesive & enclosure recommended" },
  },
  "PET-CF": {
    label: "PET-CF",
    use: { tr: "Düşük nem çeken, yüksek rijitlik ve ısı dayanımlı endüstriyel karbon fiber parçalar.", en: "Low-moisture, high-stiffness heat-resistant carbon-fiber engineering parts." },
    ease: 3, heat: "125°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 5, dissolve: 1, flex: 1, speed: 3, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "270–300°C", bed: "80–100°C",
    note: { tr: "Sertleştirilmiş çelik nozul + kurutma zorunludur", en: "Hardened steel nozzle & drying required" },
  },
  PPS: {
    label: "PPS (CF/GF)",
    use: { tr: "200°C+ ısı ve alev dayanımı gereken otomotiv, havacılık ve yüksek sıcaklık mühendislik parçaları.", en: "200°C+ heat- and flame-resistant aerospace/automotive engineering parts." },
    ease: 1, heat: "220°C", load: 5, impact: 3, uv: 5, tough: 4, warp: 2, odor: 2, surface: 4, dissolve: 1, flex: 1, speed: 2, abrasion: { tr: "Yüksek", en: "High" }, support: 3, nozzle: "310–350°C", bed: "100–120°C",
    note: { tr: "Yüksek sıcaklık hotend (320°C+) ve sertleştirilmiş nozul gerekir", en: "High-temp hotend (320°C+) & hardened nozzle required" },
  },
  CoPE: {
    label: "CoPE / CPE",
    use: { tr: "Hızlı basılabilen, düşük çarpılmalı ve kimyasal dayanımlı fonksiyonel prototipler.", en: "Fast-printing, low-warp, chemical-resistant functional prototypes." },
    ease: 4, heat: "75°C", load: 4, impact: 4, uv: 4, tough: 4, warp: 1, odor: 1, surface: 4, dissolve: 1, flex: 3, speed: 5, abrasion: { tr: "Yok", en: "None" }, support: 4, nozzle: "210–245°C", bed: "50–75°C",
  },
  PEEK: {
    label: "PEEK",
    use: { tr: "Havacılık, medikal ve aşırı sıcaklık/kimyasal ortamlar için üst düzey süper polimer.", en: "Ultra-performance aerospace & medical super-polymer for extreme heat." },
    ease: 1, heat: "250°C", load: 5, impact: 5, uv: 5, tough: 5, warp: 5, odor: 2, surface: 4, dissolve: 1, flex: 2, speed: 2, abrasion: { tr: "Yok", en: "None" }, support: 2, nozzle: "380–420°C", bed: "130–160°C",
    note: { tr: "Isıtmalı kabin (90°C+) ve endüstriyel yazıcı gerekir", en: "Heated chamber (90°C+) & industrial printer required" },
  },
  Metal: {
    label: "Metal (316L / 17-4 PH)",
    use: { tr: "Sinterleme sonrası %100 paslanmaz çelik parçaya dönüşen metal toz dolgulu filament.", en: "Metal-filled filament sintered into solid stainless steel parts." },
    ease: 1, heat: "1000°C+", load: 5, impact: 5, uv: 5, tough: 5, warp: 2, odor: 2, surface: 4, dissolve: 1, flex: 1, speed: 2, abrasion: { tr: "Çok Yüksek", en: "Very High" }, support: 3, nozzle: "230–250°C", bed: "100–120°C",
    note: { tr: "Sertleştirilmiş nozul + baskı sonrası debinding/sinterleme gerekir", en: "Hardened nozzle + post-print debinding/sintering required" },
  },
  "PLA-CF": {
    label: "PLA-CF",
    use: { tr: "Karbon fiber katkılı, mat yüzeyli, yüksek rijitlik ve hafiflik gerektiren teknik parçalar.", en: "Carbon-fiber reinforced PLA for stiff, lightweight matte-finish structural parts." },
    ease: 4, heat: "65°C", load: 5, impact: 3, uv: 3, tough: 3, warp: 1, odor: 2, surface: 5, dissolve: 2, flex: 1, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "210–235°C", bed: "60–70°C",
    note: { tr: "Sertleştirilmiş çelik nozul zorunludur", en: "Hardened steel nozzle required" },
  },
  "PETG-CF": {
    label: "PETG-CF",
    use: { tr: "Karbon fiber destekli yüksek sertlikte, ısı ve dış ortam dayanımlı mekanik parçalar.", en: "Carbon-fiber reinforced PETG for stiff, heat- and weather-resistant mechanical parts." },
    ease: 3, heat: "90°C", load: 5, impact: 3, uv: 4, tough: 4, warp: 1, odor: 1, surface: 5, dissolve: 1, flex: 2, speed: 4, abrasion: { tr: "Yüksek", en: "High" }, support: 4, nozzle: "240–265°C", bed: "75–90°C",
    note: { tr: "Sertleştirilmiş çelik nozul zorunludur", en: "Hardened steel nozzle required" },
  },
  PA: {
    label: "PA (Nylon)",
    use: { tr: "Dişli, rulman yatağı ve aşınmaya maruz kalan yüksek mukavemetli endüstriyel parçalar.", en: "Industrial gears, bearings, and wear-resistant high-strength mechanical parts." },
    ease: 1, heat: "110°C", load: 5, impact: 5, uv: 3, tough: 5, warp: 5, odor: 3, surface: 4, dissolve: 3, flex: 4, speed: 3, abrasion: { tr: "Yok / CF: Yüksek", en: "None / CF: High" }, support: 3, nozzle: "250–285°C", bed: "80–110°C",
    note: { tr: "Baskı öncesi kurutma + kapalı kabin gerekli", en: "Filament drying & enclosure required" },
  },
  HIPS: {
    label: "HIPS",
    use: { tr: "ABS için D-Limonen'de eriyen destek malzemesi veya hafif darbe dayanımlı parçalar.", en: "Dissolvable support material for ABS (in D-Limonene) or lightweight parts." },
    ease: 2, heat: "95°C", load: 3, impact: 4, uv: 2, tough: 3, warp: 4, odor: 3, surface: 4, dissolve: 5, flex: 3, speed: 4, abrasion: { tr: "Yok", en: "None" }, support: 5, nozzle: "220–245°C", bed: "90–110°C",
    note: { tr: "Kapalı kabin önerilir", en: "Enclosed chamber recommended" },
  },
};

function getMaterialSpec(mat) {
  if (!mat) return null;
  if (MATERIAL_SPECS[mat]) return MATERIAL_SPECS[mat];
  const up = String(mat).toUpperCase();
  if (up.includes("PLA-CF") || up.includes("PLA CF")) return MATERIAL_SPECS["PLA-CF"];
  if (up.includes("PETG-CF") || up.includes("PETG CF")) return MATERIAL_SPECS["PETG-CF"];
  if (up.includes("PET-CF") || up.includes("PET CF")) return MATERIAL_SPECS["PET-CF"];
  if (up.includes("GLOW")) return MATERIAL_SPECS["PLA Glow"];
  if (up.includes("SILK")) return MATERIAL_SPECS["PLA Silk"];
  if (up.includes("WOOD")) return MATERIAL_SPECS["PLA Wood"];
  if (up.includes("PEEK")) return MATERIAL_SPECS.PEEK;
  if (up.includes("PPS")) return MATERIAL_SPECS.PPS;
  if (up.includes("COPE") || up.includes("CPE")) return MATERIAL_SPECS.CoPE;
  if (up.includes("METAL")) return MATERIAL_SPECS.Metal;
  if (up === "PP" || up.startsWith("PP-")) return MATERIAL_SPECS.PP;
  if (up.includes("PC")) return MATERIAL_SPECS.PC;
  if (up.includes("PA") || up.includes("NYLON")) return MATERIAL_SPECS.PA;
  if (up.includes("TPU") || up.includes("TPE") || up.includes("FLEX")) return MATERIAL_SPECS.TPU;
  if (up.includes("ASA")) return MATERIAL_SPECS.ASA;
  if (up.includes("ABS")) return MATERIAL_SPECS.ABS;
  if (up.includes("PETG")) return MATERIAL_SPECS.PETG;
  if (up.includes("PLA+")) return MATERIAL_SPECS["PLA+"];
  if (up.includes("PLA")) return MATERIAL_SPECS.PLA;
  if (up.includes("HIPS")) return MATERIAL_SPECS.HIPS;
  return null;
}

function makeStarText(n) {
  const c = Math.max(0, Math.min(5, Number(n) || 0));
  return "★".repeat(c) + "☆".repeat(5 - c);
}

let mipHideTimer = null;

function hideMaterialPopover() {
  if (mipHideTimer) {
    clearTimeout(mipHideTimer);
    mipHideTimer = null;
  }
  if (els.matInfoPopover) {
    els.matInfoPopover.hidden = true;
  }
}

function scheduleHideMaterialPopover() {
  if (mipHideTimer) clearTimeout(mipHideTimer);
  mipHideTimer = setTimeout(hideMaterialPopover, 90);
}

function showMaterialPopover(mat, anchorEl) {
  const spec = getMaterialSpec(mat);
  if (!spec || !els.matInfoPopover || !anchorEl) return;
  if (mipHideTimer) {
    clearTimeout(mipHideTimer);
    mipHideTimer = null;
  }

  const lang = state.lang === "en" ? "en" : "tr";
  const pop = els.matInfoPopover;
  pop.textContent = "";

  const head = document.createElement("div");
  head.className = "mip-head";
  const nameEl = document.createElement("span");
  nameEl.className = "mip-name";
  nameEl.textContent = spec.label;
  const heatEl = document.createElement("span");
  heatEl.className = "mip-heat";
  heatEl.textContent = `${t("matHeat")}: ${spec.heat}`;
  head.append(nameEl, heatEl);
  pop.appendChild(head);

  const useEl = document.createElement("p");
  useEl.className = "mip-use";
  useEl.textContent = spec.use[lang] || spec.use.tr;
  pop.appendChild(useEl);

  const metrics = document.createElement("div");
  metrics.className = "mip-metrics";
  [
    [t("matEase"), spec.ease],
    [t("matImpact"), spec.impact],
    [t("matUv"), spec.uv],
    [t("matFlex"), spec.flex],
  ].forEach(([lbl, val]) => {
    const row = document.createElement("div");
    row.className = "mip-metric";
    const l = document.createElement("span");
    l.className = "mip-metric-lbl";
    l.textContent = lbl;
    const s = document.createElement("span");
    s.className = "mip-stars";
    s.textContent = makeStarText(val);
    row.append(l, s);
    metrics.appendChild(row);
  });
  pop.appendChild(metrics);

  const temps = document.createElement("div");
  temps.className = "mip-temps";
  [
    [t("matNozzle"), spec.nozzle],
    [t("matBed"), spec.bed],
  ].forEach(([lbl, val]) => {
    const box = document.createElement("div");
    box.className = "mip-temp-box";
    const l = document.createElement("span");
    l.className = "mip-temp-lbl";
    l.textContent = lbl;
    const v = document.createElement("span");
    v.className = "mip-temp-val tabular";
    v.textContent = val;
    box.append(l, v);
    temps.appendChild(box);
  });
  pop.appendChild(temps);

  if (spec.note) {
    const noteEl = document.createElement("div");
    noteEl.className = "mip-note";
    noteEl.textContent = `⚠ ${spec.note[lang] || spec.note.tr}`;
    pop.appendChild(noteEl);
  }

  pop.style.visibility = "hidden";
  pop.hidden = false;
  requestAnimationFrame(() => {
    if (pop.hidden) return;
    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - popRect.width - 12, left));
    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(72, rect.top - popRect.height - 10);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.visibility = "";
  });
}

function renderMaterialMatrix() {
  if (!els.matMatrixTable) return;
  const lang = state.lang === "en" ? "en" : "tr";
  const cols = ["PLA", "PLA+", "PETG", "ABS", "ASA", "PC", "TPU"];
  const rowsDef = [
    { key: "ease", type: "stars", tr: "Yazdırma Kolaylığı", en: "Print Ease" },
    { key: "heat", type: "text", tr: "Sıcaklık Dayanımı", en: "Heat Resistance" },
    { key: "load", type: "stars", tr: "Yük Taşıyabilme", en: "Load Bearing" },
    { key: "impact", type: "stars", tr: "Darbe Dayanımı", en: "Impact Resistance" },
    { key: "uv", type: "stars", tr: "UV Dayanımı", en: "UV Resistance" },
    { key: "tough", type: "stars", tr: "Tokluk", en: "Toughness" },
    { key: "warp", type: "stars", tr: "Çarpılma Eğilimi", en: "Warping Tendency" },
    { key: "odor", type: "stars", tr: "Koku", en: "Odor" },
    { key: "surface", type: "stars", tr: "Baskı Yüzey İşlemi", en: "Surface Finish" },
    { key: "flex", type: "stars", tr: "Esneklik", en: "Flexibility" },
    { key: "speed", type: "stars", tr: "Baskı Hızı", en: "Print Speed" },
    { key: "abrasion", type: "i18n", tr: "Nozül Aşındırma", en: "Nozzle Abrasion" },
    { key: "support", type: "stars", tr: "Destek Ayrılması", en: "Support Removal" },
    { key: "nozzle", type: "text", tr: "Ekstrüder Sıcaklığı", en: "Extruder Temp" },
    { key: "bed", type: "text", tr: "Tabla Sıcaklığı", en: "Bed Temp" },
  ];

  els.matMatrixTable.textContent = "";
  const thead = document.createElement("thead");
  const headTr = document.createElement("tr");
  const firstTh = document.createElement("th");
  firstTh.textContent = lang === "en" ? "Property" : "Özellik";
  headTr.appendChild(firstTh);

  cols.forEach((c) => {
    const th = document.createElement("th");
    th.textContent = MATERIAL_SPECS[c].label;
    headTr.appendChild(th);
  });
  thead.appendChild(headTr);
  els.matMatrixTable.appendChild(thead);

  const tbody = document.createElement("tbody");
  rowsDef.forEach((r) => {
    const tr = document.createElement("tr");
    const tdLbl = document.createElement("td");
    tdLbl.textContent = r[lang];
    tr.appendChild(tdLbl);

    cols.forEach((c) => {
      const spec = MATERIAL_SPECS[c];
      const td = document.createElement("td");
      const val = spec[r.key];
      if (r.type === "stars") {
        td.className = "mat-matrix-stars";
        td.textContent = "★".repeat(val);
        td.title = `${val} / 5`;
      } else if (r.type === "i18n") {
        td.textContent = val[lang] || val.tr;
      } else {
        td.className = "tabular";
        td.textContent = String(val);
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  els.matMatrixTable.appendChild(tbody);
}

init();
