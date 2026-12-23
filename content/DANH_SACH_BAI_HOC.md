# Danh sách bài học

Khuôn này bám catalog mẫu KidsUP Pro `1.0.54` (`assets/data/games.json`): mỗi bài là một mục chơi, không phải một trang giáo trình dài.
File này là spec. Dữ liệu triển khai mới ghi ở `content/<category>/lessons.json`.
Mục tiêu và câu luyện tập phải viết mới. Không chép lời thơ, truyện, lời hát, kịch bản intro hay lời giải từ gói APK.

## Mẫu một bài

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | có | Mã ổn định, giữ nguyên từ catalog mẫu |
| `subject` | có | Category: `toancoban`, `nhanbiet`, ... |
| `title.vi` | có | Tên tiếng Việt |
| `title.en` | có | Tên tiếng Anh |
| `difficulty` | có | `A` dễ nhất, `D` khó nhất |
| `free` | có | `true` nếu học thử |
| `screen` | có | Tên màn hình mẫu, hoặc `hub` nếu là lối vào giáo trình |
| `mechanic` | có | Dạng chơi, chọn trong bảng bên dưới |
| `objective_vi` | có | Một câu mục tiêu, viết mới |
| `practice` | có | 2–4 mục luyện tập viết mới. Hub để mảng rỗng |

```json
{
  "id": "toancoban_list_chauhoa",
  "subject": "toancoban",
  "title": { "vi": "Chậu hoa", "en": "Flower pot" },
  "difficulty": "B",
  "free": true,
  "screen": "HoaGameFragment",
  "mechanic": "count",
  "objective_vi": "Đếm số bông trong mỗi chậu và chọn chậu đúng số.",
  "practice": [
    { "prompt_vi": "Chậu nào có 3 bông hoa?", "answer": "3" },
    { "prompt_vi": "Chậu nào có 5 bông hoa?", "answer": "5" }
  ]
}
```

### Dạng chơi (`mechanic`)

| Mã | Dùng khi |
|---|---|
| `count` | Đếm, cộng, trừ, so sánh số lượng |
| `match` | Nối cặp, chọn đáp án đúng |
| `drag` | Kéo thả vào vị trí |
| `memory` | Lật thẻ, ghi nhớ |
| `sequence` | Sắp thứ tự, quy luật |
| `listen` | Nghe rồi chọn |
| `speak` | Đọc / phát âm |
| `draw` | Vẽ, tô, nét |
| `puzzle` | Xếp hình, mê cung, logic |
| `rhythm` | Nhịp, nốt, nhạc cụ |
| `two-player` | Hai người chơi |
| `hub` | Màn danh sách mở giáo trình khác |

## Tổng quan

Tổng **654** bài, **34** bài học thử.

| Môn | Category | Số bài | Học thử |
|---|---|---:|---:|
| Tráo thẻ | `flashcards` | 1 | 0 |
| Nhận biết | `nhanbiet` | 39 | 0 |
| Ngôn ngữ | `ngonngu` | 32 | 1 |
| Toán cơ bản | `toancoban` | 105 | 6 |
| Toán nâng cao | `toannangcao` | 78 | 0 |
| Phonics | `phonics` | 30 | 0 |
| Từ vựng tiếng Anh | `vocab` | 33 | 0 |
| Tập trung | `taptrung` | 87 | 3 |
| Tư duy | `tuduy` | 61 | 4 |
| Âm nhạc | `amnhac` | 29 | 2 |
| Mỹ thuật | `mythuat` | 34 | 2 |
| Cùng chơi | `cungchoi` | 16 | 16 |
| Xã hội | `xahoi` | 49 | 0 |
| Tự nhiên | `tunhien` | 53 | 0 |
| Tập đọc | `tapdoc` | 1 | 0 |
| Tập viết | `tapviet` | 5 | 0 |
| Đánh vần | `danhvan` | 1 | 0 |

Độ khó theo môn (`monhoc.json` của app mẫu): flashcards A–B; nhận biết A–C; ngôn ngữ, âm nhạc, mỹ thuật, tập trung A–D; toán cơ bản B–D; từ vựng B–D; phonics và tư duy C–D; cùng chơi và xã hội C–D trong file môn, riêng catalog cùng chơi đang để A; toán nâng cao D. Tự nhiên không có trong `monhoc.json` của mẫu nhưng có 53 bài trong catalog.

## Giáo trình gắn với bài hub

Các bài `screen = hub` không phải một ván chơi. Chúng mở kho dữ liệu riêng. Triển khai kho đó ở thư mục ghi bên cạnh, theo mẫu chương/bài, không chép lời gốc.

| Hub | Kho cần viết | Quy mô mẫu |
|---|---|---|
| `flashcards_list_main` | `content/flashcards/topics.json` | 57 chủ đề, 1798 thẻ. Viết mới 8 thẻ/chủ đề |
| `ngonngu_list_tho` `dongdao` `caudo` `truyen` | `content/language/samples.json` | Thơ 52, đồng dao 50, câu đố 82, truyện 44. Viết mới 2 mẫu mỗi thể loại |
| `ngonngu_tientieuhoc_danhvan` | `content/danhvan/outline.json` | 4 chương, 498 bài kịch bản. Viết thang âm mới: nguyên âm, phụ âm đầu, âm cuối |
| `phonics_list_main` | `content/phonics/outline.json` | 4 level, 151 bài. Viết dàn bài A–Z, nguyên âm ngắn/dài, phụ âm ghép |
| `tapdoc_list_main` | `content/tapdoc/samples.json` | 1 lối vào. Viết 4 đoạn đọc mới, 2–4 câu |
| `tapviet*_list_main` | `content/tapviet/outline.json` | 5 lối vào: thường, hoa, hoa nâng cao, số, số nâng cao |
| `amnhac_list_giaidieu` | `content/amnhac/theory.json` | 16 bài lý thuyết nốt/nhịp + danh sách bài hát viết mới, không chép lời |

## Danh sách theo môn

## Tráo thẻ

Category `flashcards`. 1 bài, 0 học thử. File triển khai: `content/flashcards/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `flashcards_list_main` | Tráo thẻ | Flashcards | A |  | `hub` |

## Nhận biết

Category `nhanbiet`. 39 bài, 0 học thử. File triển khai: `content/nhanbiet/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `nhanbiet_list_bongbay` | đập bóng bay | tap balloon | A |  | `BalloonGameFragment` |
| 2 | `nhanbiet_list_bongnuoc` | bóng nước | bubble | A |  | `BubbleGameFragment` |
| 3 | `nhanbiet_list_ghephinhten` | ghép tên hình | picture name combination | B |  | `Puzzle2GameFragment` |
| 4 | `nhanbiet_list_kinhlup` | kính lúp | magnifying glass | A |  | `MagnifyGameFragment` |
| 5 | `nhanbiet_list_hinhvabong` | hình và bóng | picture and shadow | C |  | `ShadowGameFragment` |
| 6 | `nhanbiet_list_ghephinhngang` | ghép hình ngang | horizontal puzzle | B |  | `Scroll3GameFragment` |
| 7 | `nhanbiet_list_xepthanhngang` | xếp thanh ngang | horizontal bar puzzle | C |  | `BarHorizontalGameFragment` |
| 8 | `nhanbiet_list_xepthanhdoc` | xếp thanh dọc | vertical bar puzzle | C |  | `BarVerticalGameFragment` |
| 9 | `nhanbiet_list_remdoc` | rèm dọc | vertical curtain | A |  | `Curtain1GameFragment` |
| 10 | `nhanbiet_list_remngang` | rèm ngang | horizontal curtain | A |  | `Curtain2GameFragment` |
| 11 | `nhanbiet_list_phanbiet` | phân biệt | recognition | A |  | `PhanBietGameFragment` |
| 12 | `nhanbiet_list_canhcua` | cánh cửa | door | B |  | `DoorGameFragment` |
| 13 | `nhanbiet_list_xoayhinh` | xoay hình | Shape rotation | C |  | `RotationGameFragment` |
| 14 | `nhanbiet_list_phoido` | phơi đồ | hang clothes | C |  | `DryGameFragment` |
| 15 | `nhanbiet_list_ruottraicay` | ruột trái cây | fruit pulp | B |  | `InsideGameFragment` |
| 16 | `nhanbiet_list_tudo` | tủ đồ | wardrobe | B |  | `StorageGameFragment` |
| 17 | `nhanbiet_list_upcoc` | úp cốc | shellgame | B |  | `ShellGameFragment` |
| 18 | `nhanbiet_list_ongnhom` | ống nhòm | binoculars | C |  | `BinocularsGameFragment` |
| 19 | `nhanbiet_list_veduongvien` | vẽ đường viền | draw outline | C |  | `TracingGameFragment` |
| 20 | `nhanbiet_list_xephinh4mieng` | xếp hình 4 miếng | 4 pieces puzzle | C |  | `Puzzle4GameFragment` |
| 21 | `nhanbiet_list_latthehinh` | lật thẻ hình | flip card | A |  | `CardGameFragment` |
| 22 | `taptrung_list_bongbay` | đập bóng bay | tap balloon | A |  | `BalloonGameFragment` |
| 23 | `taptrung_list_bongnuoc` | bóng nước | bubble | A |  | `BubbleGameFragment` |
| 24 | `taptrung_list_ghephinhten` | ghép tên hình | picture name combination | B |  | `Puzzle2GameFragment` |
| 25 | `taptrung_list_hinhvabong` | hình và bóng | picture and shadow | C |  | `Shadow2GameFragment` |
| 26 | `taptrung_list_ghephinhngang` | ghép hình ngang | horizontal puzzle | B |  | `Scroll3GameFragment` |
| 27 | `taptrung_list_xepthanhngang` | xếp thanh ngang | horizontal bar puzzle | C |  | `BarHorizontalGameFragment` |
| 28 | `taptrung_list_xepthanhdoc` | xếp thanh dọc | vertical bar puzzle | C |  | `BarVerticalGameFragment` |
| 29 | `taptrung_list_remdoc` | rèm dọc | vertical curtain | A |  | `Curtain1GameFragment` |
| 30 | `taptrung_list_remngang` | rèm ngang | horizontal curtain | A |  | `Curtain2GameFragment` |
| 31 | `taptrung_list_phanbiet` | phân biệt | recognition | A |  | `PhanBietGameFragment` |
| 32 | `taptrung_list_canhcua` | cánh cửa | door | B |  | `DoorGameFragment` |
| 33 | `taptrung_list_phoido` | phơi đồ | hang clothes | C |  | `DryGameFragment` |
| 34 | `taptrung_list_ruottraicay` | ruột trái cây | fruit pulp | B |  | `InsideGameFragment` |
| 35 | `taptrung_list_tudo` | tủ đồ | wardrobe | B |  | `StorageGameFragment` |
| 36 | `taptrung_list_veduongvien` | vẽ đường viền | draw outline | C |  | `TracingGameFragment` |
| 37 | `taptrung_list_xoay4hinh` | xoay 4 hình | rotate 4 pieces | B |  | `Xoay4HinhGameFragment` |
| 38 | `nhanbiet_list_timbong` | Tìm bóng | Find animal shadows | A |  | `TimBongGameFragment` |
| 39 | `nhanbiet_list_ghinhothe` | Ghi nhớ thẻ | Card Memory | A |  | `GhiNhoTheGameFragment` |

## Ngôn ngữ

