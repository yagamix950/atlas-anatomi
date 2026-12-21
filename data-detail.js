/* Bab "Anatomi Detail": pendalaman sampai struktur kecil. Disisipkan setelah data lain, sebelum app.js. */
(function(){
const G='Anatomi Detail';
MATERI.push({id:'d-jantung',g:G,gal:'jantung',fig:['jantung-katup'],t:'Jantung Detail: Ruang, Katup & Struktur Kecil',
s:'Perikardium, tiap ruang jantung, kuspis, chordae, m. papillaris, rangka fibrosa, konduksi, koroner',
intro:'Bab ini membedah jantung sampai bagian terkecil yang wajib dikenal di praktikum dan ujian: permukaan dan sulkus, perikardium beserta sinusnya, isi tiap ruang (crista terminalis, fossa ovalis, trigonum Koch, trabecula septomarginalis), tiap kuspis katup beserta chordae dan m. papillaris, rangka fibrosa, sistem konduksi, dan seluruh cabang koroner.',
mm:['Jantung detail',[['Luar',['Apex & basis','Facies sternocostalis, diaphragmatica, pulmonalis','Sulcus coronarius & interventricularis','Crux cordis']],['Perikardium',['Fibrosum','Serosum parietale & viscerale','Sinus transversus','Sinus obliquus']],['Atrium',['Crista terminalis','Mm. pectinati','Fossa ovalis & limbus','Valvula Eustachii & Thebesii','Trigonum Koch']],['Ventrikel',['Trabeculae carneae','Mm. papillares','Chordae tendineae','Trabecula septomarginalis','Conus arteriosus','Septum pars membranacea']],['Katup',['Trikuspid: anterior, posterior, septalis','Mitral: anterior, posterior','Pulmonal: anterior, dextra, sinistra','Aorta: dextra, sinistra, posterior (non-koroner)','Nodulus & lunula']],['Listrik & darah',['Nodus SA → AV → His → crura → Purkinje','RCA & cabangnya','LAD, LCx & cabangnya','Sinus coronarius']]]],
sec:[
['Permukaan, batas & sulkus',[
'Jantung berbentuk piramida terbalik, kira-kira sebesar kepalan tangan pemiliknya (±250–350 g), terletak di mediastinum medium dengan dua pertiga massanya di kiri garis tengah.',
{t:[['Bagian','Dibentuk oleh','Catatan'],[
['Apex cordis','Ventrikel kiri','Proyeksi: SIC V kiri linea midclavicularis (±9 cm dari garis tengah) → iktus kordis'],
['Basis cordis (facies posterior)','Terutama atrium kiri, sedikit atrium kanan','Menghadap vertebra T6–T9; tempat masuk vv. pulmonales'],
['Facies sternocostalis (anterior)','Terutama ventrikel kanan','Bagian yang paling sering tertusuk pada luka tusuk dada'],
['Facies diaphragmatica (inferior)','Ventrikel kiri (2/3) & kanan (1/3)','Bertumpu pada centrum tendineum diafragma'],
['Facies pulmonalis kiri','Ventrikel kiri','Membentuk impresio kardiak paru kiri'],
['Margo dexter','Atrium kanan','Batas kanan foto toraks PA'],
['Margo inferior (acutus)','Ventrikel kanan','Hampir horizontal'],
['Margo sinister (obtusus)','Ventrikel kiri (sedikit auricula kiri)','Batas kiri foto toraks PA']]]},
{t:[['Sulkus','Memisahkan','Isi'],[
['Sulcus coronarius (atrioventricularis)','Atrium dari ventrikel','RCA, LCx, sinus coronarius, v. cardiaca parva'],
['Sulcus interventricularis anterior','Ventrikel kanan & kiri (depan)','LAD (r. interventricularis anterior) + v. cardiaca magna'],
['Sulcus interventricularis posterior (inferior)','Ventrikel kanan & kiri (bawah)','PDA (r. interventricularis posterior) + v. cardiaca media'],
['Crux cordis','Titik temu sulkus koronarius & interventrikularis posterior','Patokan dominansi koroner (arteri pemberi PDA)'],
['Sulcus terminalis','Sinus venarum cavarum dari atrium sejati (luar)','Padanan luar crista terminalis; dekat nodus SA']]]}]],
['Perikardium',[
{t:[['Lapisan / ruang','Struktur','Makna klinis'],[
['Pericardium fibrosum','Kantung kolagen kuat; menyatu dengan tunika adventisia pembuluh besar & centrum tendineum; diikat ligg. sternopericardiaca','Tidak elastis → efusi cepat menimbulkan tamponade'],
['Pericardium serosum, lamina parietalis','Melapisi sisi dalam perikardium fibrosum','Peka nyeri (n. phrenicus) → nyeri perikarditis menjalar ke bahu'],
['Pericardium serosum, lamina visceralis (epikardium)','Melekat pada miokardium, berisi lemak & pembuluh koroner','Tidak peka nyeri'],
['Cavitas pericardialis','Ruang potensial berisi ±15–50 mL cairan serosa','Efusi; perikardiosentesis di angulus infrasternalis kiri (sudut xifokostal), jarum ke arah bahu kiri'],
['Sinus transversus pericardii','Di belakang aorta ascendens & truncus pulmonalis, di depan vv. cavae superior & atrium','Jari/klem dimasukkan di sini saat bedah pintas jantung untuk menjepit aorta & truncus pulmonalis'],
['Sinus obliquus pericardii','Kantung buntu di belakang atrium kiri, dibatasi refleksi di sekitar vv. pulmonales & VCI','Tidak bisa dimasuki dari samping']]]},
{k:'Perikardium diperdarahi a. pericardiacophrenica (cabang a. thoracica interna) dan dipersarafi n. phrenicus (C3–C5). Karena itu nyeri perikarditis sering terasa di bahu dan membaik saat duduk condong ke depan.'}]],
['Atrium dextrum',[
{t:[['Struktur','Letak / ciri','Fungsi / klinis'],[
['Auricula dextra','Kantung berbentuk telinga, menutupi pangkal aorta','Dinding kasar oleh mm. pectinati'],
['Sinus venarum cavarum','Bagian dinding halus di posterior; asal embriologis sinus venosus','Menerima VCS, VCI, sinus coronarius'],
['Crista terminalis','Rigi otot vertikal dari ostium VCS ke VCI; memisahkan bagian halus & kasar','Ujung atasnya tempat nodus SA; sumber takikardia atrial fokal'],
['Mm. pectinati','Rigi otot sejajar (seperti sisir) dari crista terminalis ke auricula','Atrium "sejati" (asal embriologis atrium primitif)'],
['Ostium venae cavae superioris','Di atas-belakang; tidak berkatup','—'],
['Ostium venae cavae inferioris + valvula venae cavae inferioris (Eustachii)','Di bawah; lipatan semilunar di tepi depan ostium','Pada janin mengarahkan darah VCI kaya O₂ ke foramen ovale'],
['Ostium sinus coronarii + valvula sinus coronarii (Thebesii)','Antara ostium VCI dan ostium AV kanan','Pintu kateter untuk akses vena koroner / pacu biventrikel'],
['Fossa ovalis','Cekungan pada septum interatriale (sisa foramen ovale)','Patent foramen ovale ±25% populasi → emboli paradoksal'],
['Limbus fossae ovalis','Tepi melengkung di atas fossa ovalis (sisa septum secundum)','Patokan pungsi transseptal'],
['Trigonum Koch','Dibatasi tendo Todaro, perlekatan kuspis septalis trikuspid, dan ostium sinus coronarius','Apeksnya = lokasi nodus AV; zona hati-hati saat ablasi/bedah katup'],
['Foramina venarum minimarum','Muara vv. cordis minimae (Thebesian) langsung ke ruang jantung','—'],
['Ostium atrioventriculare dextrum','Lubang ±10–12 cm keliling, dijaga valva tricuspidalis','Bisa dilewati 3 jari']]]}]],
['Ventriculus dexter',[
{t:[['Struktur','Letak / ciri','Fungsi / klinis'],[
['Trabeculae carneae','Rigi & jembatan otot tidak beraturan pada dinding inlet','Mencegah isap dinding; tempat menempel trombus'],
['M. papillaris anterior','Terbesar, dari dinding anterior; tersambung trabecula septomarginalis','Chordae ke kuspis anterior & posterior'],
['M. papillaris posterior (inferior)','Dari dinding inferior, sering berupa beberapa otot kecil','Chordae ke kuspis posterior & septalis'],
['M. papillaris septalis','Kecil, dari septum; termasuk m. papillaris conus (Lancisi)','Chordae ke kuspis anterior & septalis'],
['Chordae tendineae','Tali fibrosa dari puncak m. papillaris ke tepi & permukaan ventrikel kuspis','Menahan kuspis agar tidak prolaps saat sistol'],
['Trabecula septomarginalis (moderator band)','Pita otot dari septum ke dasar m. papillaris anterior','Membawa crus dextrum fasciculus AV → kontraksi papilaris tepat waktu'],
['Crista supraventricularis','Rigi otot tebal melengkung di atas ostium AV','Memisahkan inlet (kasar) dari outlet (halus)'],
['Conus arteriosus (infundibulum)','Saluran keluar berdinding halus menuju truncus pulmonalis','Hipertrofi infundibulum pada Tetralogi Fallot'],
['Dinding ventrikel kanan','Tebal ±3–5 mm','Bentuk bulan sabit melingkari ventrikel kiri pada potongan transversal']]]},
{t:[['Valva tricuspidalis','Ciri','Chordae dari'],[
['Cuspis anterior','Terbesar, antara ostium AV dan conus arteriosus','M. papillaris anterior & septalis'],
['Cuspis posterior (inferior)','Terkecil, pada margo inferior','M. papillaris anterior & posterior'],
['Cuspis septalis','Melekat ke septum; dekat pars membranacea & berkas His','M. papillaris posterior & septalis']]]}]],
['Atrium & ventriculus sinister',[
{t:[['Struktur','Letak / ciri','Fungsi / klinis'],[
['Atrium sinistrum','Ruang paling posterior, berbatasan langsung dengan oesophagus','Pembesaran atrium kiri (stenosis mitral) menekan esofagus → disfagia; dasar ekokardiografi transesofageal'],
['Ostia venarum pulmonalium (4)','2 kanan & 2 kiri, tanpa katup','Isolasi vena pulmonal pada ablasi fibrilasi atrium'],
['Auricula sinistra','Sempit, panjang, berlekuk; satu-satunya bagian bertrabekula di atrium kiri','Sumber ±90% trombus pada fibrilasi atrium → stroke emboli'],
['Valvula foraminis ovalis','Lipatan di septum sisi kiri (sisa septum primum)','—'],
['Dinding ventrikel kiri','Tebal ±10–15 mm (2–3× ventrikel kanan); lumen bulat pada potongan transversal','Hipertrofi pada hipertensi/stenosis aorta'],
['Trabeculae carneae ventrikel kiri','Lebih halus & rapat, terutama di apeks','—'],
['M. papillaris anterolateralis','Lebih besar; darah ganda (LAD + LCx)','Jarang ruptur'],
['M. papillaris posteromedialis','Darah tunggal (biasanya PDA dari RCA)','Rentan ruptur pada infark inferior → regurgitasi mitral akut'],
['Vestibulum aortae','Bagian outlet berdinding halus di bawah valva aortae','Lokasi stenosis subaorta'],
['Septum interventriculare, pars muscularis','Tebal, sebagian besar septum','VSD muskular'],
['Septum interventriculare, pars membranacea','Tipis, di bawah kuspis aorta kanan & non-koroner; dekat berkas His','Lokasi tersering VSD (perimembranosa)']]]},
{t:[['Valva mitralis (bicuspidalis)','Ciri','Chordae dari'],[
['Cuspis anterior (aortik)','Lebih besar, berbatasan dengan valva aortae (kontinuitas mitral-aorta)','Kedua m. papillaris'],
['Cuspis posterior (mural)','Lebar, lebih pendek, terbagi menjadi 3 skalop (P1–P3)','Kedua m. papillaris']]]}]],
['Katup semilunar & rangka fibrosa',[
{t:[['Katup','Kuspis / valvula','Detail penting'],[
['Valva trunci pulmonalis','Valvula semilunaris anterior, dextra, sinistra','Tiap valvula punya nodulus (Arantii) di tengah tepi bebas dan lunula (tepi tipis) di kedua sisinya'],
['Valva aortae','Valvula semilunaris dextra (koroner kanan), sinistra (koroner kiri), posterior (non-koroner)','Di balik tiap valvula ada sinus aortae (Valsalva); RCA keluar dari sinus kanan, LCA dari sinus kiri'],
['Junctio sinotubularis','Batas atas sinus aortae dengan aorta ascendens','Dilatasi → regurgitasi aorta'],
['Pengisian koroner','Arteri koroner terisi terutama saat diastol karena ostiumnya tertutup kuspis & miokard menekan saat sistol','Takikardia memperpendek diastol → iskemia']]]},
{t:[['Rangka fibrosa','Bagian','Fungsi'],[
['Anuli fibrosi (4)','Mengelilingi ostium trikuspid, mitral, aorta, pulmonal','Tempat melekat kuspis & miokardium'],
['Trigonum fibrosum dextrum (corpus fibrosum centrale)','Antara anulus aorta, mitral & trikuspid','Ditembus berkas His; bagian terkuat'],
['Trigonum fibrosum sinistrum','Antara anulus aorta & mitral','—'],
['Tendo infundibuli & tendo Todaro','Pita kolagen','Tendo Todaro = batas trigonum Koch'],
['Fungsi listrik','Jaringan ikat ini isolator','Satu-satunya jalur atrium→ventrikel adalah berkas His; jalur tambahan (berkas Kent) → sindrom WPW']]]}]],
['Katup: proyeksi, auskultasi & kelainan',[
{t:[['Katup','Proyeksi anatomis','Area auskultasi','Menutup saat','Kelainan khas'],[
['Pulmonal','Belakang sternum kiri setinggi kartilago kosta III','SIC II parasternal kiri','Awal diastol (S2, komponen P2)','Stenosis pulmonal (Tetralogi Fallot)'],
['Aorta','Belakang sternum kiri setinggi SIC III','SIC II parasternal kanan','Awal diastol (S2, komponen A2)','Stenosis aorta degeneratif, regurgitasi (dilatasi aorta)'],
['Mitral','Belakang sternum kiri setinggi kartilago kosta IV','Apeks: SIC V linea midclavicularis kiri','Awal sistol (S1, komponen M1)','Stenosis mitral (demam reumatik), prolaps, regurgitasi'],
['Trikuspid','Belakang sternum tengah setinggi SIC IV','SIC IV–V parasternal kiri bawah','Awal sistol (S1, komponen T1)','Regurgitasi trikuspid; endokarditis pengguna obat suntik']]]},
{k:'Area auskultasi tidak sama dengan letak katup: suara dihantarkan searah aliran darah. Misalnya bunyi katup aorta terdengar paling jelas di SIC II kanan karena aliran menuju aorta ascendens.'}]],
['Sistem konduksi',[
{t:[['Komponen','Letak','Detail'],[
['Nodus sinuatrialis (SA)','Subepikardium ujung atas crista terminalis, dekat ostium VCS','Pacu jantung alami 60–100×/menit; diperdarahi a. nodi sinuatrialis (≈60% dari RCA, ≈40% LCx)'],
['Jalur internodal & berkas Bachmann','Atrium kanan; berkas Bachmann ke atrium kiri','Menyebarkan impuls ke kedua atrium'],
['Nodus atrioventricularis (AV)','Apeks trigonum Koch, di septum interatriale bawah','Menunda impuls ±0,1 detik agar ventrikel terisi; a. nodi AV dari arteri dominan (≈80–90% RCA)'],
['Fasciculus atrioventricularis (berkas His)','Menembus corpus fibrosum centrale, berjalan di tepi bawah pars membranacea','Satu-satunya jalur listrik normal atrium → ventrikel'],
['Crus dextrum','Turun di septum kanan → trabecula septomarginalis','Blok berkas cabang kanan (RBBB)'],
['Crus sinistrum','Menembus septum, bercabang fasikel anterior & posterior','LBBB; hemiblok anterior kiri'],
['Rami subendocardiales (Purkinje)','Di bawah endokardium ventrikel','Konduksi tercepat; kontraksi dari apeks ke basis']]]}]],
['Arteri & vena koroner',[
{t:[['Arteri','Cabang','Daerah yang diperdarahi'],[
['A. coronaria dextra (RCA), dari sinus aortae kanan, berjalan di sulcus coronarius kanan','A. nodi SA (±60%), r. coni arteriosi, rr. atriales, r. marginalis dexter, a. nodi AV, r. interventricularis posterior (PDA, pada dominansi kanan ±70%), r. posterolateralis dexter','Atrium & ventrikel kanan, nodus SA & AV, sepertiga posterior septum, dinding inferior ventrikel kiri, m. papillaris posteromedialis'],
['A. coronaria sinistra (LCA / left main), dari sinus aortae kiri, pendek (1–2 cm) di antara truncus pulmonalis & auricula kiri','R. interventricularis anterior (LAD) dan r. circumflexus (LCx); kadang r. intermedius (ramus)',''],
['LAD','Rr. diagonales (ke dinding anterolateral), rr. interventriculares septales (ke 2/3 anterior septum), r. coni','Dinding anterior ventrikel kiri, apeks, 2/3 anterior septum, crus berkas His → disebut "widow maker"'],
['LCx','R. marginalis sinister (obtuse marginal), r. atrialis, a. nodi SA (±40%), PDA bila dominansi kiri (±10%)','Dinding lateral & posterior ventrikel kiri, atrium kiri']]]},
{t:[['Vena','Berjalan bersama','Bermuara ke'],[
['Sinus coronarius','Sulcus coronarius posterior (±2–3 cm)','Atrium kanan'],
['V. cardiaca magna','LAD lalu LCx','Sinus coronarius (ujung kiri)'],
['V. cardiaca media','PDA di sulcus interventricularis posterior','Sinus coronarius'],
['V. cardiaca parva','R. marginalis dexter','Sinus coronarius (ujung kanan)'],
['V. ventriculi sinistri posterior & v. obliqua atrii sinistri (Marshall)','Dinding posterior','Sinus coronarius'],
['Vv. cardiacae anteriores','Dinding anterior ventrikel kanan','Langsung ke atrium kanan'],
['Vv. cardiacae minimae (Thebesian)','Di dalam miokardium','Langsung ke semua ruang']]]},
{t:[['Lokasi infark','Sadapan EKG','Arteri tersumbat'],[
['Anteroseptal','V1–V4','LAD proksimal'],['Anterolateral','V3–V6, I, aVL','LAD / diagonal'],['Lateral','I, aVL, V5–V6','LCx'],['Inferior','II, III, aVF','RCA (±80%) atau LCx'],['Posterior','Depresi ST V1–V3 (cermin)','RCA / LCx'],['Ventrikel kanan','V4R','RCA proksimal']]]}]],
['Lihat di model 3D',[
{l:['Tombol <b>Lihat di 3D</b> di bawah membuka sistem jantung & pembuluh dengan potongan koronal.','Ketuk <b>Hantu</b> untuk mentransparankan dinding, lalu ketuk tiap <b>daun katup</b>: tiga daun valva aortae (left/right coronary, non-coronary leaflet), tiga daun pulmonal, daun trikuspid & mitral.','Otot papilaris (anterior, septal, inferior ventrikel kanan; inferior ventrikel kiri) tersedia sebagai struktur terpisah.','Coba potongan <b>Transversal · Jantung</b> untuk melihat empat ruang dan ketebalan dinding ventrikel kiri vs kanan.']}]]],
kl:[['Kedokteran','Ruptur m. papillaris posteromedialis 2–7 hari pasca-infark inferior menimbulkan regurgitasi mitral akut dan edema paru. Patent foramen ovale perlu dicari pada stroke usia muda (emboli paradoksal).'],['Keperawatan','Posisi elektroda prekordial V1–V6 harus tepat pada sela iga; V1 di SIC IV parasternal kanan dan V4 di SIC V midklavikula kiri. Pada fibrilasi atrium, waspadai tanda stroke karena trombus auricula kiri.'],['Kebidanan','Foramen ovale, valvula Eustachii, dan ductus arteriosus menentukan sirkulasi janin; foramen ovale menutup fungsional saat napas pertama ketika tekanan atrium kiri melebihi atrium kanan.']],
poin:['Trigonum Koch = tendo Todaro + kuspis septalis + ostium sinus coronarius; apeksnya nodus AV.','Trabecula septomarginalis membawa crus dextrum berkas His ke m. papillaris anterior.','Mitral punya 2 kuspis & 2 m. papillaris (anterolateral, posteromedial); trikuspid 3 kuspis & 3 m. papillaris.','Valva aortae: sinus kanan → RCA, sinus kiri → LCA, posterior = non-koroner.','Auricula kiri adalah sumber utama trombus pada fibrilasi atrium.','Pars membranacea septum = lokasi tersering VSD dan dekat berkas His.','Dominansi koroner ditentukan arteri yang memberi PDA (±70% kanan).'],
d3:['cardio'],c3:['kor',.5],s3:'Right ventricle'});

MATERI.push({id:'d-tengkorak',g:G,gal:'axial',fig:['tengkorak'],t:'Tengkorak Detail: Tulang, Fossa & Semua Foramen',
s:'22 tulang kepala, sutura & fontanel, fossa cranii, tiap foramen beserta isinya, orbita, fossa pterygopalatina',
intro:'Hampir semua saraf kranial dan pembuluh besar kepala keluar-masuk tengkorak melalui lubang tertentu. Menghafal foramen beserta isinya adalah kunci untuk memahami neuroanatomi klinis, fraktur basis kranii, dan anestesi blok. Bab ini menyusunnya per fossa dari depan ke belakang, lalu foramen wajah.',
mm:['Tengkorak detail',[['Neurocranium (8)',['Frontale','Parietale ×2','Temporale ×2','Occipitale','Sphenoidale','Ethmoidale']],['Viscerocranium (14)',['Maxilla ×2','Zygomaticum ×2','Nasale ×2','Lacrimale ×2','Palatinum ×2','Concha nasalis inferior ×2','Vomer','Mandibula']],['Fossa cranii anterior',['Foramen caecum','Lamina cribrosa','Foramina ethmoidalia']],['Fossa cranii media',['Canalis opticus','Fissura orbitalis superior','F. rotundum, ovale, spinosum','F. lacerum, canalis caroticus']],['Fossa cranii posterior',['Meatus acusticus internus','Foramen jugulare','Canalis hypoglossi','Foramen magnum']],['Wajah',['F. supraorbitale, infraorbitale, mentale','F. stylomastoideum','F. palatinum majus/minus, incisivum','Foramen mandibulae']]]],
sec:[
['Tulang & sutura',[
{t:[['Tulang','Bagian penting','Catatan'],[
['Os frontale','Squama, pars orbitalis, sinus frontalis, arcus superciliaris, incisura/foramen supraorbitale','Membentuk atap orbita & fossa cranii anterior'],
['Os parietale (2)','Tuber parietale, sulcus a. meningea media (permukaan dalam)','Sutura sagittalis di garis tengah'],
['Os temporale (2)','Pars squamosa, petrosa, tympanica, processus mastoideus, processus styloideus, fossa mandibularis, meatus acusticus externus','Pars petrosa berisi telinga tengah & dalam'],
['Os occipitale','Squama, partes laterales (condylus occipitalis), pars basilaris (clivus), protuberantia occipitalis externa/interna','Mengelilingi foramen magnum'],
['Os sphenoidale','Corpus (sella turcica, sinus sphenoidalis), ala major, ala minor, processus pterygoideus (lamina medialis & lateralis, hamulus)','"Tulang kunci" basis kranii; berisi paling banyak foramen'],
['Os ethmoidale','Lamina cribrosa, crista galli, lamina perpendicularis, labyrinthus ethmoidalis (cellulae), concha nasalis superior & media, lamina orbitalis (papyracea)','Lamina papyracea tipis → infeksi sinus ethmoid menyebar ke orbita'],
['Maxilla (2)','Corpus (sinus maxillaris), processus frontalis, zygomaticus, alveolaris, palatinus; foramen infraorbitale','Sinus terbesar'],
['Mandibula','Corpus, ramus, angulus, processus coronoideus & condylaris, foramen mentale & mandibulae, canalis mandibulae','Satu-satunya tulang tengkorak yang bergerak (sendi temporomandibular)']]]},
{t:[['Sutura / fontanel','Antara','Catatan klinis'],[
['Sutura coronalis','Frontale & kedua parietale','Pertemuan dengan sagittalis = bregma'],
['Sutura sagittalis','Kedua parietale','Pertemuan dengan lambdoidea = lambda'],
['Sutura lambdoidea','Parietale & occipitale','—'],
['Sutura squamosa','Parietale & temporale','—'],
['Pterion','Pertemuan frontale, parietale, ala major sphenoidale, temporale (bentuk H)','Tulang tertipis; di bawahnya r. anterior a. meningea media → fraktur menyebabkan hematoma epidural'],
['Fonticulus anterior (bregma)','Berbentuk belah ketupat','Menutup 18–24 bulan; menonjol (TIK naik) atau cekung (dehidrasi)'],
['Fonticulus posterior (lambda)','Segitiga','Menutup 2–3 bulan; patokan posisi kepala janin saat persalinan (UUK)'],
['Fonticulus sphenoidalis & mastoideus','Lateral','Menutup 6–18 bulan']]]}]],
['Fossa cranii anterior',[
'Dibentuk oleh pars orbitalis os frontale, lamina cribrosa os ethmoidale, dan ala minor serta bagian depan corpus os sphenoidale. Isinya lobus frontalis dan bulbus olfactorius.',
{t:[['Foramen / struktur','Tulang','Dilalui oleh','Klinis'],[
['Foramen caecum','Frontale (depan crista galli)','Vena emisaria dari cavum nasi ke sinus sagittalis superior (pada anak)','Jalur infeksi hidung ke intrakranial'],
['Foramina laminae cribrosae','Ethmoidale','Fila olfactoria (N. I)','Fraktur → anosmia & rinore LCS'],
['Foramen ethmoidale anterius','Antara frontale & ethmoidale (dinding medial orbita)','A., V. & N. ethmoidalis anterior','Sumber epistaksis atas'],
['Foramen ethmoidale posterius','Idem, lebih ke belakang','A., V. & N. ethmoidalis posterior','—'],
['Crista galli','Ethmoidale','Tempat melekat falx cerebri','—']]]}]],
['Fossa cranii media',[
'Berbentuk kupu-kupu: bagian tengah adalah sella turcica (corpus sphenoidale), sayap kiri-kanan dibentuk ala major sphenoidale, pars squamosa dan pars petrosa temporale. Isinya lobus temporalis, hipofisis, dan chiasma opticum.',
{t:[['Foramen / struktur','Tulang','Dilalui oleh','Klinis'],[
['Canalis opticus','Ala minor sphenoidale','N. opticus (N. II), a. ophthalmica, selubung meningen','Fraktur kanal → kebutaan'],
['Fissura orbitalis superior','Antara ala major & ala minor sphenoidale','N. III, N. IV, N. VI, N. V1 (n. lacrimalis, frontalis, nasociliaris), v. ophthalmica superior, serabut simpatis','Sindrom fissura orbitalis superior: oftalmoplegia + ptosis + baal dahi'],
['Foramen rotundum','Ala major sphenoidale','N. maxillaris (V2)','Menuju fossa pterygopalatina'],
['Foramen ovale','Ala major sphenoidale','N. mandibularis (V3), n. petrosus minor, a. meningea accessoria, v. emisaria','Akses perkutan untuk neuralgia trigeminal'],
['Foramen spinosum','Ala major sphenoidale (posterolateral f. ovale)','A. & v. meningea media, r. meningeus n. mandibularis','Cedera a. meningea media → hematoma epidural (lucid interval)'],
['Foramen lacerum','Antara apex petrosa, corpus & ala major sphenoidale','Tertutup kartilago; dilewati di atasnya oleh a. carotis interna; n. petrosus major + profundus → n. canalis pterygoidei','Pada orang hidup tidak ada struktur yang benar-benar menembusnya'],
['Canalis caroticus','Pars petrosa temporale','A. carotis interna + pleksus simpatis caroticus internus','—'],
['Hiatus canalis n. petrosi majoris','Permukaan anterior pars petrosa','N. petrosus major (parasimpatis kelenjar lakrimal, cabang N. VII)','—'],
['Hiatus canalis n. petrosi minoris','Lateral dari hiatus petrosi majoris','N. petrosus minor (parasimpatis parotis, cabang N. IX)','—'],
['Sella turcica: fossa hypophysialis','Corpus sphenoidale','Hipofisis','Tumor hipofisis → hemianopia bitemporal (menekan chiasma)'],
['Processus clinoideus anterior, medius, posterior','Sphenoidale','Tempat melekat tentorium & diaphragma sellae','—'],
['Sinus cavernosus (lateral sella)','—','A. carotis interna & N. VI (di dalam sinus); N. III, IV, V1, V2 (di dinding lateral)','Trombosis dari infeksi segitiga bahaya wajah']]]}]],
['Fossa cranii posterior',[
'Paling dalam dan paling luas; dibentuk terutama os occipitale, dengan pars petrosa temporale dan dorsum sellae. Isinya cerebellum, pons, dan medulla oblongata.',
{t:[['Foramen / struktur','Tulang','Dilalui oleh','Klinis'],[
['Meatus acusticus internus','Permukaan posterior pars petrosa','N. facialis (VII) + n. intermedius, N. vestibulocochlearis (VIII), a. & v. labyrinthi','Schwannoma vestibular → tuli, tinitus, paresis wajah'],
['Foramen jugulare','Antara pars petrosa temporale & occipitale','Pars nervosa: N. IX (+ sinus petrosus inferior). Pars vascularis: N. X, N. XI, bulbus v. jugularis interna (lanjutan sinus sigmoideus)','Sindrom foramen jugulare (Vernet): paresis IX, X, XI'],
['Canalis hypoglossi','Di atas condylus occipitalis','N. hypoglossus (XII)','Lesi → lidah deviasi ke sisi lesi saat dijulurkan'],
['Foramen magnum','Occipitale','Medulla oblongata/peralihan ke medulla spinalis, meningen, aa. vertebrales, a. spinalis anterior & posterior, radix spinalis N. XI','Herniasi tonsil cerebellum → henti napas; malformasi Chiari'],
['Canalis condylaris','Di belakang condylus occipitalis (tidak selalu ada)','V. emisaria condylaris','—'],
['Foramen mastoideum','Dekat sutura occipitomastoidea','V. emisaria mastoidea, r. meningeus a. occipitalis','Jalur infeksi mastoiditis'],
['Sulcus sinus transversi & sigmoidei','Occipitale, temporale','Sinus duramater','Mastoidektomi harus menghindari sinus sigmoideus'],
['Clivus','Pars basilaris occipitale + dorsum sellae','Batang otak bersandar di sini; a. basilaris','—']]]}]],
['Foramen wajah & basis eksterna',[
{t:[['Foramen / kanal','Letak','Dilalui oleh','Klinis'],[
['Incisura / foramen supraorbitale','Margo supraorbitalis frontale, ±2,5 cm dari garis tengah','N. & vasa supraorbitalia (dari V1)','Titik tekan nyeri (rangsang nyeri GCS); blok saraf dahi'],
['Foramen infraorbitale','Maxilla, ±1 cm di bawah margo infraorbitalis','N., a., v. infraorbitalis (V2)','Fraktur dasar orbita (blow-out) → baal pipi'],
['Foramen mentale','Mandibula, di bawah premolar II','N. & vasa mentalia (V3)','Blok saraf mentalis untuk bedah bibir bawah'],
['Foramen zygomaticofaciale & zygomaticotemporale','Os zygomaticum','Cabang n. zygomaticus (V2)','—'],
['Foramen mandibulae','Permukaan medial ramus mandibulae, ditutupi lingula','N. & vasa alveolaria inferiora → canalis mandibulae','Blok n. alveolaris inferior (anestesi gigi bawah)'],
['Foramen stylomastoideum','Antara processus styloideus & mastoideus','N. facialis (VII) keluar tengkorak, a. stylomastoidea','Bell’s palsy: inflamasi n. VII di kanal ini; pada bayi foramen dangkal → rentan cedera forsep'],
['Canalis caroticus, apertura externa','Permukaan inferior pars petrosa','A. carotis interna','—'],
['Foramen palatinum majus','Bagian posterolateral palatum durum (dekat molar III)','N. & vasa palatina major','Blok anestesi palatum'],
['Foramina palatina minora','Di belakang foramen palatinum majus','Nn. & vasa palatina minora (palatum molle)','—'],
['Foramen / canalis incisivus','Garis tengah palatum di belakang insisivus','N. nasopalatinus, a. sphenopalatina (cabang akhir)','Blok nasopalatinus'],
['Fissura orbitalis inferior','Antara ala major sphenoidale & maxilla','N. infraorbitalis & n. zygomaticus (V2), v. ophthalmica inferior','—'],
['Canalis pterygoideus (Vidian)','Pangkal processus pterygoideus','N. canalis pterygoidei (petrosus major + profundus), arteri & vena','Parasimpatis ke kelenjar lakrimal & hidung'],
['Foramen sphenopalatinum','Dinding medial fossa pterygopalatina','A. sphenopalatina, n. nasopalatinus & nn. nasales posteriores','Sumber epistaksis posterior (ligasi a. sphenopalatina)'],
['Fissura petrotympanica','Di belakang fossa mandibularis','Chorda tympani (VII) keluar, a. tympanica anterior','Pengecap 2/3 anterior lidah'],
['Meatus acusticus externus','Pars tympanica temporale','Saluran telinga luar','—']]]},
{k:'Rangkuman cepat saraf kranial: I lamina cribrosa · II canalis opticus · III, IV, V1, VI fissura orbitalis superior · V2 foramen rotundum · V3 foramen ovale · VII–VIII meatus acusticus internus (VII keluar lewat foramen stylomastoideum) · IX, X, XI foramen jugulare · XII canalis hypoglossi.'}]],
['Orbita & fossa pterygopalatina',[
{t:[['Dinding orbita','Tulang','Catatan'],[
['Atap','Pars orbitalis frontale, ala minor sphenoidale','Fossa glandulae lacrimalis di anterolateral'],
['Dinding lateral','Zygomaticum, ala major sphenoidale','Paling tebal'],
['Dasar','Maxilla, zygomaticum, processus orbitalis palatinum','Fraktur blow-out ke sinus maksilaris → otot rektus inferior terjepit (diplopia saat melihat ke atas)'],
['Dinding medial','Processus frontalis maxilla, lacrimale, lamina orbitalis ethmoidale, corpus sphenoidale','Paling tipis (lamina papyracea); fossa sacci lacrimalis'],
['Apex','Canalis opticus & fissura orbitalis superior','Sindrom apeks orbita']]]},
{t:[['Fossa pterygopalatina terhubung ke','Melalui','Struktur'],[
['Fossa cranii media','Foramen rotundum','N. maxillaris (V2)'],['Foramen lacerum','Canalis pterygoideus','N. canalis pterygoidei'],['Orbita','Fissura orbitalis inferior','N. infraorbitalis & zygomaticus'],['Cavum nasi','Foramen sphenopalatinum','A. sphenopalatina, nn. nasales'],['Cavum oris','Canalis palatinus major','Nn. palatini'],['Fossa infratemporalis','Fissura pterygomaxillaris','A. maxillaris (bagian ketiga)'],['Nasopharynx','Canalis palatovaginalis','R. pharyngeus']]]},
{k:'Isi utama fossa pterygopalatina: ganglion pterygopalatinum (parasimpatis untuk kelenjar lakrimal, hidung, palatum), n. maxillaris, dan bagian ketiga a. maxillaris.'}]],
['Lihat di model 3D',[
{l:['Buka <b>Lihat di 3D</b>, lalu aktifkan tombol <b>Penanda</b> (titik kuning) di sisi kanan model.','Ketuk titik kuning untuk foramen magnum, ovale, rotundum, spinosum, canalis opticus, canalis hypoglossi, canalis condylaris, canalis pterygoideus, foramen mentale, foramen caecum, dan lainnya; label langsung menyebut nama dan struktur yang melewatinya.','Gunakan potongan <b>Transversal · Mata</b> lalu <b>Hadapkan ke bidang</b> untuk melihat basis kranii dari atas.']}]]],
kl:[['Kedokteran','Fraktur basis kranii anterior: racoon eyes, rinore LCS, anosmia. Fraktur basis media: Battle sign (ekimosis mastoid), otore LCS, hemotimpanum, paresis N. VII/VIII. Hematoma epidural akibat robekan a. meningea media di bawah pterion.'],['Keperawatan','Pada pasien dengan curiga fraktur basis kranii, hindari pemasangan NGT lewat hidung (risiko masuk intrakranial lewat lamina cribrosa); gunakan OGT. Titik tekan supraorbita dipakai untuk menilai respons nyeri GCS.'],['Kebidanan','Ubun-ubun kecil (fonticulus posterior) dan sutura sagittalis menjadi penunjuk posisi kepala janin pada pemeriksaan dalam; moulage terjadi karena tulang tengkorak janin bisa saling tumpang tindih di sutura.']],
poin:['I cribrosa · II opticus · III, IV, V1, VI fissura orbitalis superior · V2 rotundum · V3 ovale.','A. meningea media lewat foramen spinosum; cedera → hematoma epidural.','VII & VIII masuk meatus acusticus internus; VII keluar foramen stylomastoideum.','IX, X, XI + v. jugularis interna lewat foramen jugulare; XII lewat canalis hypoglossi.','Foramen lacerum tertutup kartilago; a. carotis interna lewat di atasnya.','Pterion = titik tertipis, di atas a. meningea media.','Foramen supraorbitale, infraorbitale, mentale hampir segaris vertikal (±2,5 cm dari garis tengah).'],
d3:['skeletal'],lm:1,c3:['trans',.925]});

MATERI.push({id:'d-otak',g:G,gal:'ssp',fig:['otak-lobus'],t:'Otak Detail: Girus, Ventrikel, Inti & Arteri',
s:'Sulkus & girus, area Brodmann, sistem ventrikel & LCS, ganglia basalis, kapsula interna, talamus, batang otak, serebelum, sirkulus Willisi',
intro:'Bab ini melanjutkan bab SSP ke tingkat yang dipakai saat membaca CT/MRI dan menentukan letak lesi: tiap sulkus dan girus beserta fungsinya, seluruh jalur LCS, inti-inti dalam, dan wilayah perdarahan arteri.',
mm:['Otak detail',[['Sulkus',['Centralis','Lateralis','Parieto-occipitalis','Calcarinus','Cinguli']],['Girus & area',['Precentralis (4)','Postcentralis (3,1,2)','Broca (44,45)','Wernicke (22)','Visual (17)']],['Ventrikel',['Lateralis: cornu frontale, temporale, occipitale','F. Monro','Ventrikel III','Aqueductus','Ventrikel IV: Magendie & Luschka']],['Inti dalam',['Caudatus','Putamen','Globus pallidus','Thalamus','Hypothalamus']],['Batang otak & serebelum',['Mesencephalon','Pons','Medulla oblongata','Vermis & hemisfer','Nucleus dentatus']],['Arteri',['ACA','MCA','PCA','Circulus Willisi','Lenticulostriatae']]]],
sec:[
['Sulkus & girus',[
{t:[['Struktur','Letak','Fungsi / klinis'],[
['Sulcus centralis (Rolandi)','Memisahkan lobus frontalis & parietalis','Patokan korteks motorik (depan) & sensorik (belakang)'],
['Sulcus lateralis (Sylvii)','Memisahkan lobus temporalis dari frontal & parietal; dalamnya ada insula','A. cerebri media berjalan di dalamnya'],
['Sulcus parieto-occipitalis','Permukaan medial','Batas lobus parietal–oksipital'],
['Sulcus calcarinus','Permukaan medial lobus oksipital','Korteks visual primer di kedua tepinya'],
['Gyrus precentralis','Depan sulcus centralis','Korteks motorik primer (area 4); homunkulus: tungkai di medial, wajah di lateral'],
['Gyrus postcentralis','Belakang sulcus centralis','Korteks somatosensorik primer (area 3, 1, 2)'],
['Gyrus frontalis inferior: pars opercularis & triangularis','Lobus frontal, hemisfer dominan','Area Broca (44, 45) → afasia motorik (ekspresif)'],
['Gyrus temporalis superior (bagian posterior)','Lobus temporal, hemisfer dominan','Area Wernicke (22) → afasia sensorik (reseptif)'],
['Gyri temporales transversi (Heschl)','Dalam sulcus lateralis','Korteks auditorik primer (41, 42)'],
['Gyrus supramarginalis & angularis','Lobus parietal inferior','Bahasa, membaca, berhitung; lesi angularis → sindrom Gerstmann'],
['Gyrus cinguli','Di atas corpus callosum','Sistem limbik: emosi, motivasi'],
['Gyrus parahippocampalis & uncus','Permukaan medial-inferior lobus temporal','Memori; herniasi unkus menekan N. III (pupil dilatasi ipsilateral)'],
['Insula','Tersembunyi dalam sulcus lateralis','Pengecap, interosepsi'],
['Lobulus paracentralis','Permukaan medial, lanjutan girus pre & postsentral','Tungkai & kontrol berkemih; teritori ACA']]]}]],
['Sistem ventrikel & LCS',[
{t:[['Bagian','Letak','Hubungan'],[
['Ventriculus lateralis: cornu frontale (anterius)','Lobus frontal; dinding lateral = caput nuclei caudati','→ foramen interventriculare'],
['Ventriculus lateralis: pars centralis (corpus)','Lobus parietal, di bawah corpus callosum','—'],
['Atrium (trigonum collaterale)','Pertemuan pars centralis, cornu occipitale & temporale','Glomus plexus choroideus (sering terkalsifikasi di CT)'],
['Cornu occipitale (posterius)','Lobus oksipital','—'],
['Cornu temporale (inferius)','Lobus temporal; dasarnya = hippocampus','Melebar dini pada hidrosefalus'],
['Foramen interventriculare (Monro)','Antara ventrikel lateral & III','Tumor koloid ventrikel III → hidrosefalus akut'],
['Ventriculus tertius','Celah sempit di garis tengah di antara dua thalamus','Adhesio interthalamica melintas di tengahnya'],
['Aqueductus mesencephali (Sylvii)','Di mesencephalon','Bagian tersempit → stenosis akuaduktus pada hidrosefalus kongenital'],
['Ventriculus quartus','Di depan cerebellum, belakang pons & medulla','Lantainya = fossa rhomboidea (inti saraf kranial)'],
['Apertura mediana (Magendie) & laterales (Luschka)','Atap & sisi ventrikel IV','LCS keluar ke ruang subaraknoid (sisterna magna)'],
['Granulationes arachnoideae','Di sinus sagittalis superior','LCS diserap ke darah vena']]]},
{l:['Plexus choroideus (terutama di ventrikel lateral) memproduksi ±500 mL LCS per hari; volume total ±150 mL, jadi diganti ±3–4× sehari.','Hidrosefalus <b>non-komunikans</b>: sumbatan di dalam sistem ventrikel (mis. akuaduktus). <b>Komunikans</b>: gangguan penyerapan di granulasi araknoid (mis. pasca-meningitis atau perdarahan subaraknoid).','Pungsi lumbal dilakukan di bawah ujung medulla spinalis (L1–L2 dewasa), biasanya L3–L4 atau L4–L5.']}]],
['Ganglia basalis, kapsula interna & diencephalon',[
{t:[['Struktur','Letak','Fungsi / klinis'],[
['Nucleus caudatus (caput, corpus, cauda)','Melengkung mengikuti ventrikel lateral','Atrofi caput pada penyakit Huntington (ventrikel tampak melebar)'],
['Putamen','Lateral dari capsula interna','Bersama caudatus = striatum; tempat tersering perdarahan hipertensif'],
['Globus pallidus (externus & internus)','Medial dari putamen','Putamen + pallidus = nucleus lentiformis; target DBS'],
['Nucleus subthalamicus','Di bawah thalamus','Lesi → hemibalismus kontralateral'],
['Substantia nigra','Mesencephalon','Neuron dopaminergik; degenerasi → Parkinson'],
['Capsula interna: crus anterius','Antara caudatus & lentiformis','Serabut talamokortikal & frontopontin'],
['Capsula interna: genu','Siku di antara kedua crus','Serabut kortikobulbar (wajah)'],
['Capsula interna: crus posterius','Antara thalamus & lentiformis','Traktus kortikospinal & sensorik; infark lakunar kecil → hemiparesis total kontralateral'],
['Thalamus','Di kedua sisi ventrikel III','Stasiun relai: VPL (tubuh), VPM (wajah), LGN (penglihatan), MGN (pendengaran), VA/VL (motorik)'],
['Hypothalamus','Di bawah thalamus, dasar ventrikel III; corpus mamillare, infundibulum','Suhu, lapar-haus, ritme sirkadian (n. suprachiasmaticus), ADH & oksitosin (n. supraopticus & paraventricularis)'],
['Epithalamus: glandula pinealis','Atap ventrikel III posterior','Melatonin; kalsifikasi = penanda garis tengah di CT']]]}]],
['Batang otak & serebelum',[
{t:[['Bagian','Struktur penting','Inti saraf kranial'],[
['Mesencephalon','Pedunculus cerebri, substantia nigra, nucleus ruber, colliculus superior (visual) & inferior (auditori), aqueductus','N. III & IV (N. IV satu-satunya keluar dari dorsal & menyilang)'],
['Pons','Pars basilaris (serabut pontoserebelar), tegmentum, pedunculus cerebellaris medius','N. V, VI, VII, VIII; colliculus facialis di lantai ventrikel IV'],
['Medulla oblongata','Pyramis (dekusasio piramidum), oliva, tuberculum gracile & cuneatum, area postrema','N. IX, X, XI (bagian kranial), XII; pusat napas & vasomotor']]]},
{t:[['Serebelum','Bagian','Fungsi / klinis'],[
['Lobus anterior & posterior','Dipisah fissura prima','Koordinasi tungkai & lengan'],
['Lobus flocculonodularis','Flocculus + nodulus','Keseimbangan, gerak mata (vestibuloserebelum)'],
['Vermis','Garis tengah','Postur & cara berjalan; lesi → ataksia trunkal'],
['Hemisfer','Lateral','Lesi → ataksia ipsilateral, dismetria, intention tremor'],
['Tonsilla cerebelli','Bagian inferomedial hemisfer','Herniasi ke foramen magnum'],
['Nuclei cerebelli','Dentatus, emboliformis, globosus, fastigii (lateral → medial)','Keluaran utama serebelum'],
['Pedunculus cerebellaris superior, medius, inferior','Ke mesencephalon, pons, medulla','Superior = keluaran utama']]]}]],
['Arteri otak & circulus Willisi',[
{t:[['Arteri','Asal','Wilayah','Gejala sumbatan'],[
['A. cerebri anterior (ACA)','A. carotis interna','Permukaan medial lobus frontal & parietal','Lemah & baal tungkai kontralateral > lengan, inkontinensia'],
['A. cerebri media (MCA)','A. carotis interna (lanjutan langsung)','Permukaan lateral hemisfer, ganglia basalis (aa. lenticulostriatae)','Lemah wajah & lengan > tungkai, afasia (dominan), neglect (non-dominan)'],
['A. cerebri posterior (PCA)','A. basilaris','Lobus oksipital, temporal inferior, thalamus','Hemianopia homonim dengan macular sparing'],
['A. communicans anterior','Menghubungkan kedua ACA','—','Lokasi aneurisma sakular tersering'],
['A. communicans posterior','ICA ke PCA','—','Aneurisma menekan N. III (pupil melebar)'],
['A. basilaris','Gabungan kedua a. vertebralis di tepi bawah pons','Pons, cerebellum, PCA','Sindrom locked-in'],
['PICA','A. vertebralis','Medulla lateral, cerebellum inferior','Sindrom Wallenberg'],
['AICA & a. superior cerebelli','A. basilaris','Pons, cerebellum','—']]]}]],
['Lihat di model 3D',[
{l:['<b>Lihat di 3D</b> membuka sistem saraf. Ketuk girus (precentral, postcentral, superior frontal, dst.) dan sulkus di permukaan otak.','Aktifkan <b>Hantu</b> untuk melihat ventrikel lateral, ventrikel III–IV, nucleus caudatus, putamen, thalamus di dalam otak.','Nyalakan <b>Penanda</b> untuk titik-titik seperti lobus, fisura, dan inti.','Potongan <b>Koronal · Tengah</b> dan <b>Transversal · Otak</b> meniru irisan MRI.']}]]],
kl:[['Kedokteran','Lokalisasi lesi: hemiparesis + afasia → MCA dominan; hemiparesis + gangguan saraf kranial kontralateral (crossed) → batang otak; ataksia ipsilateral → serebelum.'],['Keperawatan','Pemantauan pupil dan GCS penting karena herniasi unkus menekan N. III (pupil melebar ipsilateral) sebelum kesadaran turun berat.'],['Kebidanan','Hidrosefalus janin terdeteksi di USG dari pelebaran atrium ventrikel lateral (>10 mm); perdarahan intraventrikular sering pada bayi prematur di matriks germinal.']],
poin:['Broca (44, 45) di girus frontal inferior; Wernicke (22) di girus temporal superior posterior.','Jalur LCS: ventrikel lateral → Monro → ventrikel III → akuaduktus → ventrikel IV → Magendie/Luschka → subaraknoid → granulasi araknoid.','Crus posterius capsula interna membawa traktus kortikospinal.','Substantia nigra → Parkinson; caudatus → Huntington; subthalamicus → hemibalismus.','N. III–IV mesencephalon; V–VIII pons; IX–XII medulla.','ACA tungkai, MCA wajah-lengan-bahasa, PCA penglihatan.'],
d3:['nervous'],lm:1,c3:['trans',.94]});

MATERI.push({id:'d-paru',g:G,gal:'respi',fig:['bronkus'],t:'Paru Detail: Lobus, Segmen Bronkopulmonal & Hilum',
s:'Fisura, 10 segmen kanan & 8–10 segmen kiri, isi hilum, pleura & resesus, garis proyeksi, aspirasi',
intro:'Segmen bronkopulmonal adalah unit anatomis dan bedah paru: masing-masing punya bronkus segmental dan cabang a. pulmonalis sendiri, sehingga bisa direseksi tersendiri. Model 3D di aplikasi ini juga memuat bronkus segmental (kode BI–BX).',
mm:['Paru detail',[['Kanan (3 lobus)',['Superior: apikal, posterior, anterior','Media: lateral, medial','Inferior: superior + 4 basal']],['Kiri (2 lobus)',['Superior: apikoposterior, anterior, lingula superior & inferior','Inferior: superior + basal anteromedial, lateral, posterior']],['Fisura',['Obliqua (kanan & kiri)','Horizontalis (kanan)']],['Hilum',['Bronkus','A. pulmonalis','Vv. pulmonales','Nodi bronchopulmonales']],['Pleura',['Parietalis: costalis, diaphragmatica, mediastinalis, cervicalis','Recessus costodiaphragmaticus']]]],
sec:[
['Lobus & fisura',[
{t:[['Ciri','Paru kanan','Paru kiri'],[
['Lobus','3 (superior, media, inferior)','2 (superior dengan lingula, inferior)'],
['Fisura','Obliqua + horizontalis','Obliqua saja'],
['Bentuk','Lebih pendek & lebar (hepar mendorong diafragma kanan lebih tinggi)','Lebih panjang & sempit; incisura cardiaca & lingula'],
['Bronkus utama','Lebih lebar, pendek (±2,5 cm), lebih vertikal','Lebih sempit, panjang (±5 cm), lebih horizontal'],
['Proyeksi fisura obliqua','Dari prosesus spinosus T2 di belakang ke kartilago kosta VI di depan (mengikuti batas medial skapula saat lengan diangkat)','Sama'],
['Proyeksi fisura horizontalis','Kartilago kosta IV ke linea midaxillaris (bertemu fisura obliqua)','—']]]}]],
['Segmen bronkopulmonal',[
{t:[['Lobus','Paru kanan (10)','Paru kiri (8–10)'],[
['Superior','SI apikal · SII posterior · SIII anterior','SI+II apikoposterior · SIII anterior · SIV lingula superior · SV lingula inferior'],
['Media (kanan) / lingula (kiri)','SIV lateral · SV medial','(lingula termasuk lobus superior kiri)'],
['Inferior','SVI superior · SVII basal medial · SVIII basal anterior · SIX basal lateral · SX basal posterior','SVI superior · SVII+VIII basal anteromedial · SIX basal lateral · SX basal posterior']]]},
{k:'Benda asing teraspirasi lebih sering masuk bronkus utama kanan. Pada posisi telentang, aspirasi masuk ke segmen superior lobus inferior (SVI) dan segmen posterior lobus superior (SII); pada posisi tegak, ke segmen basal lobus inferior.'}]],
['Hilum & radix pulmonis',[
{t:[['Struktur','Paru kanan','Paru kiri'],[
['Paling superior','Bronkus lobus superior (eparterial)','A. pulmonalis sinistra'],
['Tengah','A. pulmonalis dextra','Bronkus utama kiri (di belakang a. pulmonalis)'],
['Anterior & inferior','Vv. pulmonales superior & inferior','Vv. pulmonales superior & inferior'],
['Lain-lain','Aa. & vv. bronchiales, plexus pulmonalis (vagus & simpatis), pembuluh limfe, nodi bronchopulmonales','Sama'],
['Lig. pulmonale','Lipatan pleura di bawah hilum','Memberi ruang bagi vena pulmonal untuk melebar']]]},
'Kesan (impresi) di permukaan mediastinal: paru kanan terdapat impresi V. cava superior, v. azygos, oesophagus; paru kiri terdapat impresi jantung (dalam), arcus aortae, aorta descendens.']],
['Pleura & garis proyeksi',[
{t:[['Garis','Batas paru (ekspirasi tenang)','Batas pleura parietalis'],[
['Linea midclavicularis','Iga VI','Iga VIII'],['Linea midaxillaris','Iga VIII','Iga X'],['Linea paravertebralis','Iga X','Iga XII'],['Puncak (cupula)','±2–3 cm di atas sepertiga medial klavikula','Sama (pleura cervicalis) → risiko pneumotoraks saat kanulasi v. subclavia']]]},
{l:['<b>Recessus costodiaphragmaticus</b>: celah pleura antara garis batas paru dan pleura; cairan pleura berkumpul di sini (sudut kostofrenikus tumpul di foto toraks).','<b>Recessus costomediastinalis</b>: di belakang sternum, terutama kiri (incisura cardiaca).','Pleura parietalis peka nyeri (nn. intercostales & phrenicus); pleura visceralis tidak.','Torakosentesis: di sela iga di atas tepi atas iga (di bawahnya berjalan v-a-n intercostalis), biasanya SIC VII–IX linea axillaris posterior/midaxillaris.']}]],
['Lihat di model 3D',[
{l:['<b>Lihat di 3D</b> membuka organ dalam. Aktifkan <b>Hantu</b>, lalu ketuk bronkus segmental, misalnya "Anterior segmental bronchus of right lung (BIII)".','Penanda fisura (oblique & horizontal fissure) dan segmen tersedia sebagai titik kuning bila <b>Penanda</b> dinyalakan.','Potongan <b>Koronal · Tengah</b> memperlihatkan percabangan trakea & bronkus utama.']}]]],
kl:[['Kedokteran','Pneumonia lobaris dan atelektasis dibaca dari batas fisura di foto toraks: konsolidasi lobus media kanan menghapus batas jantung kanan (silhouette sign), lingula menghapus batas jantung kiri.'],['Keperawatan','Drainase postural memakai posisi sesuai segmen: segmen apikal posisi duduk, segmen basal posterior posisi tengkurap kepala lebih rendah.'],['Kebidanan','Pada kehamilan lanjut diafragma terdorong ±4 cm ke atas; volume residu menurun tetapi kapasitas vital relatif tetap.']],
poin:['Kanan 3 lobus/10 segmen; kiri 2 lobus/8–10 segmen (lingula = SIV–SV kiri).','Benda asing → bronkus utama kanan.','Hilum kanan: bronkus eparterial paling atas; hilum kiri: a. pulmonalis paling atas.','Garis 6-8-10 (paru) dan 8-10-12 (pleura).','Torakosentesis di tepi atas iga.'],
d3:['visceral','skeletal'],lm:1,s3:'Right lung'});

/* Info tambahan untuk penanda 3D: nama model → [Latin, isi/dilalui, klinis] */
window.LMX={
'Foramen magnum':['Foramen magnum','Medulla oblongata, meningen, aa. vertebrales, aa. spinales, radix spinalis N. XI','Herniasi tonsil serebelum, malformasi Chiari'],
'Foramen ovale':['Foramen ovale','N. mandibularis (V3), n. petrosus minor, a. meningea accessoria','Akses perkutan neuralgia trigeminal'],
'Foramen rotundum':['Foramen rotundum','N. maxillaris (V2)','Menuju fossa pterygopalatina'],
'Foramen spinosum':['Foramen spinosum','A. & v. meningea media, r. meningeus V3','Hematoma epidural'],
'Optic canal':['Canalis opticus','N. opticus (II), a. ophthalmica','Fraktur → kebutaan'],
'Hypoglossal canal':['Canalis hypoglossi','N. hypoglossus (XII)','Lidah deviasi ke sisi lesi'],
'Condylar canal':['Canalis condylaris','V. emisaria condylaris','—'],
'Pterygoid canal':['Canalis pterygoideus','N. canalis pterygoidei (Vidian), arteri & vena','Parasimpatis kelenjar lakrimal & hidung'],
'Mental foramen':['Foramen mentale','N. & vasa mentalia (V3)','Blok saraf mentalis'],
'Foramen caecum of frontal bone':['Foramen caecum','V. emisaria ke sinus sagittalis superior','Jalur infeksi hidung'],
'Foramen transversarium':['Foramen transversarium','A. & v. vertebralis (C1–C6)','Diseksi a. vertebralis'],
'Intervertebral foramen':['Foramen intervertebrale','N. spinalis, a. & v. radicularis','Hernia diskus menekan radiks'],
'Vertebral foramen':['Foramen vertebrale','Medulla spinalis & meningen (bersama membentuk canalis vertebralis)','Stenosis kanal'],
'Parietal foramen':['Foramen parietale','V. emisaria parietalis','—'],
'Greater sciatic foramen':['Foramen ischiadicum majus','M. piriformis; di atasnya vasa & n. gluteus superior; di bawahnya n. ischiadicus, vasa & n. gluteus inferior, vasa pudenda interna, n. pudendus','Injeksi IM gluteal di kuadran superolateral'],
'Lesser sciatic foramen':['Foramen ischiadicum minus','Tendo m. obturator internus, vasa pudenda interna & n. pudendus (masuk perineum)','Blok n. pudendus pada persalinan'],
'Obturator foramen':['Foramen obturatum','Tertutup membrana obturatoria; canalis obturatorius dilalui vasa & n. obturatorius','Hernia obturatoria'],
'Sacral hiatus':['Hiatus sacralis','Ujung canalis sacralis; filum terminale, nn. coccygei','Anestesi kaudal'],
'Sacral canal':['Canalis sacralis','Cauda equina, filum terminale','—'],
'Groove for middle meningeal artery':['Sulcus a. meningeae mediae','A. meningea media','Fraktur pterion → hematoma epidural'],
'Groove for transverse sinus':['Sulcus sinus transversi','Sinus transversus','—'],
'Radial groove':['Sulcus n. radialis','N. radialis & a. profunda brachii','Fraktur korpus humerus → wrist drop'],
'Groove for ulnar nerve':['Sulcus n. ulnaris','N. ulnaris (di belakang epicondylus medialis)','"Funny bone", cubital tunnel'],
'Scapular notch':['Incisura scapulae','N. suprascapularis (di bawah lig. transversum), a. suprascapularis di atasnya','Jebakan n. suprascapularis'],
'Costal groove':['Sulcus costae','V., a., n. intercostalis (VAN dari atas ke bawah)','Jarum torakosentesis di tepi atas iga'],
'Hypophysial fossa':['Fossa hypophysialis','Hipofisis','Tumor → hemianopia bitemporal'],
'Anterior clinoid process':['Processus clinoideus anterior','Tempat melekat tentorium','—'],
'Posterior clinoid process':['Processus clinoideus posterior','Tempat melekat tentorium','—'],
'Occipital condyle':['Condylus occipitalis','Bersendi dengan atlas (art. atlanto-occipitalis)','Gerak mengangguk'],
'(Supra-orbital notch)':['Incisura supraorbitalis','N. & vasa supraorbitalia (V1)','Titik tekan nyeri GCS'],
'Opening of frontal sinus':['Apertura sinus frontalis','Drainase sinus frontalis ke meatus nasi medius','Sinusitis frontal'],
'Spiral canal of cochlea':['Canalis spiralis cochleae','Ductus cochlearis, organ Corti','Tuli sensorineural'],
'Anterior semicircular canal':['Canalis semicircularis anterior','Ductus semicircularis anterior','Vertigo'],
'Lateral semicircular canal':['Canalis semicircularis lateralis','Ductus semicircularis lateralis','Uji kalori'],
'Posterior semicircular canal':['Canalis semicircularis posterior','Ductus semicircularis posterior','BPPV tersering (manuver Epley)'],
'Oblique fissure of right lung':['Fissura obliqua pulmonis dextri','Memisahkan lobus inferior dari superior & media','—'],
'Horizontal fissure of right lung':['Fissura horizontalis pulmonis dextri','Memisahkan lobus superior & media','Setinggi kartilago kosta IV'],
'Oblique fissure of left lung':['Fissura obliqua pulmonis sinistri','Memisahkan lobus superior & inferior','—'],
'Cardiac notch of left lung':['Incisura cardiaca pulmonis sinistri','Tempat jantung menempel; area perikardiosentesis tanpa paru','—'],
'Fissure for ligamentum teres':['Fissura ligamenti teretis','Lig. teres hepatis (sisa v. umbilicalis)','Rekanalisasi pada hipertensi portal (caput medusae)'],
'Fissure for ligamentum venosum':['Fissura ligamenti venosi','Lig. venosum (sisa ductus venosus), omentum minus','—'],
'Acetabular notch':['Incisura acetabuli','Lig. transversum acetabuli, a. lig. capitis femoris','—'],
'Trochlear notch':['Incisura trochlearis','Bersendi dengan trochlea humeri','—'],
'Mastoid notch':['Incisura mastoidea','Origo venter posterior m. digastricus','—']};
const KX=[
['d-jantung','Struktur yang batas-batasnya membentuk trigonum Koch adalah…',['Tendo Todaro, kuspis septalis trikuspid, ostium sinus coronarius','Crista terminalis, fossa ovalis, VCS','Kuspis anterior mitral, aorta, septum membranaceum','Trabecula septomarginalis, conus arteriosus, crista supraventricularis'],'Apeks trigonum Koch adalah lokasi nodus AV.'],
['d-jantung','Trabecula septomarginalis (moderator band) penting karena membawa…',['Crus dextrum berkas His ke m. papillaris anterior','Nodus SA ke atrium kiri','Arteri koroner kanan','Chordae tendineae kuspis septalis'],'Memastikan m. papillaris anterior berkontraksi tepat waktu.'],
['d-jantung','M. papillaris yang paling rentan ruptur pada infark inferior adalah…',['Posteromedialis ventrikel kiri','Anterolateralis ventrikel kiri','Anterior ventrikel kanan','Septalis ventrikel kanan'],'Hanya mendapat darah dari satu arteri (PDA).'],
['d-jantung','Arteri koroner kiri keluar dari…',['Sinus aortae kiri','Sinus aortae posterior','Truncus pulmonalis','Sinus aortae kanan'],'Sinus posterior = non-koroner.'],
['d-jantung','Sumber tersering trombus pada fibrilasi atrium adalah…',['Auricula sinistra','Auricula dextra','Fossa ovalis','Ventrikel kanan'],'Sekitar 90% trombus AF berasal dari auricula kiri.'],
['d-jantung','Nodus SA terletak di…',['Ujung atas crista terminalis dekat ostium VCS','Apeks trigonum Koch','Pars membranacea septum','Trabecula septomarginalis'],'Nodus AV yang di trigonum Koch.'],
['d-jantung','Lokasi tersering VSD adalah…',['Pars membranacea septum interventriculare','Pars muscularis apikal','Septum interatriale','Conus arteriosus'],'VSD perimembranosa.'],
['d-jantung','Katup mitral didengar paling jelas di…',['SIC V linea midclavicularis kiri','SIC II parasternal kanan','SIC II parasternal kiri','SIC IV parasternal kiri'],'Area apeks.'],
['d-jantung','Sinus pericardii yang dimasuki jari saat bedah untuk menjepit aorta & truncus pulmonalis adalah…',['Sinus transversus','Sinus obliquus','Sinus coronarius','Recessus costomediastinalis'],'Sinus transversus berada di belakang kedua arteri besar.'],
['d-jantung','Dominansi koroner ditentukan oleh arteri yang memberi…',['R. interventricularis posterior (PDA)','LAD','R. marginalis sinister','A. nodi SA'],'Sekitar 70% populasi dominan kanan.'],
['d-tengkorak','N. maxillaris (V2) keluar dari tengkorak melalui…',['Foramen rotundum','Foramen ovale','Foramen spinosum','Fissura orbitalis superior'],'V3 lewat foramen ovale.'],
['d-tengkorak','A. meningea media masuk ke rongga kepala melalui…',['Foramen spinosum','Foramen ovale','Foramen lacerum','Canalis caroticus'],'Cedera → hematoma epidural.'],
['d-tengkorak','Struktur yang melewati foramen jugulare adalah…',['N. IX, X, XI dan v. jugularis interna','N. VII dan VIII','N. XII','A. carotis interna'],'N. XII lewat canalis hypoglossi.'],
['d-tengkorak','N. III, IV, V1, dan VI memasuki orbita melalui…',['Fissura orbitalis superior','Canalis opticus','Fissura orbitalis inferior','Foramen rotundum'],'Canalis opticus untuk N. II dan a. ophthalmica.'],
['d-tengkorak','N. facialis keluar dari tengkorak melalui…',['Foramen stylomastoideum','Meatus acusticus internus','Foramen jugulare','Foramen ovale'],'Masuk lewat meatus acusticus internus, keluar lewat foramen stylomastoideum.'],
['d-tengkorak','Fraktur lamina cribrosa dapat menyebabkan…',['Anosmia dan rinore LCS','Battle sign','Paresis N. XII','Ptosis'],'Fila olfactoria melewati lamina cribrosa.'],
['d-tengkorak','Pterion klinis penting karena di bawahnya berjalan…',['R. anterior a. meningea media','Sinus sigmoideus','A. carotis interna','N. facialis'],'Fraktur pterion → hematoma epidural.'],
['d-tengkorak','Ubun-ubun besar (fonticulus anterior) normalnya menutup pada usia…',['18–24 bulan','2–3 bulan','6 bulan','5 tahun'],'Fonticulus posterior menutup 2–3 bulan.'],
['d-tengkorak','Dinding orbita paling tipis adalah…',['Dinding medial (lamina papyracea)','Dinding lateral','Atap','Apeks'],'Infeksi sinus ethmoid dapat menyebar ke orbita.'],
['d-tengkorak','Foramen infraorbitale dilalui oleh…',['N. infraorbitalis (V2)','N. supraorbitalis (V1)','N. mentalis (V3)','N. facialis'],'Fraktur blow-out → baal pipi.'],
['d-otak','Area Broca terletak di…',['Gyrus frontalis inferior hemisfer dominan','Gyrus temporalis superior','Gyrus precentralis','Gyrus angularis'],'Area 44 dan 45.'],
['d-otak','LCS dari ventrikel III mengalir ke ventrikel IV melalui…',['Aqueductus mesencephali','Foramen Monro','Apertura Magendie','Granulasi araknoid'],'Bagian tersempit sistem ventrikel.'],
['d-otak','Traktus kortikospinal di capsula interna berjalan di…',['Crus posterius','Crus anterius','Genu','Capsula externa'],'Genu membawa serabut kortikobulbar.'],
['d-otak','Lesi nucleus subthalamicus menyebabkan…',['Hemibalismus kontralateral','Parkinsonisme','Afasia','Ataksia ipsilateral'],'Gerakan melempar tak terkendali.'],
['d-otak','Inti saraf kranial yang terletak di pons adalah…',['N. V, VI, VII, VIII','N. III, IV','N. IX, X, XII','N. I, II'],'III–IV mesencephalon, IX–XII medulla.'],
['d-otak','Sumbatan a. cerebri anterior khas menyebabkan…',['Kelemahan tungkai kontralateral lebih berat','Afasia global','Hemianopia homonim','Sindrom Wallenberg'],'ACA memperdarahi lobulus paracentralis.'],
['d-otak','Herniasi unkus menekan…',['N. oculomotorius → pupil ipsilateral melebar','N. abducens bilateral','Chiasma opticum','N. hypoglossus'],'Tanda bahaya pada pemantauan pupil.'],
['d-paru','Jumlah segmen bronkopulmonal paru kanan adalah…',['10','8','5','12'],'Kiri 8–10 karena penggabungan segmen.'],
['d-paru','Lingula paru kiri terdiri atas segmen…',['Lingula superior & inferior (SIV–SV)','Apikoposterior & anterior','Basal anteromedial & lateral','Superior & basal posterior'],'Lingula adalah bagian lobus superior kiri.'],
['d-paru','Pada posisi telentang, aspirasi paling sering masuk ke…',['Segmen superior lobus inferior kanan','Lobus media','Lingula','Segmen basal anterior kiri'],'Juga segmen posterior lobus superior.'],
['d-paru','Batas bawah pleura parietalis di linea midaxillaris adalah iga…',['X','VI','VIII','XII'],'Paru: 6-8-10, pleura: 8-10-12.'],
['d-paru','Struktur paling superior pada hilum paru kanan adalah…',['Bronkus lobus superior (eparterial)','A. pulmonalis','V. pulmonalis superior','Bronkus utama kiri'],'Pada hilum kiri, a. pulmonalis paling atas.']];
KX.forEach(q=>KUIS.push(q));
})();
(function(){
MATERI.push({id:'d-pembuluh',g:'Anatomi Detail',gal:'vaskular',fig:['jantung-koroner'],t:'Percabangan Aorta, Vena Kava & Arteri Koroner',
s:'Aorta per segmen dan setiap cabangnya, vena kava superior & inferior beserta anak sungainya, arteri & vena koroner, sistem porta',
intro:'Bab ini memetakan pohon pembuluh besar dari pangkalnya: aorta (ascendens → arcus → thoracica → abdominalis → iliaca), vena kava superior dan inferior beserta setiap muaranya, serta arteri koroner. Di model 3D setiap pembuluh bisa diketuk lalu ditelusuri lewat tombol "Cabang dari" dan "Percabangan".',
mm:['Pembuluh besar',[['Aorta ascendens',['RCA','LCA → LAD, LCx']],['Arcus aortae',['Truncus brachiocephalicus','A. carotis communis sinistra','A. subclavia sinistra']],['Aorta thoracica',['Aa. intercostales posteriores','Rr. bronchiales, oesophageales','Aa. phrenicae superiores']],['Aorta abdominalis',['Truncus coeliacus (T12)','AMS (L1)','Aa. renales (L1–L2)','Aa. gonadales (L2)','AMI (L3)','Bifurkasio L4']],['V. cava superior',['V. brachiocephalica ka & ki','V. azygos']],['V. cava inferior',['Vv. iliacae communes','Vv. lumbales','V. gonadalis kanan','Vv. renales','V. suprarenalis kanan','Vv. hepaticae']]]],
sec:[
['Aorta per segmen',[
{t:[['Segmen','Batas & letak','Cabang'],[
['Aorta ascendens','Ostium aortae (ventrikel kiri) → angulus sterni; di dalam perikardium','A. coronaria dextra, a. coronaria sinistra'],
['Arcus aortae','Setinggi T4, melengkung ke kiri-belakang di mediastinum superior','Truncus brachiocephalicus, a. carotis communis sinistra, a. subclavia sinistra'],
['Aorta thoracica (descendens)','T4 → hiatus aorticus diafragma (T12), mediastinum posterior','Aa. intercostales posteriores III–XI, a. subcostalis, aa. phrenicae superiores, rr. bronchiales, oesophageales, pericardiaci, mediastinales'],
['Aorta abdominalis','T12 → bifurkasio L4, retroperitoneal kiri garis tengah','Lihat tabel cabang aorta abdominalis'],
['Bifurkasio aortae','Setinggi L4 (setinggi umbilikus & krista iliaka)','A. iliaca communis dextra & sinistra, a. sacralis mediana']]]},
{k:'Patokan permukaan: bifurkasio aorta setinggi umbilikus atau garis antar puncak krista iliaka (L4). Pada orang kurus, pulsasi aorta abdominalis teraba di epigastrium.'}]],
['Cabang arcus aortae',[
{t:[['Arteri','Cabang','Wilayah'],[
['Truncus brachiocephalicus','A. subclavia dextra, a. carotis communis dextra','Kepala-leher & lengan kanan'],
['A. carotis communis','A. carotis interna & externa (bifurkasio setinggi C4; sinus & glomus caroticum)','Kepala & leher'],
['A. carotis interna','A. ophthalmica, a. communicans posterior, a. choroidea anterior, a. cerebri anterior & media','Otak 2/3 anterior, mata'],
['A. carotis externa','A. thyroidea superior, a. pharyngea ascendens, a. lingualis, a. facialis, a. occipitalis, a. auricularis posterior, a. maxillaris, a. temporalis superficialis','Tiroid, wajah, lidah, kulit kepala, meningen, gigi, hidung'],
['A. subclavia','Bagian 1: a. vertebralis, a. thoracica interna, truncus thyrocervicalis · Bagian 2: truncus costocervicalis · Bagian 3: a. dorsalis scapulae','Otak posterior, leher, dinding dada, bahu, lengan'],
['A. axillaris → a. brachialis','A. thoracoacromialis, thoracica lateralis, subscapularis, circumflexa humeri · a. profunda brachii · terminal a. radialis & ulnaris','Bahu, lengan, lengan bawah, tangan (arcus palmaris)']]]}]],
['Cabang aorta abdominalis',[
{t:[['Setinggi','Cabang','Jenis','Wilayah'],[
['T12','A. phrenica inferior (→ a. suprarenalis superior)','Parietal, berpasangan','Diafragma bawah, adrenal'],
['T12','Truncus coeliacus → a. gastrica sinistra, a. splenica, a. hepatica communis','Viseral tunggal (foregut)','Esofagus abdominal, lambung, duodenum proksimal, hati, empedu, pankreas, limpa'],
['L1','A. mesenterica superior → a. pancreaticoduodenalis inferior, aa. jejunales & ileales, a. ileocolica, a. colica dextra & media','Viseral tunggal (midgut)','Duodenum distal s.d. 2/3 kolon transversum'],
['L1','A. suprarenalis media','Viseral berpasangan','Adrenal'],
['L1–L2','A. renalis (→ a. suprarenalis inferior, 5 a. segmentalis)','Viseral berpasangan','Ginjal'],
['L2','A. testicularis / ovarica','Viseral berpasangan','Gonad'],
['L3','A. mesenterica inferior → a. colica sinistra, aa. sigmoideae, a. rectalis superior','Viseral tunggal (hindgut)','1/3 distal kolon transversum s.d. rektum atas'],
['L1–L4','Aa. lumbales (4 pasang)','Parietal','Dinding perut posterior, medula spinalis'],
['L4','Aa. iliacae communes + a. sacralis mediana','Terminal','Panggul & tungkai']]]},
{t:[['Truncus coeliacus','Cabang lanjutan'],[
['A. gastrica sinistra','Rr. oesophageales; anastomosis dengan a. gastrica dextra di curvatura minor'],
['A. splenica','Rr. pancreatici, aa. gastricae breves, a. gastro-omentalis sinistra, rr. splenici'],
['A. hepatica communis','A. gastroduodenalis (→ a. pancreaticoduodenalis superior, a. gastro-omentalis dextra) dan a. hepatica propria (→ a. gastrica dextra, a. hepatica dextra [→ a. cystica] & sinistra)']]]}]],
['Vena kava superior & inferior',[
{t:[['Vena','Dibentuk oleh / letak','Anak sungai (muara)'],[
['V. cava superior','V. brachiocephalica dextra + sinistra di belakang kartilago kosta I kanan; masuk atrium kanan setinggi kartilago kosta III','V. brachiocephalica dextra & sinistra, v. azygos'],
['V. brachiocephalica','V. jugularis interna + v. subclavia di belakang sendi sternoklavikular (angulus venosus)','V. vertebralis, v. thoracica interna, v. thyroidea inferior; ductus thoracicus (kiri) & ductus lymphaticus dexter (kanan)'],
['V. azygos','Naik di kanan vertebra torakal, melengkung di atas hilum paru kanan (T4)','Vv. intercostales posteriores kanan, v. hemiazygos & hemiazygos accessoria, vv. oesophageales & bronchiales'],
['V. cava inferior','V. iliaca communis dextra + sinistra setinggi L5; naik di kanan aorta; menembus diafragma setinggi T8','Vv. iliacae communes, vv. lumbales, v. testicularis/ovarica dextra, vv. renales, v. suprarenalis dextra, vv. phrenicae inferiores, vv. hepaticae'],
['V. renalis sinistra','Panjang, menyilang di depan aorta di bawah AMS','V. testicularis/ovarica sinistra, v. suprarenalis sinistra, v. phrenica inferior sinistra']]]},
{k:'Mnemonik anak sungai VCI dari bawah ke atas: "I Like To Rise So High" = Iliaca communis, Lumbal, Testicularis kanan, Renal, Suprarenal kanan, Hepatik. Gonad dan adrenal kiri tidak langsung ke VCI, melainkan ke v. renalis kiri.'}]],
['Sistem porta hepatis',[
{t:[['Vena','Dibentuk / anak sungai','Anastomosis portosistemik (klinis)'],[
['V. portae hepatis','V. mesenterica superior + v. splenica di belakang leher pankreas; menerima v. gastrica sinistra & dextra, v. cystica, vv. paraumbilicales','—'],
['V. gastrica sinistra','Curvatura minor → v. porta','Dengan vv. oesophageales (→ azygos): varises esofagus'],
['Vv. paraumbilicales','Lig. teres hepatis → v. porta','Dengan vv. epigastricae: caput medusae'],
['V. rectalis superior (via v. mesenterica inferior)','Rektum atas → v. splenica','Dengan v. rectalis media & inferior (→ v. iliaca interna): hemoroid interna'],
['Vena retroperitoneal kolon','Kolon asendens/desendens','Dengan vv. lumbales & renales (vena Retzius)']]]}]],
['Arteri & vena koroner',[
{t:[['Arteri','Cabang','Wilayah'],[
['A. coronaria dextra (RCA)','A. nodi SA (±60%), r. coni, r. marginalis dexter, a. nodi AV, PDA (dominansi kanan ±70%), r. posterolateralis','Atrium & ventrikel kanan, nodus SA & AV, septum posterior, dinding inferior VK'],
['A. coronaria sinistra (left main)','LAD dan LCx (kadang r. intermedius)','Sebagian besar ventrikel kiri'],
['LAD (r. interventricularis anterior)','Rr. diagonales, rr. septales','Dinding anterior VK, apeks, 2/3 anterior septum'],
['LCx (r. circumflexus)','Rr. marginales sinistri (OM), a. nodi SA (±40%), PDA (dominansi kiri)','Dinding lateral & posterior VK, atrium kiri']]]},
{t:[['Vena','Berjalan bersama','Muara'],[
['V. cardiaca magna','LAD → LCx','Sinus coronarius'],['V. cardiaca media','PDA','Sinus coronarius'],['V. cardiaca parva','R. marginalis dexter','Sinus coronarius'],['Vv. cardiacae anteriores','Dinding anterior VK kanan','Atrium kanan langsung'],['Sinus coronarius','Sulcus coronarius posterior','Atrium kanan']]]}]],
['Lihat di model 3D',[
{l:['<b>Lihat di 3D</b> membuka sistem jantung & pembuluh. Ketuk aorta, lalu gunakan tombol <b>Percabangan</b> untuk turun ke setiap cabang dan <b>Cabang dari</b> untuk naik kembali.','Tombol <b>Sorot seluruh percabangan</b> menyalakan seluruh pohon cabang sekaligus, misalnya seluruh cabang truncus coeliacus.','Di bagian <b>Model 3D organ</b> di atas tersedia: Seluruh arteri, Seluruh vena, Vena kava, Aorta & cabang besar, Arteri koroner.']}]]],
kl:[['Kedokteran','Lokasi diseksi aorta (Stanford A: aorta ascendens → bedah darurat; B: distal a. subclavia kiri). AAA infrarenal; iskemia mesenterika; sindrom nutcracker & May–Thurner.'],['Keperawatan','Titik nadi perifer (karotis, brakialis, radialis, femoral, poplitea, tibialis posterior, dorsalis pedis) mengikuti jalur arteri ini. Ujung kateter vena sentral di VCS bawah.'],['Kebidanan','Uterus hamil menekan VCI dan aorta saat telentang → hipotensi; posisikan miring kiri. A. uterina (cabang a. iliaca interna) menjadi target ligasi/embolisasi pada perdarahan postpartum.']],
poin:['Arcus aortae: truncus brachiocephalicus, a. carotis communis kiri, a. subclavia kiri.','Aorta abdominalis: truncus coeliacus T12, AMS L1, renal L1–L2, gonad L2, AMI L3, bifurkasio L4.','Truncus coeliacus: gastrica sinistra, splenica, hepatica communis.','VCI: iliaka, lumbal, gonad kanan, renal, adrenal kanan, hepatik; gonad & adrenal kiri ke v. renalis kiri.','VCS: v. brachiocephalica kanan + kiri, v. azygos.','RCA → SA (60%), AV, PDA (70%); LCA → LAD + LCx.'],
d3:['cardio'],s3:'Aortic arch'});
KUIS.push(
['d-pembuluh','Cabang ketiga (paling kiri) arcus aortae adalah…',['A. subclavia sinistra','A. carotis communis sinistra','Truncus brachiocephalicus','A. vertebralis sinistra'],'Urutan kanan ke kiri: truncus brachiocephalicus, carotis communis kiri, subclavia kiri.'],
['d-pembuluh','Truncus coeliacus bercabang menjadi…',['A. gastrica sinistra, a. splenica, a. hepatica communis','AMS, AMI, a. renalis','A. gastroduodenalis, a. cystica, a. gastrica dextra','A. hepatica propria, a. colica media, a. splenica'],'Disebut tripus Halleri.'],
['d-pembuluh','A. mesenterica superior keluar dari aorta setinggi…',['L1','T12','L3','L4'],'Truncus coeliacus T12, AMI L3.'],
['d-pembuluh','V. testicularis sinistra bermuara ke…',['V. renalis sinistra','V. cava inferior langsung','V. iliaca communis sinistra','V. lumbalis'],'Karena itu varikokel lebih sering di kiri.'],
['d-pembuluh','V. cava superior dibentuk oleh…',['V. brachiocephalica dextra & sinistra','V. jugularis interna & v. subclavia','V. azygos & hemiazygos','V. subclavia kiri & kanan'],'V. azygos bermuara ke VCS, bukan pembentuknya.'],
['d-pembuluh','Arteri yang biasanya memberi a. nodi AV adalah…',['A. coronaria dextra','LAD','LCx','Left main'],'±80–90% dari RCA (dominansi kanan).'],
['d-pembuluh','Bifurkasio aorta abdominalis setinggi…',['L4','L1','T12','S1'],'Patokan: umbilikus / garis krista iliaka.'],
['d-pembuluh','Varises esofagus pada hipertensi portal terjadi karena anastomosis antara…',['V. gastrica sinistra dan vv. oesophageales','V. rectalis superior dan inferior','Vv. paraumbilicales dan vv. epigastricae','V. splenica dan v. renalis'],'Vv. oesophageales mengalir ke v. azygos (sistemik).']);
})();
