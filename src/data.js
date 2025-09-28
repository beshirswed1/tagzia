    // بروتين — 16 عنصر (مرتّبة من الأعلى للأسفل حسب غرام البروتين/100غ)
    export const proteins = [
    { name: "فول الصويا", image: "https://static.webteb.net/images/content/tbl_articles_article_36505_385989d6ff8-e487-4612-acc5-45317c7244ea.jpg", desc: "محتوى البروتين: 36 غ/100غ. فوائد: بروتين نباتي كامل قد يساعد في بناء العضلات والمغذيات." },
    { name: "بذور القنب (مقشّرة)", image: "https://s.alicdn.com/@sc04/kf/A543e7c3fb86147e9943cb6b6719c7c60Y/Hiigh-Quality-OEM-Packaging-Bulk-Hulled-Hemp-Kernel-Shelled-Organic-Hemp-Seeds.jpeg_300x300.jpg", desc: "محتوى البروتين: 32 غ/100غ. فوائد: مصدر نباتي غني بالأحماض الدهنية أوميغا وقد يساعد في تكميل البروتين النباتي." },
    { name: "بذور اليقطين (مقشّرة، مجففة)", image: "https://image.made-in-china.com/2f0j00qlBbefUIhkoD/Wholesale-Chinese-Top-Grade-Dried-Pumpkin-Seed-Kernels.webp", desc: "محتوى البروتين: 30 غ/100غ. فوائد: تحتوي على زنك ومغنيسيوم وقد تساهم في صحة المناعة والعضلات." },
    { name: "فول سوداني (خام)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuVCgVecGe3eJ9BF4_nBqAfY65VFUgLkZfBQ&s", desc: "محتوى البروتين: 26 غ/100غ. فوائد: مصدر جيد للطاقة والبروتين قد يساعد في الشعور بالشبع." },
    { name: "لحم بقري قليل الدهن (خام)", image: "https://cdn.mafrservices.com/sys-master-root/h80/h28/63026593234974/606878_main.jpg", desc: "محتوى البروتين: 26 غ/100غ. فوائد: مصدر بروتين حيواني وغني بالحديد والفيتامينات B؛ قد يساعد في تكوين الدم والعضلات." },
    { name: "عدس مجفف", image: "https://cdn.salla.sa/OlKoD/9qkc4f6MppRdyx1iYIzrwUqjtXAJz1QtJrRryK5Q.jpg", desc: "محتوى البروتين: 25 غ/100غ. فوائد: مصدر نباتي غني بالألياف والبروتين قد يساعد في صحة الأمعاء والشبع." },
    { name: "دجاج عضوي", image: "https://cdn.salla.sa/vXxRbz/pcrpU57W4Sxj0rXqWwFcZnykhmw3T2QNj84GAyym.png", desc: "محتوى البروتين: 25 غ/100غ. فوائد: بروتين حلال عالي الجودة يساعد في بناء العضلات." },
    { name: "تونة طازجة (خام)", image: "https://cdn.mafrservices.com/pim-content/UAE/media/product/2140808/1755074949/2140808_main.jpg?im=Resize=480", desc: "محتوى البروتين: 24 غ/100غ. فوائد: مصدر بروتين عالي وجودة أحماض أوميغا-3؛ قد يساهم في صحة القلب." },
    { name: "جمبري (روّب/خام)", image: "https://png.pngtree.com/png-clipart/20210905/original/pngtree-gourmet-prawn-ice-shrimp-png-image_6698081.jpg", desc: "محتوى البروتين: 24 غ/100غ. فوائد: بروتين منخفض الدهون قد يساعد في النظام الغذائي قليل السعرات." },
    { name: "صدر ديك رومي (خام، بدون جلد)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSky9GORax9BwLkOHBiE1YIoeyb7R6JXodDPw&s", desc: "محتوى البروتين: 24 غ/100غ. فوائد: بروتين حيواني قليل الدهون قد يساعد في بناء العضلات." },
    { name: "صدر دجاج (خام، بدون جلد)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9scx_bm8p_aw-beb-fSMG_BIsv5cFYgGkLA&s", desc: "محتوى البروتين: 23 غ/100غ. فوائد: مصدر بروتين شائع قليل الدهون عند إزالة الجلد، مناسب لبرامج فقدان الوزن." },
    { name: "لوز (خام)", image: "https://adetco.net/wp-content/uploads/2020/01/rawAlmonds.jpg", desc: "محتوى البروتين: 21 غ/100غ. فوائد: يحتوي على دهون غير مشبعة وفيتامينE وقد يساعد في صحة القلب والشبع." },
    { name: "سلمون (خام، شريحة)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0DYMdj6mvtz6ylpYBsrmDBUfZ_EXBmAieeg&s", desc: "محتوى البروتين: 20 غ/100غ. فوائد: غني بأوميغا-3 وقد يساعد في صحة القلب والدماغ." },
    { name: "تمبي (مخمّر من فول الصويا)", image: "https://alfamartfoodstuff.com/cdn/shop/files/rawtempehtraditionalwoodenplateunsliced.jpg?v=1734100655", desc: "محتوى البروتين: 19 غ/100غ. فوائد: بروتين نباتي متخمّر قد يساعد على الهضم ويعطي بكتيريا نافعة." },
    { name: "حمص مجفف", image: "https://moroccangoods.shop/cdn/shop/products/image.png?v=1702647345", desc: "محتوى البروتين: 19 غ/100غ. فوائد: غني بالألياف والبروتين النباتي وقد يساعد في تنظيم السكر والشبع." },
    { name: "بيض كامل (خام)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYDPVMXqcq-XLjM3zbLGJ2mqcxucjMs9k4_A&s", desc: "محتوى البروتين: 13 غ/100غ. فوائد: مصدر بروتين كامل وسهل الامتصاص وقد يساعد في البناء العضلي والتعافي." },
    ];

    // دهون — 16 عنصر
    export const fats = [
    { name: "زيت الزيتون (بكر)", image: "https://static.webteb.net/images/content/tbl_articles_article_15262_741385bea73-21c2-45fd-9ab9-3050dd6d2f3f.jpg", desc: "محتوى الدهون: 100 غ/100غ. فوائد: غني بالأحماض الدهنية الأحادية غير المشبعة وقد يساهم في صحة القلب." },
    { name: "زيت جوز الهند", image: "https://cnn-arabic-images.cnn.io/cloudinary/image/upload/w_1542,c_scale,q_auto/cnnarabic/2017/08/18/images/90645.jpg", desc: "محتوى الدهون: 100 غ/100غ. فوائد: مصدر دهون مشبعة قد يُستخدم للطهي." },
    { name: "زيت الكانولا", image: "https://static.webteb.net/images/content/tbl_articles_article_20760_24292052380-ad56-4779-8d48-7410009541d5.jpg", desc: "محتوى الدهون: 100 غ/100غ. فوائد: يحتوي على دهون غير مشبعة ويستخدم كبديل للطهي." },
    { name: "زيت الأفوكادو", image: "https://static.webteb.net/images/content/tbl_articles_article_27968_69965120e47-bdc8-46ad-9953-5ac49abe536b.jpg", desc: "محتوى الدهون: 100 غ/100غ. فوائد: غني بالدهون غير المشبعة وقد يساهم في صحة القلب." },
    { name: "زيت السمسم", image: "https://cdn.altibbi.com/cdn/cache/1000x500/image/2022/02/14/a54f8045c5b879588efdbcc2854e7153.webp", desc: "محتوى الدهون: 100 غ/100غ. فوائد: نكهة قوية ويحتوي على دهون مفيدة." },
    { name: "زيت عباد الشمس", image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Sunflower_oil_and_sunflower.jpg", desc: "محتوى الدهون: 100 غ/100غ. فوائد: دهون متعددة غير مشبعة وتستخدم على نطاق واسع." },
    { name: "زبدة (حيوانية)", image: "https://static.aljamila.com/styles/640x426/public/2022-07/4721071-564435835.jpeg?h=b69e0e0e", desc: "محتوى الدهون: 81 غ/100غ. فوائد: نكهة وكثافة للطهي والخبز." },
    { name: "ماكاديميا (مكسرات)", image: "https://cdn.prod.website-files.com/614b13047adcea662f94ef45/63175b248063b479d4235582_R7hL3adbNASskqELD4JQddZn6JV0jVj55JMRZdpMUMGa2r6SQFlu9uVjukHsYUbl1QGyGFz-EhHLG97BDvFmW0RgNY3HCKgIGWVOlpm2lb_Ope46plhrfq0dkw5YQJjgxcc5mZeppia3q_qtZREql1hZXP60qzOGmCu-OE-ymWcT9e5KCAZ0j0-3TA.png", desc: "محتوى الدهون: 76 غ/100غ. فوائد: دهون أحادية قد تساهم في صحة القلب عند الاعتدال." },
    { name: "جوز البقان", image: "https://kms.sohati.com/Images/998x749xo/shutterstock_377464108.jpg", desc: "محتوى الدهون: 72 غ/100غ. فوائد: دهون غير مشبعة ومضادات أكسدة قد تساعد في الصحة العامة." },
    { name: "جوز", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/1200px-Walnuts_-_whole_and_open_with_halved_kernel.jpg", desc: "محتوى الدهون: 65 غ/100غ. فوائد: غني بأحماض أوميغا-3 النباتية وقد يساهم في صحة الدماغ." },
    { name: "بذور دوار الشمس (مقشّرة)", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTcL6fkzaFDcyvZOyupS7Xxp8E8hyB18bksQ&s", desc: "محتوى الدهون: 51 غ/100غ. فوائد: مصدر فيتامينE ومغذيات دقيقة قد تساهم في صحة الجلد." },
    { name: "فول سوداني (خام)", image: "https://m.media-amazon.com/images/I/619NuF9XVqL._UF894,1000_QL80_.jpg", desc: "محتوى الدهون: 49 غ/100غ. فوائد: دهون مفيدة وبروتين؛ قد يساعد في الشبع." },
    { name: "لوز (خام)", image: "https://adetco.net/wp-content/uploads/2020/01/rawAlmonds.jpg", desc: "محتوى الدهون: 49 غ/100غ. فوائد: يحتوي فيتامينE ودهون مفيدة وقد يدعم صحة القلب." },
    { name: "بذور القنب (مقشّرة)", image: "https://www.emaratalyoum.com/polopoly_fs/1.1668883.1663445733!/image/image.jpeg", desc: "محتوى الدهون: 48 غ/100غ. فوائد: أحماض دهنية متوازنة (أوميغا-6/3) وقد تدعم الصحة العامة." },
    { name: "بذور الشيا", image: "https://static.webteb.net/images/content/tbl_articles_article_34972_52933c41b0e-a69f-419f-af8c-d5998a45d88b.jpg", desc: "محتوى الدهون: 31 غ/100غ. فوائد: مصدر أوميغا-3 نباتي وقد يساعد في صحة القلب والهضم." },
    { name: "أفوكادو (ثمرة، نيئة)", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Avocado_Hass_-_single_and_halved.jpg/1200px-Avocado_Hass_-_single_and_halved.jpg", desc: "محتوى الدهون: 15 غ/100غ. فوائد: دهون غير مشبعة مفيدة وقد يساهم في الشبع وصحة القلب." },
    ];

    // كربوهيدرات — 16 عنصر
    export const carbs = [
    { name: "سكر أبيض (سكروز)", image: "https://img.youm7.com/large/20180105074601461.jpg", desc: "محتوى الكربوهيدرات: 100 غ/100غ. فوائد: مصدر طاقة سريع." },
    { name: "زبيب (عنب مجفف)", image: "https://cdn.salla.sa/RPPBx/f2dc4f08-8961-4244-9f5e-e3fd1927f026-1000x1000-E61p17KLg3LleF7VGZxwlLBFBrApxirr3oVi7TTg.jpg", desc: "محتوى الكربوهيدرات: 79 غ/100غ. فوائد: طاقة مركّزة وألياف؛ جيد للوجبات الخفيفة." },
    { name: "أرز أبيض (غير مطبوخ)", image: "https://png.pngtree.com/png-clipart/20250221/original/pngtree-pile-of-uncooked-white-rice-png-image_20487019.png", desc: "محتوى الكربوهيدرات: 78 غ/100غ. فوائد: مصدر نشويات سريع للطاقة." },
    { name: "تمر (مجفف)", image: "https://skystarkw.com/wp-content/uploads/2025/02/177-1.jpg", desc: "محتوى الكربوهيدرات: 75 غ/100غ. فوائد: يحتوي معادن وألياف وقد يساعد في الطاقة السريعة." },
    { name: "دقيق قمح أبيض (طحين)", image: "https://gloriousdishes.com/wp-content/uploads/2021/09/%D8%A7%D9%84%D9%81%D8%B1%D9%82-%D8%A8%D9%8A%D9%86-%D8%A7%D9%84%D8%AF%D9%82%D9%8A%D9%82-%D8%A7%D9%84%D8%A3%D8%A8%D9%8A%D8%B6-%D9%88%D8%AF%D9%82%D9%8A%D9%82-%D8%A7%D9%84%D9%82%D9%85%D8%AD-%D8%A7%D9%84%D9%83%D8%A7%D9%85%D9%84.jpg", desc: "محتوى الكربوهيدرات: 76 غ/100غ. فوائد: مكوّن أساسي في الخبز والمعجنات." },
    { name: "مكرونة جافة (قمح)", image: "https://m.media-amazon.com/images/I/81WPE36tVFL._UF1000,1000_QL80_.jpg", desc: "محتوى الكربوهيدرات: 75 غ/100غ. فوائد: مصدر نشويات مناسب للطاقة قبل التمرين." },
    { name: "دقيق الذرة (ذرة مجففة)", image: "https://modo3.com/thumbs/fit630x300/30578/1635756810/%D9%85%D8%A7_%D9%87%D9%88_%D8%AF%D9%82%D9%8A%D9%82_%D8%A7%D9%84%D8%B0%D8%B1%D8%A9.jpg", desc: "محتوى الكربوهيدرات: 73 غ/100غ. فوائد: نشويات وكربوهيدرات للطهي والخبز." },
    { name: "شوفان (حبوب جافة)", image: "https://cdn.altibbi.com/cdn/cache/1000x500/image/2021/09/13/616345f12e4d165f047521a9145fae7c.jpg.webp", desc: "محتوى الكربوهيدرات: 66 غ/100غ. فوائد: يحتوي أليافاً مفيدة وقد يساعد في خفض الكوليسترول والشبع." },
    { name: "عسل (سائل)", image: "https://vid.alarabiya.net/images/2018/09/14/888b0ba9-e6f5-4e28-b159-d3c9e7e549e0/888b0ba9-e6f5-4e28-b159-d3c9e7e549e0.jpg?crop=1:1&width=1000", desc: "محتوى الكربوهيدرات: 82 غ/100غ. فوائد: مصدر طاقة سريع ونكهة طبيعية." },
    { name: "دقيق الذرة الصفراء", image: "https://cdn.salla.sa/qeAVA/3v6p4gcj7r1HgUryCRw4xO7VGhSWMhWr6u6WRzaO.jpg", desc: "محتوى الكربوهيدرات: 74 غ/100غ. فوائد: مصدر نشويات؛ يُستخدم في الخبز والوجبات." },
    { name: "خبز أبيض", image: "https://cdn.salla.sa/GYNEpb/e1d4a27b-06eb-4ded-81fc-fb7c84bd3f0b-1000x1000-IU8eY3T5gPAtKTwda07DtJrwNlUzcp28jCBPbYQV.jpg", desc: "محتوى الكربوهيدرات: 49 غ/100غ. فوائد: سهل الهضم وملائم للوجبات السريعة." },
    { name: "موز (نيء)", image: "https://static.webteb.net/images/content/tbl_articles_article_25149_67649cacb0f-99d0-4ab7-abf2-0b1ab45b0547.jpg", desc: "محتوى الكربوهيدرات: 23 غ/100غ. فوائد: يحتوي بوتاسيوم وألياف بسيطة وقد يساعد في التعافي بعد التمرين." },
    { name: "بطاطا (نيئة)", image: "https://media.gemini.media/img/Original/2021/7/8/2021_7_8_17_43_25_516.jpg", desc: "محتوى الكربوهيدرات: 17 غ/100غ. فوائد: مصدر نشويات وخضار متعدد الاستخدامات." },
    { name: "شعير (حبوب جافة)", image: "https://img.youm7.com/large/201911140939353935.jpg", desc: "محتوى الكربوهيدرات: 73 غ/100غ. فوائد: غني بالألياف قد يساعد في صحة الأمعاء وخفض الكوليسترول." },
    { name: "أرز بني (غير مطبوخ)", image: "https://i.ytimg.com/vi/wUBTEgYvQrE/sddefault.jpg", desc: "محتوى الكربوهيدرات: 77 غ/100غ. فوائد: يحتوي على ألياف ومعادن أكثر من الأرز الأبيض وقد يساعد في الشبع." },
    { name: "تمر هندي/مشروب مركز", image: "https://static.webteb.net/images/content/tbl_articles_article_29222_321edcfe437-3628-4e5e-b460-50c39ce27d9f.jpg", desc: "محتوى الكربوهيدرات: 62 غ/100غ. فوائد: غني بنكهات وألياف وقد يساعد في الهضم." },
    ];