Category `ngonngu`. 32 bài, 1 học thử. File triển khai: `content/ngonngu/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `ngonngu_list_caudo` | Câu đố | Question | B |  | `hub` |
| 2 | `ngonngu_list_chonchu` | Chọn chữ | Choose word | D |  | `ChonChuGameFragment` |
| 3 | `ngonngu_list_daiduong` | Đại dương | Ocean | A | có | `AiDangODauGameFragment` |
| 4 | `ngonngu_list_dongdao` | Đồng dao | Folk songs | A |  | `hub` |
| 5 | `ngonngu_list_dovattheocap` | Nối cặp hình liên quan | Rhyming objects | C |  | `DoVatTheoCapGameFragment` |
| 6 | `ngonngu_list_hinhcungdauthanh` | Hình cùng dấu thanh | Shapes with diacritics | D |  | `NoiHinhCungDauGameFragment` |
| 7 | `ngonngu_list_noitughep` | Nối từ ghép | Word matching | D |  | `NoiTuGhepGameFragment` |
| 8 | `ngonngu_list_rungram` | Rừng rậm | Jungle | A |  | `AiDangODauTrongRungGameFragment` |
| 9 | `ngonngu_list_sapxepcau` | Sắp xếp câu | Sentence arranging | D |  | `SapXepCauGameFragment` |
| 10 | `ngonngu_list_tho` | Thơ | Poetry | A |  | `hub` |
| 11 | `ngonngu_list_timchu` | Tìm chữ | Find word | C |  | `TimChuGameFragment` |
| 12 | `ngonngu_list_timdau` | Tìm dấu | Find diacritics | D |  | `TimDauGameFragment` |
| 13 | `ngonngu_list_truyen` | Truyện | Story | A |  | `hub` |
| 14 | `ngonngu_list_tutrainghia` | Từ trái nghĩa | Antonyms | D |  | `TuTraiNghiaGameFragment` |
| 15 | `ngonngu_list_balloon` | Bóng bay | Balloon | C |  | `BalloonGameFragment` |
| 16 | `ngonngu_list_basketball` | Bóng rổ | Basketball | C |  | `BasketBallGameFragment` |
| 17 | `ngonngu_list_bee` | Ong mật | Bee | C |  | `BeeGameFragment` |
| 18 | `ngonngu_list_crab` | Cua | Crab | C |  | `CrabGameFragment` |
| 19 | `ngonngu_list_canyouhear` | Bé có nghe | Can you hear | D |  | `CanYouHearGameFragment` |
| 20 | `ngonngu_list_letterandsound` | Chữ và âm | Letter and sound | C |  | `LetterAndSoundGameFragment` |
| 21 | `ngonngu_list_listenandcheck` | Lắng nghe và chọn | Listen and check | D |  | `ListenAndCheckGameFragment` |
| 22 | `ngonngu_list_listenfor1` | Lắng nghe và chọn âm | Listen and check | C |  | `ListenFor1GameFragment` |
| 23 | `ngonngu_list_listenfor2` | Lắng nghe và chọn từ | Listen and check | D |  | `ListenFor2GameFragment` |
| 24 | `ngonngu_list_memory` | Ghi nhớ thẻ | Memory cards | C |  | `MemoryGameFragment` |
| 25 | `ngonngu_list_missingletter` | Chữ bị thiếu | Missing letter | D |  | `MissingLetterGameFragment` |
| 26 | `ngonngu_list_readandcheck` | Chọn đúng tên | Read and check | C |  | `ReadAndCheckGameFragment` |
| 27 | `ngonngu_list_stickers` | Dán nhãn sticker | Stickers | D |  | `StickersGameFragment` |
| 28 | `ngonngu_list_unscramble` | Giải mã từ | Unscramble | D |  | `UnscrambleGameFragment` |
| 29 | `ngonngu_list_whatletteristhis` | Nối chữ hoa chữ thường | Connect Uppercase Lowercase | C |  | `WhatLetterIsThisGameFragment` |
| 30 | `ngonngu_list_whatsoundisthis` | Chọn chữ hoa chữ thường | Uppercase Lowercase | C |  | `WhatSoundIsThisGameFragment` |
| 31 | `ngonngu_list_wordpuzzle` | Sắp xếp chữ | Word puzzle | C |  | `WordPuzzleGameFragment` |
| 32 | `ngonngu_list_dauthanh` | Dấu thanh | tone marks | C |  | `DauThanhGameFragment` |

## Toán cơ bản

Category `toancoban`. 105 bài, 6 học thử. File triển khai: `content/toancoban/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `toancoban_list_5canhhoa` | 5 cánh hoa | 5 petals | B |  | `NamCanhHoaGameFragment` |
| 2 | `toancoban_list_5toatau` | 5 tòa tàu | 5 building blocks | B |  | `NamToaTauGameFragment` |
| 3 | `toancoban_list_7saccauvong` | 7 sắc cầu vồng | 7 colors of the rainbow | B |  | `BaySacCauVongGameFragment` |
| 4 | `toancoban_list_8xuctu` | 8 xúc tu | 8 octopuses | B |  | `TamXucTuGameFragment` |
| 5 | `toancoban_list_9bacthang` | 9 bậc thang | 9 steps | B |  | `ChinBacThangGameFragment` |
| 6 | `toancoban_list_congbacthang` | cộng bậc thang | plus steps | C |  | `CongBacThangGameFragment` |
| 7 | `toancoban_list_capbophan` | Cặp bộ phận | Body parts matching | B |  | `HeadGameFragment` |
| 8 | `toancoban_list_caycaothap` | Cây cao thấp | Tall and short trees | B |  | `CayCaoThapGameFragment` |
| 9 | `toancoban_list_chauhoa` | Chậu hoa | Flower pot | B | có | `HoaGameFragment` |
| 10 | `toancoban_list_chinhgio` | Chỉnh giờ | Set time clock | D |  | `ChinhGioGameFragment` |
| 11 | `toancoban_list_chonpheptoan` | Chọn phép toán | Choose operation | C |  | `ChonPhepToanGameFragment` |
| 12 | `toancoban_list_congchamtron` | Cộng chấm tròn | Addition dots | C |  | `CongChamTronGameFragment` |
| 13 | `toancoban_list_congmatong` | Cộng mật ong | Addition honey bee | C |  | `CongMatOngGameFragment` |
| 14 | `toancoban_list_congngontay` | Cộng ngón tay | Addition fingers | C |  | `CongNgonTayGameFragment` |
| 15 | `toancoban_list_congtruphamvi5` | Cộng trừ phạm vi 5 | Add and subtract within 5 | C | có | `CongTruPhamVi5GameFragment` |
| 16 | `toancoban_list_chuoisosanh` | Chuỗi so sánh | Comparison chain | C |  | `ChuoiSoSanhGameFragment` |
| 17 | `toancoban_list_congtru3so` | Cộng trừ 3 số | Add and subtract 3 numbers | D |  | `CongTruBaSoGameFragment` |
| 18 | `toancoban_list_congtruphamvi20` | Cộng trừ phạm vi 20 | Add and subtract within 20 | C |  | `CongTruPhamVi20GameFragment` |
| 19 | `toancoban_list_congtruphamvi100` | Cộng trừ phạm vi 100 | Add and subtract within 100 | C |  | `CongTruPhamVi100GameFragment` |
| 20 | `toancoban_list_congtrutronchuc` | Cộng trừ tròn chục | Addition and subtraction round tens | C |  | `CongTruTronChucGameFragment` |
| 21 | `toancoban_list_datcotdoc` | Đặt cột dọc | Vertical column placement | C |  | `DatCotDocGameFragment` |
| 22 | `toancoban_list_datcotdoc2` | Đặt cột dọc 2 | Vertical column placement 2 | D |  | `DatCotDoc2GameFragment` |
| 23 | `toancoban_list_daysotangdan` | Dãy số tăng dần | Ascending number sequence | B | có | `DaySoTangDanGameFragment` |
| 24 | `toancoban_list_demcanhdagiac` | Đếm cạnh đa giác | Count polygon sides | C |  | `DemCanhDaGiacGameFragment` |
| 25 | `toancoban_list_demcanhhinh` | Đếm cạnh hình | Count shape sides | B |  | `DemCanhHinhGameFragment` |
| 26 | `toancoban_list_demchan` | Đếm chân | Count legs | C |  | `DemChanGameFragment` |
| 27 | `toancoban_list_demchim` | Đếm chim | Counting birds | B |  | `DemChimGameFragment` |
| 28 | `toancoban_list_demcuaso` | Đếm cửa sổ | Count windows | B |  | `CuaSoGameFragment` |
| 29 | `toancoban_list_demhop` | Đếm hộp | Count boxes | B |  | `DemHopGameFragment` |
| 30 | `toancoban_list_demngontay` | Đếm ngón tay | Count fingers | B |  | `DemNgonTayGameFragment` |
| 31 | `toancoban_list_demphanloai` | Đếm phân loại | Categorized counting | B |  | `DemPhanLoaiGameFragment` |
| 32 | `toancoban_list_demsao` | Đếm sao | Counting stars | B |  | `DemCanhSaoGameFragment` |
| 33 | `toancoban_list_demtienxu` | Đếm tiền xu | Count coins | C |  | `DemTienGameFragment` |
| 34 | `toancoban_list_tratienxu` | Trả tiền xu | Pay in coins | C |  | `TraTienGameFragment` |
| 35 | `toancoban_list_demtraicay` | Đếm trái cây | Count fruits | B |  | `DemQuaGameFragment` |
| 36 | `toancoban_list_demtrung` | Đếm trứng | Count eggs | B |  | `EggsGameFragment` |
| 37 | `toancoban_list_diendau` | Điền dấu so sánh | Fill in comparison sign | D |  | `DienDauGameFragment` |
| 38 | `toancoban_list_dienso` | Điền số | Fill in numbers | D |  | `DienSoGameFragment` |
| 39 | `toancoban_list_dobutchi` | Đo bút chì | Pencil Measurement | C |  | `DoButChiGameFragment` |
| 40 | `toancoban_list_doidua` | Đôi đũa | Pairs of Chopsticks | B |  | `DuaGameFragment` |
| 41 | `toancoban_list_doigiay` | Đôi giày | Pairs of shoes | B |  | `ShoesGameFragment` |
| 42 | `toancoban_list_doitat` | Đôi tất | Pairs of socks | B |  | `XepTatGameFragment` |
| 43 | `toancoban_list_dongvatcaothap` | Động vật cao thấp | Tall and short animals | B |  | `ConVatCaoThapGameFragment` |
| 44 | `toancoban_list_dovat4chan` | Đồ vật 4 chân | 4-legged animals | B |  | `ChanDoVatGameFragment` |
| 45 | `toancoban_list_giohoatdong` | Giờ hoạt động | Activity time | D |  | `GioHoatDongGameFragment` |
| 46 | `toancoban_list_goidienthoai` | Gọi điện thoại | Phone call | C |  | `GoiDienThoaiGameFragment` |
| 47 | `toancoban_list_keosovaodongho` | Kéo số vào đồng hồ | Drag hands to clock | B | có | `KeoSoDongHoGameFragment` |
| 48 | `toancoban_list_kiemtrapheptoan` | Kiểm tra phép toán | Operation checking | D |  | `KiemTraSoSanhGameFragment` |
| 49 | `toancoban_list_loaivat4chan` | Loài vật 4 chân | 4-legged creatures | B |  | `ChanDongVatGameFragment` |
| 50 | `toancoban_list_ngonnen` | Ngọn nến | Candle | B |  | `NenGameFragment` |
| 51 | `toancoban_list_nhomso` | Nhóm số | Number grouping | C |  | `NhomSoGameFragment` |
| 52 | `toancoban_list_noichanle` | Nối chẵn lẻ | Connect even and odd | C |  | `NoiChanLeGameFragment` |
| 53 | `toancoban_list_noicungsoqua` | Nối cùng số quả | Connect same number of fruits | B |  | `NoiCungSoQuaGameFragment` |
| 54 | `toancoban_list_noipheptinh` | Nối phép tính | Connect operations | C |  | `NoiPhepTinhGameFragment` |
| 55 | `toancoban_list_ongroito` | Ong rời tổ | Bees leave the nest | D |  | `OngRoiToGameFragment` |
| 56 | `toancoban_list_ongtimmat` | Ong tìm mật | Bee find honey | B |  | `OngTimMatGameFragment` |
| 57 | `toancoban_list_pheptinhbongbay` | Phép tính bóng bay | Balloon math | D |  | `PhepTinhBongBay20GameFragment` |
| 58 | `toancoban_list_pheptinhchanle` | Phép tính chẵn lẻ | Even and odd math | C |  | `PhepTinhChanLeGameFragment` |
| 59 | `toancoban_list_pheptinhchanlechu` | Phép tính chẵn lẻ chữ | Even and odd math with letters | D |  | `PhepTinhChanLeChuGameFragment` |
| 60 | `toancoban_list_pheptinhtaorung` | Phép tính táo rụng | Apple Fall Calculation | D |  | `PhepTinhTaoRung20GameFragment` |
| 61 | `toancoban_list_pheptinhtraicay` | Phép tính trái cây | Fruit math | C |  | `PhepTinhTraiCayGameFragment` |
| 62 | `toancoban_list_pheptoanongroito` | Phép toán ong rời tổ | Bees leave the nest | D |  | `PhepTinhOngRoiTo10GameFragment` |
| 63 | `toancoban_list_quachanle` | Quả chẵn lẻ | Even and odd fruits | C |  | `QuaChanLeGameFragment` |
| 64 | `toancoban_list_solientruoc` | Số liền trước | Previous number | C |  | `SoLienTruocGameFragment` |
| 65 | `toancoban_list_solonnhat` | Số lớn nhất | Largest number | C |  | `SoLonNhatGameFragment` |
| 66 | `toancoban_list_sonha` | Số nhà | House number | B |  | `SoNhaChanLeGameFragment` |
| 67 | `toancoban_list_sosanhbutchi` | So sánh bút chì | Pencil comparison | B |  | `ButGameFragment` |
| 68 | `toancoban_list_sosanhcaothap` | So sánh cao thấp | Tall and short comparison | B |  | `DiaDanhCaoThapGameFragment` |
| 69 | `toancoban_list_sosanhdaingan` | So sánh dài ngắn | Long and short comparison | C |  | `HinhDaiNhatGameFragment` |
| 70 | `toancoban_list_sosanhdomino` | So sánh domino | Domino comparison | C |  | `SoSanhDominoGameFragment` |
| 71 | `toancoban_list_sosanhganxa` | So sánh gần xa | Near and far comparison | B |  | `ChoGanXaGameFragment` |
| 72 | `toancoban_list_sosanhkeo` | So sánh kẹo | Candy comparison | C |  | `SoSanhKeoGameFragment` |
| 73 | `toancoban_list_sosanhluongdovat` | So sánh lượng đồ vật | Object quantity comparison | C |  | `SoSanhDoGameFragment` |
| 74 | `toancoban_list_sosanhtraicay` | So sánh trái cây | Fruit comparison | C |  | `SoSanhQuaGameFragment` |
| 75 | `toancoban_list_sosanhtuoi` | So sánh tuổi | Age comparison | D | có | `SoSanhTuoiGameFragment` |
| 76 | `toancoban_list_sotrongguong` | Số trong gương | Number in mirror | C |  | `SoTrongGuongGameFragment` |
| 77 | `toancoban_list_sovietsai` | Số viết sai | Incorrect number writing | B |  | `SoVietSaiGameFragment` |
| 78 | `toancoban_list_taochunhat` | Tạo chữ nhật | Create rectangle | C |  | `TaoChuNhatGameFragment` |
| 79 | `toancoban_list_taopheptinhpv10` | Tạo phép tính phạm vi 10 | Create math operation within 10 | C |  | `TaoPhepTinhPhamVi10GameFragment` |
| 80 | `toancoban_list_taosomaxmin` | Tạo số max min | Create max min number | C |  | `TaoSoMaxMinGameFragment` |
| 81 | `toancoban_list_thuocke` | Thước kẻ | Ruler | B |  | `ThuocKeGameFragment` |
| 82 | `toancoban_list_timso` | Tìm số | Find number | C |  | `TimSoGameFragment` |
| 83 | `toancoban_list_timsomaxmin` | Tìm số max min | Find max min number | B | có | `TimSoMaxMinPhamVi10GameFragment` |
| 84 | `toancoban_list_timsomaxminpv100` | Tìm số max min phạm vi 100 | Find max min number within 100 | C |  | `TimSoMaxMinPhamVi100GameFragment` |
| 85 | `toancoban_list_timsothieu` | Tìm số thiếu | Find missing number | B |  | `SoThieuGameFragment` |
| 86 | `toancoban_list_toanchuthap` | Toán chữ thập | Crossword math | C |  | `ChuThap5x5GameFragment` |
| 87 | `toancoban_list_toanchuthap2` | Toán chữ thập 2 | Crossword math 2 | D |  | `ChuThap7x5GameFragment` |
| 88 | `toancoban_list_tomautheoso` | Tô màu theo số | Coloring by number | B |  | `ToMauTheoSoGameFragment` |
| 89 | `toancoban_list_vedoanthang` | Vẽ đoạn thẳng | Draw line segment | C |  | `VeDoanThangGameFragment` |
| 90 | `toancoban_list_xemgiochan` | Xem giờ chẵn | Read time | C |  | `XemGioChanGameFragment` |
| 91 | `toancoban_list_xemgiophut` | Xem giờ phút | Read hour and minute | D |  | `ChinhGioTheoMauGameFragment` |
| 92 | `toancoban_list_xemphut` | Xem phút | Read minutes | D |  | `XemPhutGameFragment` |
| 93 | `toancoban_list_xephang` | Xếp hàng | Line up | B |  | `XepHangGameFragment` |
| 94 | `toancoban_list_xepquediem` | Xếp que diêm | Matchsticks | B |  | `XepDiemGameFragment` |
| 95 | `toancoban_list_dodo` | Đo độ | Angle Measure | D |  | `DoDoGameFragment` |
| 96 | `toancoban_list_chaythi` | Chạy thi | Distance Race | B |  | `ChayThiGameFragment` |
| 97 | `toancoban_list_dochieucao` | Đo chiều cao con vật | Animal Height Measure | C |  | `DoChieuCaoGameFragment` |
| 98 | `toancoban_list_xepthunghang` | Xếp thùng hàng | Cargo Box Stacking | C |  | `XepThuHangGameFragment` |
| 99 | `toancoban_list_demchannguoi` | Đếm số chân đoán người sau rèm | counting legs | C |  | `DemChanNguoiGameFragment` |
| 100 | `toancoban_list_demdinhcanh` | Đếm đỉnh và đếm cạnh hình | Count Vertices & Edges | C |  | `DemDinhCanhGameFragment` |
| 101 | `toancoban_list_demdinhcanh2` | Đếm đỉnh và đếm cạnh hình | Count Vertices & Edges | C |  | `hub` |
| 102 | `toancoban_list_demhat` | Đếm hạt | Counting | C |  | `DemHatGameFragment` |
| 103 | `toancoban_list_bangdemhat` | cộng trừ hạt đếm | Add & Subtract Counters | C |  | `BangDemHatGameFragment` |
| 104 | `toancoban_list_demtraiphai` | Đếm số trái phải | Left Right Count | C |  | `DemTraiPhaiGameFragment` |
| 105 | `toancoban_list_xepso` | xếp số tăng giảm | number ordering | C |  | `XepSoGameFragment` |

## Toán nâng cao

Category `toannangcao`. 78 bài, 0 học thử. File triển khai: `content/toannangcao/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `toannangcao_list_12thang` | 12 tháng | 12 months | D |  | `MuoiHaiThangGameFragment` |
| 2 | `toannangcao_list_banhrangxoay` | Bánh răng xoay | Rotating gears | D |  | `BanhRangXoayGameFragment` |
| 3 | `toannangcao_list_banhxebian` | Bánh xe bí ẩn | Number wheel puzzle | D |  | `BanhXeBiAnGameFragment` |
| 4 | `toannangcao_list_banhxemau` | Bánh xe màu | Colored wheels | D |  | `BanhXeMauGameFragment` |
| 5 | `toannangcao_list_bothop` | Loại bỏ khối hộp | Box removal puzzle | D |  | `BotHopGameFragment` |
| 6 | `toannangcao_list_botxu` | Bớt xu | Coin removal puzzle | D |  | `BotXuGameFragment` |
| 7 | `toannangcao_list_cantui` | Cân túi | Bag scale | D |  | `CanTuiGameFragment` |
| 8 | `toannangcao_list_chiakeo` | Chia kẹo | Candy sharing | D |  | `ChiaKeoGameFragment` |
| 9 | `toannangcao_list_chiapizza` | Chia pizza | Pizza sharing | D |  | `ChiaPizzaGameFragment` |
| 10 | `toannangcao_list_chokeo` | Cho kẹo | Candy giving | D |  | `ChoKeoGameFragment` |
| 11 | `toannangcao_list_conghinh` | Cộng hình | Shape addition | D |  | `CongHinhGameFragment` |
| 12 | `toannangcao_list_congtraicay` | Cộng trái cây | Fruit addition | D |  | `CongTraiCayGameFragment` |
| 13 | `toannangcao_list_dayso` | Dãy số | Number sequence | D |  | `DaySoGameFragment` |
| 14 | `toannangcao_list_dembantay` | Đếm bàn tay | Count fingers | D |  | `DemBanTayGameFragment` |
| 15 | `toannangcao_list_demdoanday` | Đếm đoạn dây | Count the wire | D |  | `DemDoanDayGameFragment` |
| 16 | `toannangcao_list_demdongvatnuoi` | Đếm động vật nuôi | Count pets | D |  | `DemDongVatNuoiGameFragment` |
| 17 | `toannangcao_list_demgach` | Đếm gạch | Count bricks | D |  | `DemGachGameFragment` |
| 18 | `toannangcao_list_demgachkhuyet` | Đếm gạch khuyết | Count missing bricks | D |  | `DemGachKhuyetGameFragment` |
| 19 | `toannangcao_list_demhinh` | Đếm hình | Count shapes | D |  | `DemHinhGameFragment` |
| 20 | `toannangcao_list_demhinhquyluat` | Đếm hình quy luật | Count shapes with pattern | D |  | `DemHinhQuyLuatGameFragment` |
| 21 | `toannangcao_list_demtaytraiphai` | Đếm tay trái phải | Count left and right hands | D |  | `DemTayPhaiGameFragment` |
| 22 | `toannangcao_list_demtiengga` | Đếm tiếng gà | Count chicken crows | D |  | `DemTiengGameFragment` |
| 23 | `toannangcao_list_themquediem` | Thêm que diêm | Add Matchsticks | D |  | `BieuThucDiemThemDiemGameFragment` |
| 24 | `toannangcao_list_botquediem` | Bớt que diêm | Remove Matchsticks | D |  | `BieuThucDiemBotDiemGameFragment` |
| 25 | `toannangcao_list_dichuyenquediem` | Dịch chuyển que diêm | Move Matchsticks | D |  | `BieuThucDiemDiChuyenGameFragment` |
| 26 | `toannangcao_list_dienhop` | Điền hộp | Fill in boxes | D |  | `DienHopGameFragment` |
| 27 | `toannangcao_list_demvongtronchuabong` | Đếm vòng tròn chứa bóng | Count the circles containing the ball | D |  | `BongTrongHinhTronGameFragment` |
| 28 | `toannangcao_list_doitien` | Đổi tiền | Money exchange | D |  | `DoiTienGameFragment` |
| 29 | `toannangcao_list_doixu` | Đổi xu | Coin exchange | D |  | `DoiXuGameFragment` |
| 30 | `toannangcao_list_dotonhen` | Đo tơ nhện | Spider silk measurement | D |  | `DoToNhenGameFragment` |
| 31 | `toannangcao_list_duongongbay` | Đường ong bay | Flying bee trail | D |  | `DuongOngBayGameFragment` |
| 32 | `toannangcao_list_hinhnangnhe` | Hình nặng nhẹ | Heavy and light shapes | D |  | `HopNangNheGameFragment` |
| 33 | `toannangcao_list_lanhdiaong` | Lãnh địa ong | Bee territory | D |  | `LanhDiaOngGameFragment` |
| 34 | `toannangcao_list_laphoptrong` | Lấp hộp trống | Fill in the blank box | D |  | `LapHopTrongGameFragment` |
| 35 | `toannangcao_list_loaibohinh` | Loại bỏ hình | Shape elimination | D |  | `LoaiBoHinhGameFragment` |
| 36 | `toannangcao_list_mahoacaesar` | Mã hóa caesar | Caesar cipher | D |  | `MaHoaCaesarGameFragment` |
| 37 | `toannangcao_list_ngaymai` | Ngày mai | Tomorrow | D |  | `NgayMaiGameFragment` |
| 38 | `toannangcao_list_ngaythu` | Ngày thứ | Day of week | D |  | `NgayThuGameFragment` |
| 39 | `toannangcao_list_tuansau` | Tuần sau | Next week | D |  | `TuanSauGameFragment` |
| 40 | `toannangcao_list_nhadiem` | Nhà diêm | Matchsticks House | D |  | `NhaDiemGameFragment` |
| 41 | `toannangcao_list_o5so` | Ô 5 số | 5 number cells | D |  | `O5SoGameFragment` |
| 42 | `toannangcao_list_quangduongchu` | Quãng đường chữ | Letter path | D |  | `QuangDuongChuGameFragment` |
| 43 | `toannangcao_list_quyluatchu` | Quy luật chữ | Letter pattern | D |  | `QuyLuatChuGameFragment` |
| 44 | `toannangcao_list_songaytuan` | Số ngày tuần | Days of the week | D |  | `SoNgayTuanGameFragment` |
| 45 | `toannangcao_list_tamopsango` | Tấm ốp sàn gỗ | Wood floor panels | D |  | `GoOpSanGameFragment` |
| 46 | `toannangcao_list_taopheptinhpv20` | Tạo phép tính phạm vi 20 | Create math operation within 20 | D |  | `TaoPhepTinhPhamVi20GameFragment` |
| 47 | `toannangcao_list_taopheptinhpv50` | Tạo phép tính phạm vi 50 | Create math operation within 50 | D |  | `TaoPhepTinhPhamVi50GameFragment` |
| 48 | `toannangcao_list_taopheptinhpv100` | Tạo phép tính phạm vi 100 | Create math operation within 100 | D |  | `TaoPhepTinhPhamVi100GameFragment` |
| 49 | `toannangcao_list_thapvuongtron` | Tháp vuông tròn | Square circle tower | D |  | `ThapVuongTronGameFragment` |
| 50 | `toannangcao_list_tinhgionhay` | Tính giờ nhảy | Calculate jumping hours | D |  | `TinhGioNhayGameFragment` |
| 51 | `toannangcao_list_toanchuthappv10` | Toán chữ thập phạm vi 10 | Crossword math within 10 | D |  | `ChuThapGameFragment` |
| 52 | `toannangcao_list_toanchuthappv20` | Toán chữ thập phạm vi 20 | Crossword math within 20 | D |  | `ChuThap19GameFragment` |
| 53 | `toannangcao_list_toanchuthappv50` | Toán chữ thập phạm vi 50 | Crossword math within 50 | D |  | `ChuThap49GameFragment` |
| 54 | `toannangcao_list_toanchuthappv100` | Toán chữ thập phạm vi 100 | Crossword math within 100 | D |  | `ChuThap99GameFragment` |
| 55 | `toannangcao_list_tongcanhtamgiac` | Tổng cạnh tam giác | Sum of triangle sides | D |  | `TongCanhTamGiacGameFragment` |
| 56 | `toannangcao_list_tuantruoc` | Tuần trước | Last week | D |  | `TuanTruocGameFragment` |
| 57 | `toannangcao_list_xeppheptoan` | Xếp phép toán | Arrange operations | D |  | `PuzzleCalculationGameFragment` |
| 58 | `toannangcao_list_xucxac` | Xúc xắc | Dice | D |  | `XucXacGameFragment` |
| 59 | `toannangcao_list_sapxeptile` | Sắp xếp tỉ lệ | Fraction Order | D |  | `SapXepTyLeGameFragment` |
| 60 | `toannangcao_list_mecungtho` | Mê cung thỏ | Bunny Maze | D |  | `MeCungThoGameFragment` |
| 61 | `toannangcao_list_doitraicay` | Đổi trái cây | Fruit Exchange | D |  | `DoiTraiCayGameFragment` |
| 62 | `toannangcao_list_kientimduong` | Kiến tìm đường | Ant Path | D |  | `KienTimDuongGameFragment` |
| 63 | `toannangcao_list_taotonglonnhat` | Tạo tổng lớn nhất | biggest sum | D |  | `TaoTongLonNhatGameFragment` |
| 64 | `toannangcao_list_chauchau` | Châu chấu | Grasshopper jumping | D |  | `ChauChauGameFragment` |
| 65 | `toannangcao_list_vongduquay` | Vòng đu quay | Ferris Wheel Rotation | D |  | `VongDuQuayGameFragment` |
| 66 | `toannangcao_list_borua` | Bọ rùa | Ladybug Sum | D |  | `BoRuaGameFragment` |
| 67 | `toannangcao_list_2doantau` | 2 đoàn tàu | Symmetry Train | D |  | `HaiDoanTauGameFragment` |
| 68 | `toannangcao_list_themhoa` | Thêm hoa | Make Two Pots Same | D |  | `ThemHoaGameFragment` |
| 69 | `toannangcao_list_timtutoado` | Tìm từ tọa độ | Word Coordinates | D |  | `TimTuToaDoGameFragment` |
| 70 | `toannangcao_list_sotuongtrung` | Số tượng trưng | Shape Number | D |  | `SoTuongTrungGameFragment` |
| 71 | `toannangcao_list_tonglonnhat` | Tổng lớn nhất | Maximum Sum | D |  | `TongLonNhatGameFragment` |
| 72 | `toannangcao_list_buocnhay` | Bước nhảy | Frog Jump Catch Grasshopper | D |  | `BuocNhayGameFragment` |
| 73 | `toannangcao_list_tao2tong` | Tạo 2 tổng | Equal Sums | D |  | `Tao2TongGameFragment` |
| 74 | `toannangcao_list_phanso` | Phân số | Fraction Match | D |  | `PhanSoGameFragment` |
| 75 | `toannangcao_list_dayxich` | Dây xích | Measure the Chain | D |  | `DayXichGameFragment` |
| 76 | `toannangcao_list_bancung` | Bắn cung | Archery Score | D |  | `BanCungGameFragment` |
| 77 | `toannangcao_list_hoandoithe` | Hoán đổi thẻ | Swap Cards steps | D |  | `HoanDoiTheGameFragment` |
| 78 | `toannangcao_list_tongnhonhat` | Tổng nhỏ nhất | Minimum Sum | D |  | `TongNhoNhatGameFragment` |

## Phonics

Category `phonics`. 30 bài, 0 học thử. File triển khai: `content/phonics/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `phonics_list_balloon` | Bóng bay | Balloon | B |  | `BalloonGameFragment` |
| 2 | `phonics_list_basketball` | Bóng rổ | Basketball | B |  | `BasketBallGameFragment` |
| 3 | `phonics_list_bee` | Ong mật | Bee | B |  | `BeeGameFragment` |
| 4 | `phonics_list_beginningsound` | Âm đầu | Beginning sound | B |  | `BeginningSoundGameFragment` |
| 5 | `phonics_list_crab` | Cua | Crab | B |  | `CrabGameFragment` |
| 6 | `phonics_list_canyouhear` | Bé có nghe | Can you hear | D |  | `CanYouHearGameFragment` |
| 7 | `phonics_list_chant` | Vè luyện từ | Chant word | C |  | `ChantGameFragment` |
| 8 | `phonics_list_chantbeat1` | Vè luyện âm | Chant sound | B |  | `ChantBeat1GameFragment` |
| 9 | `phonics_list_letterandsound` | Chữ và âm | Letter and sound | B |  | `LetterAndSoundGameFragment` |
| 10 | `phonics_list_listenandcheck` | Lắng nghe và chọn | Listen and check | C |  | `ListenAndCheckGameFragment` |
| 11 | `phonics_list_listenfor1` | Lắng nghe và chọn âm | Listen and check | C |  | `ListenFor1GameFragment` |
| 12 | `phonics_list_listenfor2` | Lắng nghe và chọn từ | Listen and check | D |  | `ListenFor2GameFragment` |
| 13 | `phonics_list_listening` | Lắng nghe câu | Sentence Listening | D |  | `ListeningGameFragment` |
| 14 | `phonics_list_memory` | Ghi nhớ thẻ | Memory cards | B |  | `MemoryGameFragment` |
| 15 | `phonics_list_missingletter` | Chữ bị thiếu | Missing letter | D |  | `MissingLetterGameFragment` |
| 16 | `phonics_list_read` | Đọc từ | Reading | D |  | `ReadGameFragment` |
| 17 | `phonics_list_readtheword` | Tập đọc từ | Read the word | D |  | `ReadTheWordGameFragment` |
| 18 | `phonics_list_reading2` | Tập đọc từ | Read the word | D |  | `DanhVan4GameFragment` |
| 19 | `phonics_list_rhyme` | từ cùng vần | Rhyme | D |  | `RhymeGameFragment` |
| 20 | `phonics_list_samerhyme` | từ cùng vần | Same Rhyme | D |  | `SameRhymeGameFragment` |
| 21 | `phonics_list_spelltheword` | Đánh vần từ | Spell the word | D |  | `SpellTheWordGameFragment` |
| 22 | `phonics_list_samebeginningsound` | Từ có cùng âm đầu | Same beginning sound | C |  | `SameBeginningSoundGameFragment` |
| 23 | `phonics_list_readandcheck` | Đọc và chọn từ | Read and check | C |  | `ReadAndCheckGameFragment` |
| 24 | `phonics_list_stickers` | Dán nhãn sticker | Stickers | C |  | `StickersGameFragment` |
| 25 | `phonics_list_unscramble` | Giải mã từ | Unscramble | C |  | `UnscrambleGameFragment` |
| 26 | `phonics_list_whatletteristhis` | Nối chữ hoa chữ thường | Connect Uppercase Lowercase | B |  | `WhatLetterIsThisGameFragment` |
| 27 | `phonics_list_whatsoundisthis` | Chọn chữ hoa chữ thường | Uppercase Lowercase | B |  | `WhatSoundIsThisGameFragment` |
| 28 | `phonics_list_wordpuzzle` | Sắp xếp chữ | Word puzzle | B |  | `WordPuzzleGameFragment` |
| 29 | `phonics_list_writing` | Tập viết chữ hoa chữ thường | Writing Uppercase Lowercase | B |  | `WritingGameFragment` |
| 30 | `phonics_list_main` | Đánh vần tiếng Anh | English Phonics | B |  | `hub` |

## Từ vựng tiếng Anh

Category `vocab`. 33 bài, 0 học thử. File triển khai: `content/vocab/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `vocab_list_bongbay` | đập bóng bay | tap balloon | A |  | `BalloonGameFragment` |
| 2 | `vocab_list_bongnuoc` | bóng nước | bubble | A |  | `BubbleGameFragment` |
| 3 | `vocab_list_ghephinhten` | ghép tên hình | picture name combination | B |  | `Puzzle2GameFragment` |
| 4 | `vocab_list_kinhlup` | kính lúp | magnifying glass | A |  | `MagnifyGameFragment` |
| 5 | `vocab_list_hinhvabong` | hình và bóng | picture and shadow | C |  | `ShadowGameFragment` |
| 6 | `vocab_list_ghephinhngang` | ghép hình ngang | horizontal puzzle | B |  | `Scroll3GameFragment` |
| 7 | `vocab_list_xepthanhngang` | xếp thanh ngang | horizontal bar puzzle | C |  | `BarHorizontalGameFragment` |
| 8 | `vocab_list_xepthanhdoc` | xếp thanh dọc | vertical bar puzzle | C |  | `BarVerticalGameFragment` |
| 9 | `vocab_list_remdoc` | rèm dọc | vertical curtain | A |  | `Curtain1GameFragment` |
| 10 | `vocab_list_remngang` | rèm ngang | horizontal curtain | A |  | `Curtain2GameFragment` |
| 11 | `vocab_list_phanbiet` | phân biệt | recognition | A |  | `PhanBietGameFragment` |
| 12 | `vocab_list_canhcua` | cánh cửa | the door | B |  | `DoorGameFragment` |
| 13 | `vocab_list_xoayhinh` | xoay hình | Shape rotation | C |  | `RotationGameFragment` |
| 14 | `vocab_list_phoido` | phơi đồ | hang clothes | C |  | `DryGameFragment` |
| 15 | `vocab_list_ruottraicay` | ruột trái cây | fruit pulp | B |  | `InsideGameFragment` |
| 16 | `vocab_list_tudo` | tủ đồ | wardrobe | C |  | `StorageGameFragment` |
| 17 | `vocab_list_upcoc` | úp cốc | shellgame | B |  | `ShellGameFragment` |
| 18 | `vocab_list_ongnhom` | ống nhòm | binoculars | C |  | `BinocularsGameFragment` |
| 19 | `vocab_list_veduongvien` | vẽ đường viền | draw outline | C |  | `TracingGameFragment` |
| 20 | `vocab_list_xephinh4mieng` | xếp hình 4 miếng | 4 pieces puzzle | C |  | `Puzzle4GameFragment` |
| 21 | `vocab_list_latthehinh` | lật thẻ hình | flip cards | A |  | `CardGameFragment` |
| 22 | `vocab_list_wordpuzzle` | Sắp xếp chữ | Word puzzle | C |  | `WordPuzzleGameFragment` |
| 23 | `vocab_list_stickers` | Dán nhãn sticker | Stickers | C |  | `StickersGameFragment` |
| 24 | `vocab_list_spelltheword` | Đánh vần từ | Spell the word | D |  | `SpellTheWordGameFragment` |
| 25 | `vocab_list_listenandcheck` | Lắng nghe và chọn | Listen and check | C |  | `ListenAndCheckGameFragment` |
| 26 | `vocab_list_unscramble` | Giải mã từ | Unscramble | C |  | `UnscrambleGameFragment` |
| 27 | `vocab_list_readtheword` | Tập đọc từ | Read the word | D |  | `ReadTheWordGameFragment` |
| 28 | `vocab_list_readandcheck` | Đọc và chọn từ | Read and check | C |  | `ReadAndCheckGameFragment` |
| 29 | `vocab_list_missingletter` | Chữ bị thiếu | Missing letter | D |  | `MissingLetterGameFragment` |
| 30 | `vocab_list_read` | Đọc từ | Reading | D |  | `ReadGameFragment` |
| 31 | `vocab_list_xoay4hinh` | xoay 4 hình | rotate 4 pieces | B |  | `Xoay4HinhGameFragment` |
| 32 | `vocab_list_timbong` | Tìm bóng | Find the shadow | A |  | `TimBongGameFragment` |
| 33 | `vocab_list_ghinhothe` | Ghi nhớ thẻ | Card Memory | A |  | `GhiNhoTheGameFragment` |

## Tập trung

Category `taptrung`. 87 bài, 3 học thử. File triển khai: `content/taptrung/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `taptrung_list_bimtocmau` | Bím tóc màu | Colored braids | C |  | `BimTocGameFragment` |
| 2 | `taptrung_list_caphinhdenhau` | Cặp hình đè nhau | Pair of overlapping images | C |  | `HaiHinhDeNhauGameFragment` |
| 3 | `taptrung_list_chiecorucro` | Chiếc ô rực rỡ | Colorful umbrella | C |  | `UmbrellaGameFragment` |
| 4 | `taptrung_list_chonnhanpizza` | Chọn nhân pizza | Choose pizza toppings | B |  | `PizzaGameFragment` |
| 5 | `taptrung_list_demchim` | Đếm chim | Counting birds | B |  | `DemChimGameFragment` |
| 6 | `taptrung_list_doigiay` | Đôi giày | Pairs of shoes | B |  | `ShoesGameFragment` |
| 7 | `taptrung_list_doitat` | Đôi tất | Pairs of socks | B |  | `XepTatGameFragment` |
| 8 | `taptrung_list_duongchamdiem` | Đường chạm điểm | Line touch point | D |  | `DuongChamDiemGameFragment` |
| 9 | `tuduy_list_matsau` | mặt sau | Back of the Weave | D |  | `MatSauGameFragment` |
| 10 | `taptrung_list_hinhchieuhop` | Hình chiếu hộp | Cube projection | D |  | `ProjectionGameFragment` |
| 11 | `taptrung_list_kimtuthap` | Kim tự tháp | Pyramid | C |  | `KimTuThapGameFragment` |
| 12 | `taptrung_list_kinhlup` | Kính lúp | Magnifying glass | A |  | `MagnifyGameFragment` |
| 13 | `taptrung_list_lamkemocque` | Làm kem ốc quế | Making popsicle | B | có | `KemGameFragment` |
| 14 | `taptrung_list_lanbi` | Lăn bi | Rolling marbles | C |  | `MazeBallGameFragment` |
| 15 | `taptrung_list_lat2thehinh` | Lật thẻ hình | card flipping | B |  | `LatTheHinh2GameFragment` |
| 16 | `taptrung_list_lat3thehinh` | Lật thẻ hình | card flipping | C |  | `LatTheHinh3GameFragment` |
| 17 | `taptrung_list_mecung` | Mê cung | Maze | B |  | `CircleMazeGameFragment` |
| 18 | `taptrung_list_nhochuoihinh` | Nhớ chuỗi hình | Remember the sequence of images | C |  | `NhoChuoiGameFragment` |
| 19 | `taptrung_list_noidaychun` | Nối dây chun | Connect the rubber band | C |  | `DayChunGameFragment` |
| 20 | `taptrung_list_ongnhom` | Ống nhòm | Binoculars | C |  | `BinocularsGameFragment` |
| 21 | `taptrung_list_stickman` | người que | Stickman | B |  | `SkeletonGameFragment` |
| 22 | `taptrung_list_thapmau` | Tháp màu | Color tower | C |  | `HinhChieuGameFragment` |
| 23 | `taptrung_list_thoibongbay` | Thổi bóng bay | Blowing balloons | A |  | `ThoiBongGameFragment` |
| 24 | `taptrung_list_thoibongxaphong` | Thổi bóng xà phòng | Blowing soap bubbles | A |  | `ThoiBongXaPhongGameFragment` |
| 25 | `taptrung_list_thoichongchong` | Thổi chong chóng | Blowing pinwheel | A | có | `ChongChongGameFragment` |
| 26 | `taptrung_list_thoithuyengiay` | Thổi thuyền giấy | Blowing paper boat | A |  | `ThoiThuyenGiayGameFragment` |
| 27 | `taptrung_list_timbongdongvat` | Tìm bóng động vật | Find animal shadows | A |  | `TimBongGameFragment` |
| 28 | `taptrung_list_timcaphinhgiongnhau` | Tìm cặp hình giống nhau | Find matching shapes | A |  | `CapHinhGameFragment` |
| 29 | `taptrung_list_vedoixung` | Vẽ đối xứng | Symmetry drawing | D |  | `HalfDrawingGameFragment` |
| 30 | `taptrung_list_veduongdi2` | Vẽ đường đi | Drawing path | B |  | `TimDuong2GameFragment` |
| 31 | `taptrung_list_veduongdi` | Vẽ đường đi | Drawing path | C |  | `TimDuongGameFragment` |
| 32 | `taptrung_list_vehaitay` | Xóa hai tay | Draw with both hands | D |  | `VeHaiTayGameFragment` |
| 33 | `taptrung_list_xephinh4mieng` | Xếp hình 4 miếng | 4 pieces puzzle | C |  | `Puzzle4GameFragment` |
| 34 | `taptrung_list_xephinhgo` | Xếp hình gỗ | Wooden shape sorting | D |  | `GridPuzzleGameFragment` |
| 35 | `taptrung_list_xephop` | Xếp hộp | Box sorting | B | có | `BoxGameFragment` |
| 36 | `taptrung_list_xoayhinh` | Xoay hình | Shape rotation | C |  | `RotationGameFragment` |
| 37 | `taptrung_list_upcoc` | úp cốc | shellgame | B |  | `ShellGameFragment` |
| 38 | `taptrung_list_thutu` | Thứ tự | Color Order | C |  | `ThuTuGameFragment` |
| 39 | `taptrung_list_ghepbuom` | Ghép bướm | Butterfly Pairing | B |  | `GhepBuomGameFragment` |
| 40 | `taptrung_list_ghepla` | Ghép lá | Leaf Pairing | B |  | `GhepLaGameFragment` |
| 41 | `taptrung_list_sandwich` | Bánh sandwich | Sandwich | C |  | `SandwichGameFragment` |
| 42 | `taptrung_list_khoixepchong` | Khối xếp chồng | Tower Block Builder | B |  | `KhoiXepChongGameFragment` |
| 43 | `taptrung_list_xephinhgolucgiac` | Xếp hình khối lục giác | Hexagon Puzzle Builder | C |  | `XepHinhGoLucGiacGameFragment` |
| 44 | `taptrung_list_taptho` | Tập thở | Breathing Practice | C |  | `hub` |
| 45 | `taptrung_list_longthu` | Lông thú | Fur Animal Match | C |  | `LongThuGameFragment` |
| 46 | `taptrung_list_khoigo` | Khối gỗ | Shape Block Builder | B |  | `KhoiGoGameFragment` |
| 47 | `taptrung_list_chondoan` | Chọn đồ ăn | Food Shape & Color Match | C |  | `ChonDoanGameFragment` |
| 48 | `taptrung_list_ghephinhdochoi` | Ghép hình đồ chơi | Wooden Toy Puzzle | B |  | `GhepHinhDoChoiGameFragment` |
| 49 | `taptrung_list_nhomatkhau` | Nhớ mật khẩu | Password Memory | C |  | `NhoMatKhauGameFragment` |
| 50 | `taptrung_list_dongdinh` | Đóng đinh | Hammer Nail | C |  | `DongDinhGameFragment` |
| 51 | `taptrung_list_thuocday` | Thước dây | Tape Measure | C |  | `ThuocDayGameFragment` |
| 52 | `taptrung_list_khoanlo` | Khoan lỗ | Drill the Hole | C |  | `KhoanLoGameFragment` |
| 53 | `taptrung_list_camsac` | Cắm sạc | Phone Charging | C |  | `CamSacGameFragment` |
| 54 | `taptrung_list_camodien` | Cắm ổ điện | Plug the Socket | C |  | `CamoDienGameFragment` |
| 55 | `taptrung_list_kimchi` | Kim chỉ | Sewing Match | C |  | `KimChiGameFragment` |
| 56 | `taptrung_list_bansung` | Bắn súng | Target Shooter | C |  | `BanSungGameFragment` |
| 57 | `taptrung_list_ghinhoitthe` | Ghi nhớ ít thẻ | Card Memory | B |  | `GhiNhoTheGameFragment` |
| 58 | `taptrung_list_ghinhonhieuthe` | Ghi nhớ nhiều thẻ | Card Memory hard | D |  | `GhiNhoNhieuTheGameFragment` |
| 59 | `taptrung_list_xoaynapcong` | xoay nắp cống | Rotate the Manhole Cover | B |  | `XoayNapCongGameFragment` |
| 60 | `taptrung_list_khoavoinuoc` | khóa vòi nước | Turn Off the Faucet | B |  | `KhoaVoiNuocGameFragment` |
| 61 | `taptrung_list_tapta` | tập tạ | Lift Weights | B |  | `TapTaGameFragment` |
| 62 | `taptrung_list_keokhoa` | kéo khóa | Zip Up | B |  | `KeoKhoaGameFragment` |
| 63 | `taptrung_list_bocbanggac` | bóc băng gạc |  | B |  | `BocBangGacGameFragment` |
| 64 | `taptrung_list_daptrung` | đập trứng khủng long | Crack a Dinosaur Egg | B |  | `DapTrungGameFragment` |
| 65 | `taptrung_list_bomxe` | bơm xe ô tô | Inflate a Car Tire | C |  | `BomXeGameFragment` |
| 66 | `taptrung_list_thapnen` | quẹt diêm thắp nến | Light Candles with a Match | C |  | `ThapNenGameFragment` |
| 67 | `taptrung_list_xodep` | xỏ dép | Put on Slippers | C |  | `XoDepGameFragment` |
| 68 | `taptrung_list_nhathatdua` | nhặt hạt dưa | Pick Up Watermelon Seeds | C |  | `NhatHatDuaGameFragment` |
| 69 | `taptrung_list_banhhamburger` | bánh hamburger | Arrange the Hamburger Ingredients | C |  | `BanhHamburgerGameFragment` |
| 70 | `taptrung_list_laao` | là áo | Iron Clothes | C |  | `LaAoGameFragment` |
| 71 | `taptrung_list_batden` | bật đèn | Install a Light Bulb | C |  | `BatDenGameFragment` |
| 72 | `taptrung_list_dembong` | đếm bóng động vật | Count Animal Shadows | C |  | `DemBongGameFragment` |
| 73 | `taptrung_list_caorau` | cạo râu | Shave a Beard | C |  | `CaoRauGameFragment` |
| 74 | `taptrung_list_sonmoi` | son môi | Apply Lipstick | C |  | `SonMoiGameFragment` |
| 75 | `taptrung_list_sonmongtay` | sơn móng tay | paint nails | C |  | `SonMongTayGameFragment` |
| 76 | `taptrung_list_vanvit` | vặn vít | Tighten a Screw | C |  | `VanVitGameFragment` |
| 77 | `taptrung_list_bocbapcai` | bóc bắp cải | Peel a Cabbage | C |  | `BocBapCaiGameFragment` |
| 78 | `taptrung_list_dantemthu` | dán tem thư | Stamp | C |  | `DanTemThuGameFragment` |
| 79 | `taptrung_list_mockhoa` | móc khóa | Keychain | C |  | `MocKhoaGameFragment` |
| 80 | `taptrung_list_catbongbay` | cắt bóng bay | Cut the Balloon String | C |  | `CatBongBayGameFragment` |
| 81 | `taptrung_list_deonhancuoi` | đeo nhẫn cưới | Put on a Wedding Ring | C |  | `DeoNhanCuoiGameFragment` |
| 82 | `taptrung_list_gotrong` | gõ trống | Play the Drum | D |  | `GoTrongGameFragment` |
| 83 | `taptrung_list_xepngoisao` | xếp ngôi sao từ 5 bàn tay | Make a Star with Five Hands | D |  | `XepNgoiSaoGameFragment` |
| 84 | `taptrung_list_hacanh` | hạ cánh tàu vũ trụ | Spacecraft Landing | D |  | `HaCanhGameFragment` |
| 85 | `taptrung_list_chayvuotrao` | chạy vượt rào |  | D |  | `ChayVuotRaoGameFragment` |
| 86 | `taptrung_list_duascooter` | đua scooter | Scooter Racing | D |  | `DuaScooterGameFragment` |
| 87 | `taptrung_list_dutlon` | đút lợn | Piggy Bank | D |  | `DutLonGameFragment` |

## Tư duy

Category `tuduy`. 61 bài, 4 học thử. File triển khai: `content/tuduy/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `tuduy_list_kimtuthap` | Kim tự tháp | Pyramid | C |  | `KimTuThapGameFragment` |
| 2 | `tuduy_list_2manhghep` | 2 mảnh ghép | 2 puzzle pieces | C |  | `XepHaiMiengGhepGameFragment` |
| 3 | `tuduy_list_2viengach` | 2 viên gạch | 2 bricks | C |  | `HaiVienGachGameFragment` |
| 4 | `tuduy_list_bongthuyen` | Bóng thuyền | Boat Reflection | C |  | `hub` |
| 5 | `tuduy_list_catgiay` | Cắt giấy | Paper cutting | C |  | `PaperGameFragment` |
| 6 | `tuduy_list_chonggiaymau` | Chồng giấy màu | Colored paper stacking | C |  | `XepChongGiayGameFragment` |
| 7 | `tuduy_list_thekhoetlo` | Thẻ khoét lỗ | Hole punched card | C |  | `TheKhoetLoGameFragment` |
| 8 | `tuduy_list_chuechxanh` | Chú ếch xanh | Green frog | C |  | `TrinhTuGameFragment` |
| 9 | `tuduy_list_diemxuyenchonggiay` | Điểm xuyên chồng giấy | Pierce through paper layers | C |  | `DiemXuyenChongGiayGameFragment` |
| 10 | `tuduy_list_dieukhienoto` | Điều khiển ô tô | Car control | C |  | `CarGameFragment` |
| 11 | `tuduy_list_domino` | Domino | Domino | C |  | `DominoGameFragment` |
| 12 | `tuduy_list_dovatlan` | Đồ vật lăn | Rolling objects | B |  | `LanDoVatGameFragment` |
| 13 | `tuduy_list_dovatnoi` | Đồ vật nổi | Floating objects | B |  | `DoVatNoiGameFragment` |
| 14 | `tuduy_list_gapkhoihop` | Gấp khối hộp | Fold cube | D |  | `GapKhoiHopGameFragment` |
| 15 | `tuduy_list_hatmau` | Hạt màu | Colored beads | C |  | `Ghep4MauGameFragment` |
| 16 | `tuduy_list_hophoavan` | Hộp hoa văn | Patterned box | D |  | `HopHoaVanGameFragment` |
| 17 | `tuduy_list_khobaudaiduong` | Kho báu đại dương | Ocean treasure | C |  | `KhoBauGameFragment` |
| 18 | `tuduy_list_khoigachmau` | Khối gạch màu | Colored brick blocks | C |  | `KhoiGachMauGameFragment` |
| 19 | `tuduy_list_khoikhongian` | Khối không gian | Spatial blocks | D |  | `hub` |
| 20 | `tuduy_list_manhghep` | Mảnh ghép | Puzzle pieces | B |  | `ManhGhepGameFragment` |
| 21 | `tuduy_list_manhtamgiac` | Mảnh tam giác | Triangle pieces | C |  | `TamGiac3ChamGameFragment` |
| 22 | `tuduy_list_mattrang` | Mặt trăng | Moon | C |  | `MatTrangGameFragment` |
| 23 | `tuduy_list_noidaydenmau` | Nối dây đèn màu | Colored light wire | C | có | `NoiDayDienGameFragment` |
| 24 | `tuduy_list_ongnuoc` | Ống nước | Water pipes | C |  | `PipeGameFragment` |
| 25 | `tuduy_list_phanbuchunhat` | Phần bù chữ nhật | Rectangular Complement | C |  | `PhanBuGameFragment` |
| 26 | `tuduy_list_quyluathinh` | Quy luật hình | Shape pattern | D |  | `QuyLuat3GameFragment` |
| 27 | `tuduy_list_quyluathinhmau` | Quy luật hình màu | Color shape pattern | D |  | `Pattern9GameFragment` |
| 28 | `tuduy_list_quyluattron` | Quy luật tròn | Circle pattern | D |  | `QuyLuatTronGameFragment` |
| 29 | `tuduy_list_robothutbui` | Robot hút bụi | Robot vacuum | C |  | `VacuumGameFragment` |
| 30 | `tuduy_list_rotnuoc` | Rót nước | Pouring water | C | có | `RotNuocGameFragment` |
| 31 | `tuduy_list_tangram` | Tangram | Tangram | B |  | `TangramGameFragment` |
| 32 | `tuduy_list_tetris` | Tetris | Tetris | B | có | `Tetris2GameFragment` |
| 33 | `tuduy_list_thaphanoi` | Tháp hà nội | Tower of Hanoi | C |  | `ThapHanoiGameFragment` |
| 34 | `tuduy_list_thaybongden` | Thay bóng đèn | Replacing light bulb | C |  | `PatternGameFragment` |
| 35 | `tuduy_list_thaybongden2` | Thay bóng đèn | Replacing light bulb | D |  | `Pattern2GameFragment` |
| 36 | `tuduy_list_timnha` | Tìm nhà | Find house | D |  | `TimNhaGameFragment` |
| 37 | `tuduy_list_xauhatmau` | Xâu hạt màu | Stringing colored beads | D |  | `XauHatGameFragment` |
| 38 | `tuduy_list_xepgach` | Xếp gạch | Brick laying | C | có | `TetrisGameFragment` |
| 39 | `tuduy_list_xepkimcuong` | Xếp kim cương | Diamond sorting | C |  | `DiamondGameFragment` |
| 40 | `tuduy_list_xeptamgiac` | Xếp tam giác | Triangle sorting | C |  | `XepChongTamGiacGameFragment` |
| 41 | `tuduy_list_ve1net` | Vẽ 1 nét | One Line Draw | D |  | `Ve1NetGameFragment` |
| 42 | `tuduy_list_giaithoatmuiten` | Giải thoát mũi tên | Arrow Escape | D |  | `GiaiThoatMuiTenGameFragment` |
| 43 | `tuduy_list_phanxaguong` | Phản xạ gương | Mirror Reflex | D |  | `PhanXaGuongGameFragment` |
| 44 | `tuduy_list_xepchunhat` | Xếp chữ nhật | Rectangle Stack | D |  | `XepChuNhatGameFragment` |
| 45 | `tuduy_list_9manhghep` | 9 mảnh ghép | 9 Piece Puzzle | D |  | `ChinManhGhepGameFragment` |
| 46 | `tuduy_list_tetris3d` | Xếp khối Tetris 3D | 3D Tetris | D |  | `Tetris3dGameFragment` |
| 47 | `tuduy_list_timquyluat` | Tìm quy luật | Pattern Finder | C |  | `TimQuyLuatGameFragment` |
| 48 | `tuduy_list_timkhoighep` | Tìm khối ghép | Block Match Puzzle | D |  | `TimKhoiGhepGameFragment` |
| 49 | `tuduy_list_hinhchieukhoi3d` | Hình chiếu khối 3d | 3D projection | C |  | `HinhChieuKhoi3dGameFragment` |
| 50 | `tuduy_list_noimau` | Nối màu theo số | Color by Number Connect | C |  | `NoiMauGameFragment` |
| 51 | `tuduy_list_lanson` | Lăn sơn | Paint Roller | D |  | `LanSonGameFragment` |
| 52 | `tuduy_list_chondochoi` | Dọn đồ chơi | Toy Cleanup | C |  | `ChonDoChoiGameFragment` |
| 53 | `tuduy_list_xepmattrang` | Xếp hình mặt trăng | Moon Shape Puzzle | C |  | `XepMatTrangGameFragment` |
| 54 | `tuduy_list_taochuoi` | Phù thủy táo chuối | Apple Banana Wizard | D |  | `TaoChuoiGameFragment` |
| 55 | `tuduy_list_manhghepthua` | Tìm mảnh ghép thừa | Extra Tile Puzzle | D |  | `ManhGhepThuaGameFragment` |
| 56 | `tuduy_list_lathinh` | Lật hình | Picture Flip Puzzle | D |  | `LatHinhGameFragment` |
| 57 | `tuduy_list_daybuoctoc` | Dây buộc tóc xoắn | Twisted Hair Tie | D |  | `DayBuocTocGameFragment` |
| 58 | `tuduy_list_nuatron` | Nửa tròn | Semi-Circle Match | C |  | `NuaTronGameFragment` |
| 59 | `tuduy_list_luoihinh` | Lưới hình | Shape Grid | D |  | `LuoiHinhGameFragment` |
| 60 | `tuduy_list_khoikhonggian` | Khối không gian | Spatial Blocks | C |  | `KhoiKhongGianGameFragment` |
| 61 | `tuduy_list_hinhcongtru` | Cộng trừ hình | Shape Math | C |  | `HinhCongTruGameFragment` |

## Âm nhạc

Category `amnhac`. 29 bài, 2 học thử. File triển khai: `content/amnhac/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `amnhac_list_choidantudo` | Chơi đàn tự do | Play piano | C |  | `ChoiDanTuDoGameFragment` |
| 2 | `amnhac_list_connguoi` | Con người | Human sound | A |  | `AmSacConNguoiGameFragment` |
| 3 | `amnhac_list_dongvat` | Động vật | Animal sound | A | có | `AmSacDongVatGameFragment` |
| 4 | `amnhac_list_giaidieu` | Giai điệu | Melody | A |  | `hub` |
| 5 | `amnhac_list_gophachdannhip24` | Gõ phách đàn nhịp 24 | Beat rhythm 24 | D |  | `GoPhachDanNhip24GameFragment` |
| 6 | `amnhac_list_gophachdannhip34` | Gõ phách đàn nhịp 34 | Beat rhythm 34 | D |  | `GoPhachDanNhip34GameFragment` |
| 7 | `amnhac_list_gophachdannhip44` | Gõ phách đàn nhịp 44 | Beat rhythm 44 | D |  | `GoPhachDanNhip44GameFragment` |
| 8 | `amnhac_list_gophachnhip24` | Gõ phách nhịp 24 | Beat 24 | D |  | `GoPhachNhip24GameFragment` |
| 9 | `amnhac_list_gophachnhip34` | Gõ phách nhịp 34 | Beat 34 | D |  | `GoPhachNhip34GameFragment` |
| 10 | `amnhac_list_gophachnhip44` | Gõ phách nhịp 44 | Beat 44 | D |  | `GoPhachNhip44GameFragment` |
| 11 | `amnhac_list_keonotnhacvaokhuong` | Kéo nốt nhạc vào khuông | Drag notes into staff | C |  | `KeoNotNhacGameFragment` |
| 12 | `amnhac_list_kyhieutrenphimdan` | Ký hiệu trên phím đàn | Symbols on fretboard | C |  | `KyHieuPhimDanGameFragment` |
| 13 | `amnhac_list_nhaccu` | Nhạc cụ | Musical instrument | B |  | `AmSacNhacCuGameFragment` |
| 14 | `amnhac_list_nhantao` | Nhân tạo | Artificial | B |  | `AmSacNhanTaoGameFragment` |
| 15 | `amnhac_list_nhipdieu24` | Nhịp điệu 24 | Rhythm 24 | D |  | `NhipDieu24GameFragment` |
| 16 | `amnhac_list_nhipdieu34` | Nhịp điệu 34 | Rhythm 34 | D |  | `NhipDieu34GameFragment` |
| 17 | `amnhac_list_nhipdieu44` | Nhịp điệu 44 | Rhythm 44 | D |  | `NhipDieu44GameFragment` |
| 18 | `amnhac_list_noinotnhac` | Nối nốt nhạc | Connect music notes | C |  | `NoiNotNhacGameFragment` |
| 19 | `amnhac_list_notnhactrenkhuong` | Nốt nhạc trên khuông | Notes on staff | C | có | `NotNhacTrenKhuongGameFragment` |
| 20 | `amnhac_list_notnhactrenphimdan` | Nốt nhạc trên phím đàn | Notes on fretboard | C |  | `NotNhacPhimDanGameFragment` |
| 21 | `amnhac_list_phachdaulang` | Phách dấu lặng | Beat rest | D |  | `PhachDauLangGameFragment` |
| 22 | `amnhac_list_phachnotnhac` | Phách nốt nhạc | Beat note | D |  | `PhachNotNhacGameFragment` |
| 23 | `amnhac_list_sapxepnottangdan` | Sắp xếp nốt tăng dần | Arrange notes in ascending order | D |  | `SapXepNotNhacGameFragment` |
| 24 | `amnhac_list_sochinhip` | Số chỉ nhịp | Beat number | D |  | `SoChiNhipGameFragment` |
| 25 | `amnhac_list_thiennhien` | Thiên nhiên | Nature | B |  | `AmSacThienNhienGameFragment` |
| 26 | `amnhac_list_timgiaidieu` | Tìm giai điệu | Find melody | D |  | `TimGiaiDieuGameFragment` |
| 27 | `amnhac_list_timnotnhac` | Tìm nốt nhạc | Find note | C |  | `TimNotNhacGameFragment` |
| 28 | `amnhac_list_truongdonotnhac` | Trường độ nốt nhạc | Duration of note | D |  | `TruongDoNotNhacGameFragment` |
| 29 | `amnhac_list_xuongamtrenphimdan` | Xướng âm trên phím đàn | Improvise on fretboard | C |  | `XuongAmTrenDanGameFragment` |

## Mỹ thuật

Category `mythuat`. 34 bài, 2 học thử. File triển khai: `content/mythuat/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `mythuat_list_7saccauvong` | 7 sắc cầu vồng | 7 colors of the rainbow | B |  | `BaySacCauVongGameFragment` |
| 2 | `mythuat_list_maubongbay` | Màu bóng bay | Balloon colors | B | có | `BongMauGameFragment` |
| 3 | `mythuat_list_ghepmatna` | Ghép mặt nạ | Mask matching | B |  | `GhepMatNaGameFragment` |
| 4 | `mythuat_list_hoatronmaucoban` | Hòa trộn màu cơ bản | Mix basic color | C |  | `TronMauCoBanGameFragment` |
| 5 | `mythuat_list_hoatronmaunangcao` | Hòa trộn màu nâng cao | Mix Advanced color | D |  | `TronMauNangCaoGameFragment` |
| 6 | `mythuat_list_hopmau` | Hộp màu | Color pencil box | A |  | `hub` |
| 7 | `mythuat_list_lat2thehinh` | Lật thẻ hình | Shape card flipping | C |  | `LatTheHinh2GameFragment` |
| 8 | `mythuat_list_lat3thehinh` | Lật thẻ hình | Shape card flipping | C |  | `LatTheHinh3GameFragment` |
| 9 | `mythuat_list_lat2themau` | Lật thẻ màu | Color card flipping | B |  | `LatTheMau2GameFragment` |
| 10 | `mythuat_list_lat3themau` | Lật thẻ màu | Color card flipping | B |  | `LatTheMau3GameFragment` |
| 11 | `mythuat_list_mauoto` | Màu ô tô | Car color | B |  | `MauOToGameFragment` |
| 12 | `mythuat_list_hinhbanhquy` | Hình bánh quy | Cookie shape | B |  | `HinhBanhQuyGameFragment` |
| 13 | `mythuat_list_noihinhvoimau` | Nối hình với màu | Match picture with color | B |  | `NoiHinhVoiMauGameFragment` |
| 14 | `mythuat_list_phanbiethinhcoban` | Phân biệt hình cơ bản | Distinguish basic shapes | B |  | `PhanBietHinhCoBanGameFragment` |
| 15 | `mythuat_list_phanbiethinhnangcao` | Phân biệt hình nâng cao | Distinguish advanced shapes | C |  | `PhanBietHinhNangCaoGameFragment` |
| 16 | `mythuat_list_phanbietmaucoban` | Phân biệt màu cơ bản | Distinguish basic colors | B |  | `PhanBietMauCoBanGameFragment` |
| 17 | `mythuat_list_phanbietmaunangcao` | Phân biệt màu nâng cao | Distinguish advanced colors | C |  | `PhanBietMauNangCaoGameFragment` |
| 18 | `mythuat_list_timcaphinhgiongnhau` | Tìm cặp hình giống nhau | Find matching shapes | B |  | `CapHinhGameFragment` |
| 19 | `mythuat_list_tranhtomau` | Tranh tô màu | Coloring picture | A |  | `hub` |
| 20 | `mythuat_list_vedoixung` | Vẽ đối xứng | Symmetry drawing | D |  | `HalfDrawingGameFragment` |
| 21 | `mythuat_list_veduongvien` | Vẽ đường viền | Draw shape outlines | C |  | `TracingGameFragment` |
| 22 | `mythuat_list_vehaitay` | Vẽ hai tay | Draw with both hands | D |  | `VeHaiTayGameFragment` |
| 23 | `mythuat_list_vehinhcoban` | Vẽ hình cơ bản | Draw basic shapes | B | có | `HinhCoBanGameFragment` |
| 24 | `mythuat_list_vetudo` | Vẽ tự do | Free drawing | A |  | `VeTuDoGameFragment` |
| 25 | `mythuat_list_vetungnet` | Vẽ từng nét | Draw stroke by stroke | C |  | `VeTungNetGameFragment` |
| 26 | `mythuat_list_daimau` | Dải màu | Color Band | C |  | `DaiMauGameFragment` |
| 27 | `mythuat_list_mauhoa` | màu hoa | Petal Colors | C |  | `MauHoaGameFragment` |
| 28 | `mythuat_list_rotrung` | rỏ trứng | Color Egg Drop | C |  | `RoTrungGameFragment` |
| 29 | `mythuat_list_xepbutmau` | xếp bút màu | Sort the Pencils | C |  | `XepButMauGameFragment` |
| 30 | `mythuat_list_tomauchohinh` | tô màu cho hình | One Color Paint | C |  | `ToMauChoHinhGameFragment` |
| 31 | `mythuat_list_tomaudoixungxoay` | tô màu đối xứng xoay | Color the Rotationally Symmetric Shape | D |  | `ToMauDoiXungXoayGameFragment` |
| 32 | `mythuat_list_totranhmautron` | tô tranh màu trộn | Mix and Color | D |  | `ToTranhMauTronGameFragment` |
| 33 | `mythuat_list_tomauluoi` | tô màu tranh lưới | Grid Coloring | D |  | `ToMauLuoiGameFragment` |
| 34 | `mythuat_list_xepthunghang` | xếp thùng hàng | Cargo Box Stacking | D |  | `XepThuHangGameFragment` |

## Cùng chơi

Category `cungchoi`. 16 bài, 16 học thử. File triển khai: `content/cungchoi/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `cungchoi_list_cocaro` | cờ ca rô | Tic Tac Toe | A | có | `CoCaRoGameFragment` |
| 2 | `cungchoi_list_covua` | cờ vua | Chess | A | có | `CoVuaGameFragment` |
| 3 | `cungchoi_list_colienxichdaychun` | Cờ liên xích dây chun | Rubber Band Chain Chess | A | có | `LienXichDayChungTriangChainGameFragment` |
| 4 | `cungchoi_list_buakeobao` | búa kéo bao | rock paper scissors | A | có | `BuaKeoBaoGameFragment` |
| 5 | `cungchoi_list_banhpizza` | Nhân bánh pizza | Pizza Topping Picker | A | có | `LamBanhPizzaGameFragment` |
| 6 | `cungchoi_list_lumberjack` | Tiều phu | Lumberjack | A | có | `LumberJackGameFragment` |
| 7 | `cungchoi_list_dobong` | đẩy bóng bằng ván | Paddle Ball Duel | A | có | `DoBongGameFragment` |
| 8 | `cungchoi_list_phongdao` | Phóng dao | Knife Throw Spin | A | có | `PhongDaoGameFragment` |
| 9 | `cungchoi_list_frogjumping` | Ếch nhảy | Frog Leap Feast | A | có | `FrogJumppingGameFragment` |
| 10 | `cungchoi_list_bancung` | Bắn cung | Apple Archery | A | có | `BanCungGameFragment` |
| 11 | `cungchoi_list_keoco` | Kéo co | Tug of war | A | có | `KeoCoGameFragment` |
| 12 | `cungchoi_list_codamcheckers` | Cờ đam | Checkers Game | A | có | `CoDamCheckersGameFragment` |
| 13 | `cungchoi_list_noidiem` | Nối điểm | Dots and Boxes | A | có | `DotsAndBoxesGameFragment` |
| 14 | `cungchoi_list_chickjumping` | Gà nhảy | Chick Jump | A | có | `ChickJumpingGameFragment` |
| 15 | `cungchoi_list_colat` | Cờ lật | Othello | A | có | `CoLatGameFragment` |
| 16 | `cungchoi_list_tinhnhanh` | Tính nhanh | Quick Math | A | có | `TinhNhanhGameFragment` |

## Xã hội

Category `xahoi`. 49 bài, 0 học thử. File triển khai: `content/xahoi/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `xahoi_list_nhuongghe` | Nhường ghế | Offer seat | C |  | `NhuongGheGameFragment` |
| 2 | `xahoi_list_quaduong` | Qua đường | Cross the Street | C |  | `QuaDuongGameFragment` |
| 3 | `xahoi_list_phanloairac` | Phân loại rác | Sort Waste | C |  | `PhanLoaiRacGameFragment` |
| 4 | `xahoi_list_taicherac` | Tái chế rác | Recycling | C |  | `TaiCheRacGameFragment` |
| 5 | `xahoi_list_donrac` | Dọn rác | Clean Up Trash | C |  | `DonRacGameFragment` |
| 6 | `xahoi_list_chonbieucam` | Chọn biểu cảm | Choose the Right Emotion | C |  | `ChonBieuCamGameFragment` |
| 7 | `xahoi_list_bophanbieucam` | Bộ phận biểu cảm | Match the Facial Halves | C |  | `BoPhanBieuCamGameFragment` |
| 8 | `xahoi_list_ghepbieucam` | Ghép biểu cảm | Match Facial Expressions | C |  | `GhepBieuCamGameFragment` |
| 9 | `xahoi_list_bieucamtinhhuong` | Biểu cảm tình huống | Express Emotions in Situations | C |  | `BieuCamTinhHuongGameFragment` |
| 10 | `xahoi_list_dongcam` | Đồng cảm | Show Empathy | C |  | `DongCamGameFragment` |
| 11 | `xahoi_list_noiloilichsu` | Nói lời lịch sự | Use Polite Words | C |  | `NoiLoiLichSuGameFragment` |
| 12 | `xahoi_list_buachinh` | Bữa chính | Main Meal | C |  | `BuaChinhGameFragment` |
| 13 | `xahoi_list_monlanhmanh` | Món lành mạnh | Healthy Food | C |  | `MonLanhManhGameFragment` |
| 14 | `xahoi_list_cachan` | Cách ăn | Use Eating Utensils | C |  | `CaChanGameFragment` |
| 15 | `xahoi_list_douong` | Đồ uống | Choose Drinkable Items | C |  | `DoUongGameFragment` |
| 16 | `xahoi_list_phanloaitrangphuc` | Phân loại trang phục | Sort Clothes | C |  | `PhanLoaiTrangPhucGameFragment` |
| 17 | `xahoi_list_dondochoi` | Dọn đồ chơi | Clean Up Toys | C |  | `DonDoChoiGameFragment` |
| 18 | `xahoi_list_donquanao` | Dọn quần áo | Put Away Clothes | C |  | `DonQuanAoGameFragment` |
| 19 | `xahoi_list_trangphuctheomua` | Trang phục theo mùa | Seasonal Clothing | C |  | `TrangPhucTheoMuaGameFragment` |
| 20 | `xahoi_list_xechonguoi` | Xe chở người | Passenger Vehicles | C |  | `XeChoNguoiGameFragment` |
| 21 | `xahoi_list_xechuyendung` | Xe chuyên dụng | Special-Purpose Vehicles | B |  | `XeChuyenDungGameFragment` |
| 22 | `xahoi_list_tauthuyen` | Tàu thuyền | Boats and Ships | B |  | `TauThuyenGameFragment` |
| 23 | `xahoi_list_xecongtrinh` | Xe công trình | Construction Vehicles | B |  | `XeCongTrinhGameFragment` |
| 24 | `xahoi_list_phuongtien` | Phương tiện | Transportation | B |  | `PhuongTienGameFragment` |
| 25 | `xahoi_list_cachdichuyen` | Cách di chuyển | Modes of Transportation | B |  | `CachDiChuyenGameFragment` |
| 26 | `xahoi_list_dungcuhoctap` | Dụng cụ học tập | School Supplies | B |  | `DungCuHocTapGameFragment` |
| 27 | `xahoi_list_congcu` | Công cụ | Tools | B |  | `CongCuGameFragment` |
| 28 | `xahoi_list_dophongngu` | Dọn phòng ngủ | Clean the Bedroom | C |  | `DoPhongNguGameFragment` |
| 29 | `xahoi_list_docanhan` | Đồ cá nhân | Personal Belongings | C |  | `DoCaNhanGameFragment` |
| 30 | `xahoi_list_dophongtam` | Đồ phòng tắm | Bathroom Items | B |  | `DoPhongTamGameFragment` |
| 31 | `xahoi_list_dophongkhach` | Đồ phòng khách | Living Room Items | B |  | `DoPhongKhachGameFragment` |
| 32 | `xahoi_list_donhabep` | Đồ nhà bếp | Kitchen Items | B |  | `DoNhaBepGameFragment` |
| 33 | `xahoi_list_dodevo` | Đồ dễ vỡ | Fragile Items | C |  | `DoDeVoGameFragment` |
| 34 | `xahoi_list_diadiem` | Địa điểm | Places | C |  | `DiaDiemGameFragment` |
| 35 | `xahoi_list_nhavesinh` | Nhà vệ sinh | Restroom Signs | C |  | `NhaVeSinhGameFragment` |
| 36 | `xahoi_list_chairang` | Chải răng | Brush Your Teeth | C |  | `ChaiRangGameFragment` |
| 37 | `xahoi_list_ruatay` | Rửa tay | Wash Your Hands | C |  | `RuaTayGameFragment` |
| 38 | `xahoi_list_ghepcongcu` | Ghép công cụ | Match Tools to Jobs | C |  | `GhepCongCuGameFragment` |
| 39 | `xahoi_list_nghenghiep` | Nghề nghiệp | Occupations | C |  | `NgheNghiepGameFragment` |
| 40 | `xahoi_list_phuongtiennghe` | Phương tiện nghề | Work Vehicles | C |  | `PhuongTienNgheGameFragment` |
| 41 | `xahoi_list_congcunghe` | Công cụ nghề | Work Tools | C |  | `CongCungHeGameFragment` |
| 42 | `xahoi_list_hoatdongnguyhiem` | Hoạt động nguy hiểm | Dangerous Activities | C |  | `HoatDongNguyHiemGameFragment` |
| 43 | `xahoi_list_sokhancap` | Số khẩn cấp | Emergency Numbers | C |  | `SoKhanCapGameFragment` |
| 44 | `xahoi_list_dungthangmay` | Dùng thang máy | Elevator | C |  | `DungThangMayGameFragment` |
| 45 | `xahoi_list_tinhhuongruatay` | Tình huống rửa tay | Handwashing Situations | C |  | `hub` |
| 46 | `xahoi_list_divesinh` | Đi vệ sinh | Use the Toilet | C |  | `DiVeSinhGameFragment` |
| 47 | `xahoi_list_catmongtay` | Cắt móng tay | Trim Your Nails | C |  | `hub` |
| 48 | `xahoi_list_goidau` | Gội đầu | Wash Your Hair | C |  | `hub` |
| 49 | `xahoi_list_tam` | Tắm | Take a Shower | C |  | `hub` |

## Tự nhiên

Category `tunhien`. 53 bài, 0 học thử. File triển khai: `content/tunhien/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `tunhien_list_gommay` | gom mây | Gather Clouds | C |  | `GomMayGameFragment` |
| 2 | `tunhien_list_macgi` | mặc gì | Dress for the Weather | C |  | `MacGiGameFragment` |
| 3 | `tunhien_list_caynam` | cây nấm | Grow Mushroom | C |  | `CayNamGameFragment` |
| 4 | `tunhien_list_anphannao` | ăn phần nào | Eat Which Part | C |  | `AnPhanNaoGameFragment` |
| 5 | `tunhien_list_nongnoctimme` | nòng nọc tìm mẹ | Tadpole Find Mother | C |  | `NongNocTimMeGameFragment` |
| 6 | `tunhien_list_cuhayqua` | củ hay quả | Root or Fruit | C |  | `CuHayQuaGameFragment` |
| 7 | `tunhien_list_dacdiemhanhtinh` | đặc điểm hành tinh | Planet Features | D |  | `DacDiemHanhTinhGameFragment` |
| 8 | `tunhien_list_echbatruoi` | ếch bắt ruồi | Frog Catches Flies | C |  | `EchBatRuoiGameFragment` |
| 9 | `tunhien_list_tacke` | tắc kè | Chameleon | D |  | `TacKeGameFragment` |
| 10 | `tunhien_list_boxuong` | bộ xương người | Human Skeleton | D |  | `BoXuongGameFragment` |
| 11 | `tunhien_list_hethankinh` | hệ thần kinh | Nervous System | D |  | `HeThanKinhGameFragment` |
| 12 | `tunhien_list_heco` | hệ cơ | Muscular System | D |  | `HeCoGameFragment` |
| 13 | `tunhien_list_hehohap` | hệ hô hấp | Respiratory System | D |  | `HeHoHapGameFragment` |
| 14 | `tunhien_list_hetieuhoa` | hệ tiêu hóa | Digestive System | D |  | `HeTieuHoaGameFragment` |
| 15 | `tunhien_list_cothedongvatcocanh` | cơ thể động vật có cánh | Animals with Wings | D |  | `CoTheDongVatCoCanhGameFragment` |
| 16 | `tunhien_list_thannguoi` | thân người | Human Body | D |  | `ThanNguoiGameFragment` |
| 17 | `tunhien_list_cothecontrung` | cơ thể côn trùng | Insect Body | D |  | `CoTheConTrungGameFragment` |
| 18 | `tunhien_list_cothedongvathoangda` | cơ thể động vật hoang dã | Wild Animal Body | D |  | `CoTheDongVatHoangDaGameFragment` |
| 19 | `tunhien_list_daunguoi` | đầu người | Human Head | C |  | `DauNguoiGameFragment` |
| 20 | `tunhien_list_cothedongvatnuoi` | cơ thể động vật nuôi | Farm Animal Body | D |  | `CoTheDongVatNuoiGameFragment` |
| 21 | `tunhien_list_longthu` | lông thú | Animal Fur | C |  | `LongThuGameFragment` |
| 22 | `tunhien_list_dietvikhuan` | diệt vi khuẩn | Sunlight Kills Germs | C |  | `DietViKhuanGameFragment` |
| 23 | `tunhien_list_phoido` | phơi đồ | Dry Clothes in the Sun | C |  | `PhoiDoGameFragment` |
| 24 | `tunhien_list_hoahuongduong` | hoa hướng dương | Sunflower Blooms in the Sun | C |  | `HoaHuongDuongGameFragment` |
| 25 | `tunhien_list_duoimay` | đuổi mây | Clear the Clouds | C |  | `DuoiMayGameFragment` |
| 26 | `tunhien_list_doihinhbay` | đội hình bay | Flying in Formation | C |  | `DoiHinhBayGameFragment` |
| 27 | `tunhien_list_hemattroi` | hệ mặt trời | Solar System Mapping | D |  | `HeMatTroiGameFragment` |
| 28 | `tunhien_list_hanhtinh` | hành tinh | Choose the Correct Planet | D |  | `HanhTinhGameFragment` |
| 29 | `tunhien_list_thamhoa` | thảm họa | Disasters | D |  | `ThamHoaGameFragment` |
| 30 | `tunhien_list_thoitiet` | thời tiết | Weather | C |  | `ThoiTietGameFragment` |
| 31 | `tunhien_list_vongdoichuonchuon` | vòng đời chuồn chuồn | Dragonfly Life Cycle | D |  | `VongDoiChuonChuonGameFragment` |
| 32 | `tunhien_list_thucandongvat` | thức ăn động vật | Animal Food | C |  | `ThucAnDongVatGameFragment` |
| 33 | `tunhien_list_choodongvat` | chỗ ở động vật | Animal Habitats | C |  | `ChoODongVatGameFragment` |
| 34 | `tunhien_list_bophancay` | bộ phận cây | Parts of a Plant | D |  | `BoPhanCayGameFragment` |
| 35 | `tunhien_list_vongdoibuom` | vòng đời bướm | Butterfly Life Cycle | D |  | `VongDoiBuomGameFragment` |
| 36 | `tunhien_list_vongdoiech` | vòng đời ếch | Frog Life Cycle | D |  | `VongDoiEchGameFragment` |
| 37 | `tunhien_list_vongdoichim` | vòng đời chim | Bird Life Cycle | D |  | `VongDoiChimGameFragment` |
| 38 | `tunhien_list_vongdoiong` | vòng đời ong | Bee Life Cycle | D |  | `VongDoiOngGameFragment` |
| 39 | `tunhien_list_vongdoimuoi` | vòng đời muỗi | Mosquito Life Cycle | D |  | `VongDoiMuoiGameFragment` |
| 40 | `tunhien_list_vongdoiruabien` | vòng đời rùa biển | Sea Turtle Life Cycle | D |  | `VongDoiRuaBienGameFragment` |
| 41 | `tunhien_list_vongdoiruoi` | vòng đời ruồi | Fly Life Cycle | D |  | `VongDoiRuoiGameFragment` |
| 42 | `tunhien_list_vongdoicay` | vòng đời cây | Plant Life Cycle | D |  | `VongDoiCayGameFragment` |
| 43 | `tunhien_list_chucnangcothe` | chức năng cơ thể | Body Functions | C |  | `ChucNangCoTheGameFragment` |
| 44 | `tunhien_list_vongdoiconnguoi` | vòng đời con người | Human Life Cycle | D |  | `VongDoiConNguoiGameFragment` |
| 45 | `tunhien_list_khoiluongdongvat` | khối lượng động vật | Animal Weight | C |  | `KhoiLuongDongVatGameFragment` |
| 46 | `tunhien_list_dauchandongvat` | dấu chân động vật | Animal Footprints | C |  | `DauChanDongVatGameFragment` |
| 47 | `tunhien_list_dongvatbay` | động vật bay | Flying Animals | C |  | `DongVatBayGameFragment` |
| 48 | `tunhien_list_vitraicay` | vị trái cây | Fruit Tastes | C |  | `ViTraiCayGameFragment` |
| 49 | `tunhien_list_hattraicay` | hạt trái cây | Fruit Seeds | C |  | `HatTraiCayGameFragment` |
| 50 | `tunhien_list_sungdongvat` | sừng động vật | Horned Animals | C |  | `SungDongVatGameFragment` |
| 51 | `tunhien_list_dongvatsinhsan` | động vật sinh sản | Animal Reproduction | C |  | `DongVatSinhSanGameFragment` |
| 52 | `tunhien_list_demchandongvat` | đếm chân động vật | Count Animal Legs | C |  | `ChanDongVatGameFragment` |
| 53 | `tunhien_list_dongvattreocay` | động vật trèo cây | Climbing Animals | C |  | `DongVatTreoCayGameFragment` |

## Tập đọc

Category `tapdoc`. 1 bài, 0 học thử. File triển khai: `content/tapdoc/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `tapdoc_list_main` | Bảng chữ cái | Vietnamese alphabet | C |  | `hub` |

## Tập viết

Category `tapviet`. 5 bài, 0 học thử. File triển khai: `content/tapviet/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `tapvietchuthuong_list_main` | Tập viết chữ thường tiếng Việt | Vietnamese uppercase writing | C |  | `hub` |
| 2 | `tapvietchuhoa_list_main` | Tập viết chữ hoa tiếng Việt | Vietnamese lowercase writing | C |  | `hub` |
| 3 | `tapvietchuhoa2_list_main` | Tập viết chữ hoa tiếng Việt kiểu 2 | Vietnamese lowercase writing style 2 | C |  | `hub` |
| 4 | `tapvietso_list_main` | Tập viết chữ hoa tiếng Việt kiểu 1 | Vietnamese lowercase writing style 1 | C |  | `hub` |
| 5 | `tapvietso2_list_main` | Tập viết chữ hoa tiếng Việt kiểu 2 | Vietnamese lowercase writing style 2 | C |  | `hub` |

## Đánh vần

Category `danhvan`. 1 bài, 0 học thử. File triển khai: `content/danhvan/lessons.json`.

| # | id | Tên | EN | Độ khó | Học thử | Màn hình |
|---:|---|---|---|:---:|:---:|---|
| 1 | `ngonngu_tientieuhoc_danhvan` | Đánh vần | rhyming | C |  | `hub` |
