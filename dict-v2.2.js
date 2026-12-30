const DICTIONARY_ENTRIES = [
    {
        "code":  "0",
        "meaning":  "Не",
        "az":  "Deyil",
        "tr":  "Değil",
        "en":  "Not",
        "es":  "No",
        "class":  "0",
        "notes":  "Отрицание перед любым кодом"
    },
    {
        "code":  "00",
        "meaning":  "Абсолютное да",
        "az":  "Mütləq bəli",
        "tr":  "Kesinlikle evet",
        "en":  "Absolute yes",
        "es":  "Sí absoluto",
        "class":  "0",
        "notes":  "Системное подтверждение"
    },
    {
        "code":  "000",
        "meaning":  "Имя собственное",
        "az":  "Xüsusi ad",
        "tr":  "Özel isim",
        "en":  "Proper name",
        "es":  "Nombre propio",
        "class":  "0",
        "notes":  "Маркер границ имени или термина"
    },
    {
        "code":  "1",
        "meaning":  "Я",
        "az":  "Mən",
        "tr":  "Ben",
        "en":  "I",
        "es":  "Yo",
        "class":  "0",
        "notes":  "Местоимение (единственное число)"
    },
    {
        "code":  "2",
        "meaning":  "Ты",
        "az":  "Sən",
        "tr":  "Sen",
        "en":  "You",
        "es":  "Tú",
        "class":  "0",
        "notes":  "Местоимение (единственное число)"
    },
    {
        "code":  "3",
        "meaning":  "Он",
        "az":  "O",
        "tr":  "O",
        "en":  "He",
        "es":  "Él",
        "class":  "0",
        "notes":  "Местоимение (единственное число)"
    },
    {
        "code":  "4",
        "meaning":  "Она",
        "az":  "O",
        "tr":  "O",
        "en":  "She",
        "es":  "Ella",
        "class":  "0",
        "notes":  "Местоимение (единственное число)"
    },
    {
        "code":  "5",
        "meaning":  "Признак",
        "az":  "Əlamət",
        "tr":  "Sıfat",
        "en":  "Attribute",
        "es":  "Atributo",
        "class":  "0",
        "notes":  "Грамматический маркер отымённого прилагательного (5 + Существительное)"
    },
    {
        "code":  "6",
        "meaning":  "Мы",
        "az":  "Biz",
        "tr":  "Biz",
        "en":  "We",
        "es":  "Nosotros",
        "class":  "0",
        "notes":  "Местоимение (множественное число)"
    },
    {
        "code":  "7",
        "meaning":  "Вы",
        "az":  "Siz",
        "tr":  "Siz",
        "en":  "You",
        "es":  "Ustedes",
        "class":  "0",
        "notes":  "Местоимение (множественное число)"
    },
    {
        "code":  "8",
        "meaning":  "Они",
        "az":  "Onlar",
        "tr":  "Onlar",
        "en":  "They",
        "es":  "Ellos",
        "class":  "0",
        "notes":  "Местоимение (множественное число)"
    },
    {
        "code":  "9",
        "meaning":  "Все",
        "az":  "Hamı",
        "tr":  "Herkes",
        "en":  "Everyone",
        "es":  "Todos",
        "class":  "0",
        "notes":  "Местоимение (множественное число)"
    },
    {
        "code":  "01",
        "meaning":  "Мой",
        "az":  "Mənim",
        "tr":  "Benim",
        "en":  "My",
        "es":  "Mi",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "02",
        "meaning":  "Твой",
        "az":  "Sənin",
        "tr":  "Senin",
        "en":  "Your",
        "es":  "Tu",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "03",
        "meaning":  "Его",
        "az":  "Onun",
        "tr":  "Onun",
        "en":  "His",
        "es":  "Su",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "04",
        "meaning":  "Её",
        "az":  "Onun",
        "tr":  "Onun",
        "en":  "Her",
        "es":  "Su",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "06",
        "meaning":  "Наш",
        "az":  "Bizim",
        "tr":  "Bizim",
        "en":  "Our",
        "es":  "Nuestro",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "07",
        "meaning":  "Ваш",
        "az":  "Sizin",
        "tr":  "Sizin",
        "en":  "Your",
        "es":  "Su",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "08",
        "meaning":  "Их",
        "az":  "Onların",
        "tr":  "Onların",
        "en":  "Their",
        "es":  "Su",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "09",
        "meaning":  "Общий",
        "az":  "Ümumi",
        "tr":  "Ortak",
        "en":  "Common",
        "es":  "Común",
        "class":  "0",
        "notes":  "Притяжательное местоимение"
    },
    {
        "code":  "10",
        "meaning":  "Привет",
        "az":  "Salam",
        "tr":  "Merhaba",
        "en":  "Hello",
        "es":  "Hola",
        "class":  "1",
        "notes":  "Базовое приветствие"
    },
    {
        "code":  "11",
        "meaning":  "Да",
        "az":  "Bəli",
        "tr":  "Evet",
        "en":  "Yes",
        "es":  "Sí",
        "class":  "1",
        "notes":  "Согласие"
    },
    {
        "code":  "12",
        "meaning":  "Спасибо",
        "az":  "Təşəkkür edirəm",
        "tr":  "Teşekkürler",
        "en":  "Thank you",
        "es":  "Gracias",
        "class":  "1",
        "notes":  "Благодарность"
    },
    {
        "code":  "13",
        "meaning":  "Нет",
        "az":  "Xeyr",
        "tr":  "Hayır",
        "en":  "No",
        "es":  "No",
        "class":  "1",
        "notes":  "Отказ"
    },
    {
        "code":  "14",
        "meaning":  "Извини",
        "az":  "Bağışla",
        "tr":  "Özür dilerim",
        "en":  "Sorry",
        "es":  "Perdón",
        "class":  "1",
        "notes":  "Извинение"
    },
    {
        "code":  "15",
        "meaning":  "Пожалуйста",
        "az":  "Zəhmət olmasa",
        "tr":  "Lütfen",
        "en":  "Please",
        "es":  "Por favor",
        "class":  "1",
        "notes":  "Вежливая просьба"
    },
    {
        "code":  "16",
        "meaning":  "Помогите",
        "az":  "Kömək edin",
        "tr":  "Yardım edin",
        "en":  "Help",
        "es":  "Ayuda",
        "class":  "1",
        "notes":  "Тревога (SOS)"
    },
    {
        "code":  "17",
        "meaning":  "Внимание",
        "az":  "Diqqət",
        "tr":  "Dikkat",
        "en":  "Attention",
        "es":  "Atención",
        "class":  "1",
        "notes":  "Привлечение внимания"
    },
    {
        "code":  "18",
        "meaning":  "Ладно",
        "az":  "Yaxşı",
        "tr":  "Tamam",
        "en":  "Okay",
        "es":  "Vale",
        "class":  "1",
        "notes":  "Договорённость"
    },
    {
        "code":  "19",
        "meaning":  "Пока",
        "az":  "Hələlik",
        "tr":  "Hoşça kal",
        "en":  "Bye",
        "es":  "Adiós",
        "class":  "1",
        "notes":  "Прощание"
    },
    {
        "code":  "100",
        "meaning":  "Добро пожаловать",
        "az":  "Xoş gəlmisiniz",
        "tr":  "Hoş geldiniz",
        "en":  "Welcome",
        "es":  "Bienvenido",
        "class":  "1",
        "notes":  "Круглый якорь этикета"
    },
    {
        "code":  "101",
        "meaning":  "Что",
        "az":  "Nə",
        "tr":  "Ne",
        "en":  "What",
        "es":  "Qué",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "102",
        "meaning":  "Кто",
        "az":  "Kim",
        "tr":  "Kim",
        "en":  "Who",
        "es":  "Quién",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "103",
        "meaning":  "Где",
        "az":  "Harada",
        "tr":  "Nerede",
        "en":  "Where",
        "es":  "Dónde",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "104",
        "meaning":  "Когда",
        "az":  "Nə vaxt",
        "tr":  "Ne zaman",
        "en":  "When",
        "es":  "Cuándo",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "105",
        "meaning":  "Как",
        "az":  "Necə",
        "tr":  "Nasıl",
        "en":  "How",
        "es":  "Cómo",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "106",
        "meaning":  "Доброе утро",
        "az":  "Sabahınız xeyir",
        "tr":  "Günaydın",
        "en":  "Good morning",
        "es":  "Buenos días",
        "class":  "1",
        "notes":  "Мнемоника 06:00 утра"
    },
    {
        "code":  "107",
        "meaning":  "Почему",
        "az":  "Niyə",
        "tr":  "Neden",
        "en":  "Why",
        "es":  "Por qué",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "108",
        "meaning":  "Зачем",
        "az":  "Nə üçün",
        "tr":  "Niçin",
        "en":  "What for",
        "es":  "Para qué",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "109",
        "meaning":  "Куда",
        "az":  "Haraya",
        "tr":  "Nereye",
        "en":  "Where to",
        "es":  "Adónde",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "1000",
        "meaning":  "Откуда",
        "az":  "Haradan",
        "tr":  "Nereden",
        "en":  "Where from",
        "es":  "De dónde",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "1001",
        "meaning":  "Сколько",
        "az":  "Nə qədər",
        "tr":  "Ne kadar",
        "en":  "How much",
        "es":  "Cuánto",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "1002",
        "meaning":  "Который",
        "az":  "Hansı",
        "tr":  "Hangi",
        "en":  "Which",
        "es":  "Cuál",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "1003",
        "meaning":  "Чей",
        "az":  "Kimin",
        "tr":  "Kimin",
        "en":  "Whose",
        "es":  "De quién",
        "class":  "1",
        "notes":  "Вопросительное слово"
    },
    {
        "code":  "1004",
        "meaning":  "Спрашиваю",
        "az":  "Soruşuram",
        "tr":  "Soruyorum",
        "en":  "I ask",
        "es":  "Pregunto",
        "class":  "1",
        "notes":  "Речевой маркер вопроса"
    },
    {
        "code":  "1012",
        "meaning":  "Спокойной ночи",
        "az":  "Gecəniz xeyrə qalsın",
        "tr":  "İyi geceler",
        "en":  "Good night",
        "es":  "Buenas noches",
        "class":  "1",
        "notes":  "Мнемоника 12:00 ночи"
    },
    {
        "code":  "110",
        "meaning":  "Надо",
        "az":  "Lazımdır",
        "tr":  "Lazım",
        "en":  "Need",
        "es":  "Necesario",
        "class":  "1",
        "notes":  "Круглый якорь модальности"
    },
    {
        "code":  "111",
        "meaning":  "Приятно познакомиться",
        "az":  "Tanış olmağımıza şadam",
        "tr":  "Tanıştığımıza memnun oldum",
        "en":  "Nice to meet you",
        "es":  "Mucho gusto",
        "class":  "1",
        "notes":  "Этикет"
    },
    {
        "code":  "112",
        "meaning":  "Удачи",
        "az":  "Uğurlar",
        "tr":  "İyi şanslar",
        "en":  "Good luck",
        "es":  "Buena suerte",
        "class":  "1",
        "notes":  "Пожелание"
    },
    {
        "code":  "113",
        "meaning":  "Поздравляю",
        "az":  "Təbrik edirəm",
        "tr":  "Tebrik ederim",
        "en":  "Congratulations",
        "es":  "Felicidades",
        "class":  "1",
        "notes":  "Пожелание"
    },
    {
        "code":  "114",
        "meaning":  "Приятного аппетита",
        "az":  "Nuş olsun",
        "tr":  "Afiyet olsun",
        "en":  "Enjoy your meal",
        "es":  "Buen provecho",
        "class":  "1",
        "notes":  "Пожелание"
    },
    {
        "code":  "115",
        "meaning":  "Береги себя",
        "az":  "Özünü qoru",
        "tr":  "Kendine iyi bak",
        "en":  "Take care",
        "es":  "Cuídate",
        "class":  "1",
        "notes":  "Пожелание"
    },
    {
        "code":  "116",
        "meaning":  "Добрый день",
        "az":  "Günortanız xeyir",
        "tr":  "İyi günler",
        "en":  "Good afternoon",
        "es":  "Buenas tardes",
        "class":  "1",
        "notes":  "Приветствие днём"
    },
    {
        "code":  "117",
        "meaning":  "Добрый вечер",
        "az":  "Axşamınız xeyir",
        "tr":  "İyi akşamlar",
        "en":  "Good evening",
        "es":  "Buenas noches",
        "class":  "1",
        "notes":  "Приветствие вечером"
    },
    {
        "code":  "118",
        "meaning":  "Сожалею",
        "az":  "Təəssüf edirəm",
        "tr":  "Üzgünüm",
        "en":  "I regret",
        "es":  "Lo siento",
        "class":  "1",
        "notes":  "Сочувствие"
    },
    {
        "code":  "119",
        "meaning":  "Точка",
        "az":  "Nöqtə",
        "tr":  "Nokta",
        "en":  "Period",
        "es":  "Punto",
        "class":  "1",
        "notes":  "Решено (якорь завершения)"
    },
    {
        "code":  "120",
        "meaning":  "Хватит",
        "az":  "Bəsdir",
        "tr":  "Yeter",
        "en":  "Enough",
        "es":  "Basta",
        "class":  "1",
        "notes":  "Круглый якорь ограничения"
    },
    {
        "code":  "121",
        "meaning":  "Конечно",
        "az":  "Əlbəttə",
        "tr":  "Elbette",
        "en":  "Of course",
        "es":  "Por supuesto",
        "class":  "1",
        "notes":  "Уверенность"
    },
    {
        "code":  "122",
        "meaning":  "Должен",
        "az":  "Borcludur",
        "tr":  "Zorunda",
        "en":  "Must",
        "es":  "Debe",
        "class":  "1",
        "notes":  "Обязанность"
    },
    {
        "code":  "123",
        "meaning":  "Нельзя",
        "az":  "Olmaz",
        "tr":  "Yasak",
        "en":  "Forbidden",
        "es":  "Prohibido",
        "class":  "1",
        "notes":  "Запрет"
    },
    {
        "code":  "124",
        "meaning":  "Можно",
        "az":  "Olar",
        "tr":  "Olur",
        "en":  "Allowed",
        "es":  "Permitido",
        "class":  "1",
        "notes":  "Разрешение"
    },
    {
        "code":  "125",
        "meaning":  "Пусть",
        "az":  "Qoy",
        "tr":  "Olsun",
        "en":  "Let",
        "es":  "Que",
        "class":  "1",
        "notes":  "Допущение"
    },
    {
        "code":  "126",
        "meaning":  "Отмена",
        "az":  "Ləğv",
        "tr":  "İptal",
        "en":  "Cancel",
        "es":  "Cancelar",
        "class":  "1",
        "notes":  "Аннулирование"
    },
    {
        "code":  "127",
        "meaning":  "Против",
        "az":  "Əleyhinə",
        "tr":  "Karşı",
        "en":  "Against",
        "es":  "En contra",
        "class":  "1",
        "notes":  "Несогласие (0 127 = За)"
    },
    {
        "code":  "128",
        "meaning":  "Бесполезно",
        "az":  "Mənasızdır",
        "tr":  "Faydasız",
        "en":  "Useless",
        "es":  "Inútil",
        "class":  "1",
        "notes":  "Отсутствие смысла"
    },
    {
        "code":  "129",
        "meaning":  "Возможно",
        "az":  "Ola bilsin",
        "tr":  "Mümkün",
        "en":  "Possible",
        "es":  "Posible",
        "class":  "1",
        "notes":  "Вероятность"
    },
    {
        "code":  "130",
        "meaning":  "В чём дело",
        "az":  "Nə olub",
        "tr":  "Ne oldu",
        "en":  "What is the matter",
        "es":  "Qué pasa",
        "class":  "1",
        "notes":  "Круглый якорь диалога"
    },
    {
        "code":  "131",
        "meaning":  "Понятно",
        "az":  "Aydındır",
        "tr":  "Anlaşıldı",
        "en":  "Understood",
        "es":  "Entendido",
        "class":  "1",
        "notes":  "Подтверждение понимания"
    },
    {
        "code":  "132",
        "meaning":  "Принято",
        "az":  "Qəbul edildi",
        "tr":  "Kabul edildi",
        "en":  "Accepted",
        "es":  "Aceptado",
        "class":  "1",
        "notes":  "Подтверждение получения"
    },
    {
        "code":  "133",
        "meaning":  "Минутку",
        "az":  "Bir dəqiqə",
        "tr":  "Bir dakika",
        "en":  "One minute",
        "es":  "Un minuto",
        "class":  "1",
        "notes":  "Пауза в разговоре"
    },
    {
        "code":  "134",
        "meaning":  "Онлайн",
        "az":  "Onlayn",
        "tr":  "Çevrimiçi",
        "en":  "Online",
        "es":  "En línea",
        "class":  "1",
        "notes":  "В сети"
    },
    {
        "code":  "135",
        "meaning":  "Офлайн",
        "az":  "Oflayn",
        "tr":  "Çevrimdışı",
        "en":  "Offline",
        "es":  "Desconectado",
        "class":  "1",
        "notes":  "Не в сети"
    },
    {
        "code":  "136",
        "meaning":  "Свободен",
        "az":  "Boşdur",
        "tr":  "Müsait",
        "en":  "Free",
        "es":  "Libre",
        "class":  "1",
        "notes":  "Статус (0 136 = Занят)"
    },
    {
        "code":  "140",
        "meaning":  "Осторожно",
        "az":  "Ehtiyatlı olun",
        "tr":  "Dikkatli ol",
        "en":  "Careful",
        "es":  "Cuidado",
        "class":  "1",
        "notes":  "Круглый якорь безопасности"
    },
    {
        "code":  "141",
        "meaning":  "Опасность",
        "az":  "Təhlükə",
        "tr":  "Tehlike",
        "en":  "Danger",
        "es":  "Peligro",
        "class":  "1",
        "notes":  "Предупреждение"
    },
    {
        "code":  "142",
        "meaning":  "Стоп",
        "az":  "Dayan",
        "tr":  "Dur",
        "en":  "Stop",
        "es":  "Alto",
        "class":  "1",
        "notes":  "Остановка"
    },
    {
        "code":  "143",
        "meaning":  "Пожар",
        "az":  "Yanğın",
        "tr":  "Yangın",
        "en":  "Fire",
        "es":  "Incendio",
        "class":  "1",
        "notes":  "ЧС"
    },
    {
        "code":  "144",
        "meaning":  "Авария",
        "az":  "Qəza",
        "tr":  "Kaza",
        "en":  "Accident",
        "es":  "Accidente",
        "class":  "1",
        "notes":  "ЧС"
    },
    {
        "code":  "145",
        "meaning":  "Ой",
        "az":  "Oy",
        "tr":  "Eyvah",
        "en":  "Oops",
        "es":  "Uy",
        "class":  "1",
        "notes":  "Неожиданность"
    },
    {
        "code":  "146",
        "meaning":  "Жаль",
        "az":  "Heyif",
        "tr":  "Yazık",
        "en":  "Pity",
        "es":  "Lástima",
        "class":  "1",
        "notes":  "Сожаление"
    },
    {
        "code":  "147",
        "meaning":  "Слава богу",
        "az":  "Allaha şükür",
        "tr":  "Çok şükür",
        "en":  "Thank goodness",
        "es":  "Gracias a Dios",
        "class":  "1",
        "notes":  "Облегчение"
    },
    {
        "code":  "148",
        "meaning":  "Тише",
        "az":  "Sakit",
        "tr":  "Sessiz",
        "en":  "Quiet",
        "es":  "Silencio",
        "class":  "1",
        "notes":  "Просьба о тишине"
    },
    {
        "code":  "149",
        "meaning":  "Ого",
        "az":  "Oho",
        "tr":  "Vay",
        "en":  "Wow",
        "es":  "Vaya",
        "class":  "1",
        "notes":  "Удивление"
    },
    {
        "code":  "1414",
        "meaning":  "Ура",
        "az":  "Ura",
        "tr":  "Yaşasın",
        "en":  "Hurray",
        "es":  "Hurra",
        "class":  "1",
        "notes":  "Зеркальный радостный якорь"
    },
    {
        "code":  "1415",
        "meaning":  "Ужас",
        "az":  "Dəhşət",
        "tr":  "Dehşet",
        "en":  "Horror",
        "es":  "Horror",
        "class":  "1",
        "notes":  "Контрастный якорь"
    },
    {
        "code":  "150",
        "meaning":  "Не за что",
        "az":  "Dəyməz",
        "tr":  "Bir şey değil",
        "en":  "You are welcome",
        "es":  "De nada",
        "class":  "1",
        "notes":  "Круглый якорь ответа на благодарность"
    },
    {
        "code":  "151",
        "meaning":  "Простите",
        "az":  "Üzr istəyirəm",
        "tr":  "Affedersiniz",
        "en":  "Excuse me",
        "es":  "Disculpe",
        "class":  "1",
        "notes":  "Официальное извинение"
    },
    {
        "code":  "152",
        "meaning":  "На здоровье",
        "az":  "Sağlığınıza",
        "tr":  "Afiyet olsun",
        "en":  "To your health",
        "es":  "Salud",
        "class":  "1",
        "notes":  "Ответное пожелание"
    },
    {
        "code":  "160",
        "meaning":  "Давай",
        "az":  "Gəl",
        "tr":  "Hadi",
        "en":  "Come on",
        "es":  "Vamos",
        "class":  "1",
        "notes":  "Круглый якорь побуждения"
    },
    {
        "code":  "161",
        "meaning":  "Например",
        "az":  "Məsələn",
        "tr":  "Örneğin",
        "en":  "For example",
        "es":  "Por ejemplo",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "162",
        "meaning":  "Кстати",
        "az":  "Yeri gəlmişkən",
        "tr":  "Bu arada",
        "en":  "By the way",
        "es":  "Por cierto",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "163",
        "meaning":  "Вообще",
        "az":  "Ümumiyyətlə",
        "tr":  "Genellikle",
        "en":  "In general",
        "es":  "En general",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "164",
        "meaning":  "То есть",
        "az":  "Yəni",
        "tr":  "Yani",
        "en":  "That is",
        "es":  "Es decir",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "165",
        "meaning":  "На самом деле",
        "az":  "Əslində",
        "tr":  "Aslında",
        "en":  "Actually",
        "es":  "En realidad",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "166",
        "meaning":  "Итак",
        "az":  "Beləliklə",
        "tr":  "Öyleyse",
        "en":  "So",
        "es":  "Así que",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "167",
        "meaning":  "Кроме того",
        "az":  "Bundan əlavə",
        "tr":  "Ayrıca",
        "en":  "Moreover",
        "es":  "Además",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "168",
        "meaning":  "Наоборот",
        "az":  "Əksinə",
        "tr":  "Aksine",
        "en":  "On the contrary",
        "es":  "Al contrario",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "169",
        "meaning":  "Кажется",
        "az":  "Deyəsən",
        "tr":  "Galiba",
        "en":  "It seems",
        "es":  "Parece",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "1616",
        "meaning":  "Отойди",
        "az":  "Kənara çəkil",
        "tr":  "Çekil",
        "en":  "Step aside",
        "es":  "Apártate",
        "class":  "1",
        "notes":  "Зеркальный призыв уступить дорогу"
    },
    {
        "code":  "170",
        "meaning":  "Готово",
        "az":  "Hazırdır",
        "tr":  "Hazır",
        "en":  "Ready",
        "es":  "Listo",
        "class":  "1",
        "notes":  "Круглый якорь статуса завершения"
    },
    {
        "code":  "171",
        "meaning":  "К сожалению",
        "az":  "Təəssüf ki",
        "tr":  "Maalesef",
        "en":  "Unfortunately",
        "es":  "Lamentablemente",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "172",
        "meaning":  "К счастью",
        "az":  "Xoşbəxtlikdən",
        "tr":  "Neyse ki",
        "en":  "Fortunately",
        "es":  "Afortunadamente",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "173",
        "meaning":  "Вероятно",
        "az":  "Ehtimal ki",
        "tr":  "Muhtemelen",
        "en":  "Probably",
        "es":  "Probablemente",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "174",
        "meaning":  "Разумеется",
        "az":  "Əlbəttə ki",
        "tr":  "Tabii ki",
        "en":  "Naturally",
        "es":  "Naturalmente",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "175",
        "meaning":  "Честно говоря",
        "az":  "Düzünü desəm",
        "tr":  "Dürüst olmak gerekirse",
        "en":  "Honestly",
        "es":  "Honestamente",
        "class":  "1",
        "notes":  "Вводное слово"
    },
    {
        "code":  "180",
        "meaning":  "Короче",
        "az":  "Qısası",
        "tr":  "Kısacası",
        "en":  "In short",
        "es":  "En resumen",
        "class":  "1",
        "notes":  "Круглый якорь разговорного итога"
    },
    {
        "code":  "181",
        "meaning":  "Такой",
        "az":  "Belə",
        "tr":  "Böyle",
        "en":  "Such",
        "es":  "Tal",
        "class":  "1",
        "notes":  "Указательный определитель"
    },
    {
        "code":  "182",
        "meaning":  "Кто-то",
        "az":  "Kimsə",
        "tr":  "Birisi",
        "en":  "Someone",
        "es":  "Alguien",
        "class":  "1",
        "notes":  "Неопределённое местоимение"
    },
    {
        "code":  "183",
        "meaning":  "Что-то",
        "az":  "Nəsə",
        "tr":  "Bir şey",
        "en":  "Something",
        "es":  "Algo",
        "class":  "1",
        "notes":  "Неопределённое местоимение"
    },
    {
        "code":  "184",
        "meaning":  "Каждый",
        "az":  "Hər kəs",
        "tr":  "Herkes",
        "en":  "Every",
        "es":  "Cada",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "185",
        "meaning":  "Любой",
        "az":  "İstənilən",
        "tr":  "Herhangi",
        "en":  "Any",
        "es":  "Cualquier",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "186",
        "meaning":  "Другой",
        "az":  "Başqa",
        "tr":  "Diğer",
        "en":  "Other",
        "es":  "Otro",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "187",
        "meaning":  "Чужой",
        "az":  "Yad",
        "tr":  "Yabancı",
        "en":  "Alien",
        "es":  "Ajeno",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "188",
        "meaning":  "Свой",
        "az":  "Öz",
        "tr":  "Kendi",
        "en":  "Own",
        "es":  "Propio",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "189",
        "meaning":  "Оба",
        "az":  "Hər ikisi",
        "tr":  "İkisi de",
        "en":  "Both",
        "es":  "Ambos",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "190",
        "meaning":  "Никто",
        "az":  "Heç kim",
        "tr":  "Hiç kimse",
        "en":  "Nobody",
        "es":  "Nadie",
        "class":  "1",
        "notes":  "Круглый якорь отрицания лица"
    },
    {
        "code":  "191",
        "meaning":  "Ничто",
        "az":  "Heç nə",
        "tr":  "Hiçbir şey",
        "en":  "Nothing",
        "es":  "Nada",
        "class":  "1",
        "notes":  "Отрицание предмета"
    },
    {
        "code":  "192",
        "meaning":  "Остальной",
        "az":  "Qalan",
        "tr":  "Kalan",
        "en":  "Remaining",
        "es":  "Restante",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "193",
        "meaning":  "Некоторый",
        "az":  "Bəzi",
        "tr":  "Bazı",
        "en":  "Some",
        "es":  "Algún",
        "class":  "1",
        "notes":  "Определитель"
    },
    {
        "code":  "194",
        "meaning":  "Взаимно",
        "az":  "Qarşılıqlı",
        "tr":  "Karşılıklı",
        "en":  "Mutually",
        "es":  "Mutuamente",
        "class":  "1",
        "notes":  "Взаимность"
    },
    {
        "code":  "1919",
        "meaning":  "Сам",
        "az":  "Özü",
        "tr":  "Kendisi",
        "en":  "Self",
        "es":  "Mismo",
        "class":  "1",
        "notes":  "Зеркальный определитель"
    },
    {
        "code":  "20",
        "meaning":  "Делать",
        "az":  "Etmək",
        "tr":  "Yapmak",
        "en":  "Do",
        "es":  "Hacer",
        "class":  "2",
        "notes":  "Топ-10 и связка 20 + Существительное"
    },
    {
        "code":  "21",
        "meaning":  "Есть",
        "az":  "Yemək",
        "tr":  "Yemek",
        "en":  "Eat",
        "es":  "Comer",
        "class":  "2",
        "notes":  "Топ-10 (принимать пищу)"
    },
    {
        "code":  "22",
        "meaning":  "Любить",
        "az":  "Sevmək",
        "tr":  "Sevmek",
        "en":  "Love",
        "es":  "Amar",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "23",
        "meaning":  "Хотеть",
        "az":  "İstəmək",
        "tr":  "İstemek",
        "en":  "Want",
        "es":  "Querer",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "24",
        "meaning":  "Мочь",
        "az":  "Bacarmaq",
        "tr":  "Yapabilmek",
        "en":  "Can",
        "es":  "Poder",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "25",
        "meaning":  "Давать",
        "az":  "Vermək",
        "tr":  "Vermek",
        "en":  "Give",
        "es":  "Dar",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "26",
        "meaning":  "Идти",
        "az":  "Getmək",
        "tr":  "Gitmek",
        "en":  "Go",
        "es":  "Ir",
        "class":  "2",
        "notes":  "Топ-10 (движение)"
    },
    {
        "code":  "27",
        "meaning":  "Говорить",
        "az":  "Danışmaq",
        "tr":  "Konuşmak",
        "en":  "Speak",
        "es":  "Hablar",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "28",
        "meaning":  "Знать",
        "az":  "Bilmək",
        "tr":  "Bilmek",
        "en":  "Know",
        "es":  "Saber",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "29",
        "meaning":  "Покупать",
        "az":  "Almaq",
        "tr":  "Satın almak",
        "en":  "Buy",
        "es":  "Comprar",
        "class":  "2",
        "notes":  "Топ-10"
    },
    {
        "code":  "200",
        "meaning":  "Существовать",
        "az":  "Mövcud olmaq",
        "tr":  "Var olmak",
        "en":  "Exist",
        "es":  "Existir",
        "class":  "2",
        "notes":  "Круглый якорь бытия"
    },
    {
        "code":  "201",
        "meaning":  "Иметь",
        "az":  "Sahib olmaq",
        "tr":  "Sahip olmak",
        "en":  "Have",
        "es":  "Tener",
        "class":  "2",
        "notes":  "Обладание"
    },
    {
        "code":  "202",
        "meaning":  "Понимать",
        "az":  "Anlamaq",
        "tr":  "Anlamak",
        "en":  "Understand",
        "es":  "Entender",
        "class":  "2",
        "notes":  "Восприятие"
    },
    {
        "code":  "203",
        "meaning":  "Смотреть",
        "az":  "Baxmaq",
        "tr":  "Bakmak",
        "en":  "Look",
        "es":  "Mirar",
        "class":  "2",
        "notes":  "Направленное зрение"
    },
    {
        "code":  "204",
        "meaning":  "Слушать",
        "az":  "Dinləmək",
        "tr":  "Dinlemek",
        "en":  "Listen",
        "es":  "Escuchar",
        "class":  "2",
        "notes":  "Направленный слух"
    },
    {
        "code":  "205",
        "meaning":  "Помнить",
        "az":  "Xatırlamaq",
        "tr":  "Hatırlamak",
        "en":  "Remember",
        "es":  "Recordar",
        "class":  "2",
        "notes":  "Память"
    },
    {
        "code":  "206",
        "meaning":  "Забывать",
        "az":  "Unutmaq",
        "tr":  "Unutmak",
        "en":  "Forget",
        "es":  "Olvidar",
        "class":  "2",
        "notes":  "Память"
    },
    {
        "code":  "207",
        "meaning":  "Запоминать",
        "az":  "Yadda saxlamaq",
        "tr":  "Ezberlemek",
        "en":  "Memorize",
        "es":  "Memorizar",
        "class":  "2",
        "notes":  "Память"
    },
    {
        "code":  "208",
        "meaning":  "Узнавать",
        "az":  "Öyrənmək",
        "tr":  "Öğrenmek",
        "en":  "Find out",
        "es":  "Averiguar",
        "class":  "2",
        "notes":  "Познание"
    },
    {
        "code":  "209",
        "meaning":  "Учить",
        "az":  "Öyrətmək",
        "tr":  "Öğretmek",
        "en":  "Teach",
        "es":  "Enseñar",
        "class":  "2",
        "notes":  "Обучать кого-то"
    },
    {
        "code":  "210",
        "meaning":  "Завтракать",
        "az":  "Səhər yeməyi yemək",
        "tr":  "Kahvaltı yapmak",
        "en":  "Have breakfast",
        "es":  "Desayunar",
        "class":  "2",
        "notes":  "Круглый якорь приёма пищи"
    },
    {
        "code":  "211",
        "meaning":  "Считать",
        "az":  "Saymaq",
        "tr":  "Saymak",
        "en":  "Count",
        "es":  "Contar",
        "class":  "2",
        "notes":  "Вычислять числа"
    },
    {
        "code":  "212",
        "meaning":  "Проверять",
        "az":  "Yoxlamaq",
        "tr":  "Kontrol etmek",
        "en":  "Check",
        "es":  "Comprobar",
        "class":  "2",
        "notes":  "Контроль"
    },
    {
        "code":  "213",
        "meaning":  "Выбирать",
        "az":  "Seçmək",
        "tr":  "Seçmek",
        "en":  "Choose",
        "es":  "Elegir",
        "class":  "2",
        "notes":  "Выбор"
    },
    {
        "code":  "214",
        "meaning":  "Находить",
        "az":  "Tapmaq",
        "tr":  "Bulmak",
        "en":  "Find",
        "es":  "Encontrar",
        "class":  "2",
        "notes":  "Поиск"
    },
    {
        "code":  "215",
        "meaning":  "Терять",
        "az":  "İtirmək",
        "tr":  "Kaybetmek",
        "en":  "Lose",
        "es":  "Perder",
        "class":  "2",
        "notes":  "Потеря"
    },
    {
        "code":  "216",
        "meaning":  "Искать",
        "az":  "Axtarmaq",
        "tr":  "Aramak",
        "en":  "Search",
        "es":  "Buscar",
        "class":  "2",
        "notes":  "Поиск"
    },
    {
        "code":  "217",
        "meaning":  "Замечать",
        "az":  "Fərqinə varmaq",
        "tr":  "Fark etmek",
        "en":  "Notice",
        "es":  "Notar",
        "class":  "2",
        "notes":  "Внимание"
    },
    {
        "code":  "218",
        "meaning":  "Вспоминать",
        "az":  "Yada salmaq",
        "tr":  "Anımsamak",
        "en":  "Recall",
        "es":  "Acordarse",
        "class":  "2",
        "notes":  "Память"
    },
    {
        "code":  "219",
        "meaning":  "Представлять",
        "az":  "Təsəvvür etmək",
        "tr":  "Hayal etmek",
        "en":  "Imagine",
        "es":  "Imaginar",
        "class":  "2",
        "notes":  "Воображать"
    },
    {
        "code":  "220",
        "meaning":  "Чувствовать",
        "az":  "Hiss etmək",
        "tr":  "Hissetmek",
        "en":  "Feel",
        "es":  "Sentir",
        "class":  "2",
        "notes":  "Круглый якорь ощущений"
    },
    {
        "code":  "221",
        "meaning":  "Нравиться",
        "az":  "Xoşlamaq",
        "tr":  "Beğenmek",
        "en":  "Like",
        "es":  "Gustar",
        "class":  "2",
        "notes":  "Симпатия"
    },
    {
        "code":  "222",
        "meaning":  "Ненавидеть",
        "az":  "Nifrət etmək",
        "tr":  "Nefret etmek",
        "en":  "Hate",
        "es":  "Odiar",
        "class":  "2",
        "notes":  "Антипатия"
    },
    {
        "code":  "223",
        "meaning":  "Смеяться",
        "az":  "Gülmək",
        "tr":  "Gülmek",
        "en":  "Laugh",
        "es":  "Reír",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "224",
        "meaning":  "Плакать",
        "az":  "Ağlamaq",
        "tr":  "Ağlamak",
        "en":  "Cry",
        "es":  "Llorar",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "225",
        "meaning":  "Радоваться",
        "az":  "Sevinmək",
        "tr":  "Sevinmek",
        "en":  "Rejoice",
        "es":  "Alegrarse",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "226",
        "meaning":  "Скучать",
        "az":  "Darıxmaq",
        "tr":  "Özlemek",
        "en":  "Miss",
        "es":  "Extrañar",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "227",
        "meaning":  "Волноваться",
        "az":  "Narahat olmaq",
        "tr":  "Endişelenmek",
        "en":  "Worry",
        "es":  "Preocuparse",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "228",
        "meaning":  "Бояться",
        "az":  "Qorxmaq",
        "tr":  "Korkmak",
        "en":  "Fear",
        "es":  "Temer",
        "class":  "2",
        "notes":  "Страх"
    },
    {
        "code":  "229",
        "meaning":  "Верить",
        "az":  "İnanmaq",
        "tr":  "İnanmak",
        "en":  "Believe",
        "es":  "Creer",
        "class":  "2",
        "notes":  "Доверие"
    },
    {
        "code":  "2222",
        "meaning":  "Обожать",
        "az":  "Pərəstiş etmək",
        "tr":  "Bayılmak",
        "en":  "Adore",
        "es":  "Adorar",
        "class":  "2",
        "notes":  "Зеркальный якорь сильного чувства"
    },
    {
        "code":  "230",
        "meaning":  "Думать",
        "az":  "Düşünmək",
        "tr":  "Düşünmek",
        "en":  "Think",
        "es":  "Pensar",
        "class":  "2",
        "notes":  "Круглый якорь мышления"
    },
    {
        "code":  "231",
        "meaning":  "Надеяться",
        "az":  "Ümid etmək",
        "tr":  "Umut etmek",
        "en":  "Hope",
        "es":  "Esperar",
        "class":  "2",
        "notes":  "Ожидание"
    },
    {
        "code":  "232",
        "meaning":  "Мечтать",
        "az":  "Xəyal etmək",
        "tr":  "Hayal kurmak",
        "en":  "Dream",
        "es":  "Soñar",
        "class":  "2",
        "notes":  "Воображение"
    },
    {
        "code":  "233",
        "meaning":  "Удивляться",
        "az":  "Təəccüblənmək",
        "tr":  "Şaşırmak",
        "en":  "Be surprised",
        "es":  "Sorprenderse",
        "class":  "2",
        "notes":  "Реакция"
    },
    {
        "code":  "234",
        "meaning":  "Уважать",
        "az":  "Hörmət etmək",
        "tr":  "Saygı duymak",
        "en":  "Respect",
        "es":  "Respetar",
        "class":  "2",
        "notes":  "Отношение"
    },
    {
        "code":  "235",
        "meaning":  "Догадываться",
        "az":  "Təxmin etmək",
        "tr":  "Tahmin etmek",
        "en":  "Guess",
        "es":  "Adivinar",
        "class":  "2",
        "notes":  "Мышление"
    },
    {
        "code":  "236",
        "meaning":  "Сомневаться",
        "az":  "Şübhələnmək",
        "tr":  "Şüphelenmek",
        "en":  "Doubt",
        "es":  "Dudar",
        "class":  "2",
        "notes":  "Мышление"
    },
    {
        "code":  "237",
        "meaning":  "Решать",
        "az":  "Qərar vermək",
        "tr":  "Karar vermek",
        "en":  "Decide",
        "es":  "Decidir",
        "class":  "2",
        "notes":  "Принимать решение"
    },
    {
        "code":  "238",
        "meaning":  "Сравнивать",
        "az":  "Müqayisə etmək",
        "tr":  "Karşılaştırmak",
        "en":  "Compare",
        "es":  "Comparar",
        "class":  "2",
        "notes":  "Анализ"
    },
    {
        "code":  "239",
        "meaning":  "Ошибаться",
        "az":  "Səhv etmək",
        "tr":  "Hata yapmak",
        "en":  "Make a mistake",
        "es":  "Equivocarse",
        "class":  "2",
        "notes":  "Ошибка"
    },
    {
        "code":  "240",
        "meaning":  "Общаться",
        "az":  "Ünsiyyət qurmaq",
        "tr":  "İletişim kurmak",
        "en":  "Communicate",
        "es":  "Comunicarse",
        "class":  "2",
        "notes":  "Круглый якорь коммуникации"
    },
    {
        "code":  "241",
        "meaning":  "Спрашивать",
        "az":  "Soruşmaq",
        "tr":  "Sormak",
        "en":  "Ask",
        "es":  "Preguntar",
        "class":  "2",
        "notes":  "Вопрос"
    },
    {
        "code":  "242",
        "meaning":  "Отвечать",
        "az":  "Cavab vermək",
        "tr":  "Cevap vermek",
        "en":  "Answer",
        "es":  "Responder",
        "class":  "2",
        "notes":  "Ответ"
    },
    {
        "code":  "243",
        "meaning":  "Звонить",
        "az":  "Zəng etmək",
        "tr":  "Aramak",
        "en":  "Call",
        "es":  "Llamar",
        "class":  "2",
        "notes":  "Связь"
    },
    {
        "code":  "244",
        "meaning":  "Писать",
        "az":  "Yazmaq",
        "tr":  "Yazmak",
        "en":  "Write",
        "es":  "Escribir",
        "class":  "2",
        "notes":  "Текст"
    },
    {
        "code":  "245",
        "meaning":  "Читать",
        "az":  "Oxumaq",
        "tr":  "Okumak",
        "en":  "Read",
        "es":  "Leer",
        "class":  "2",
        "notes":  "Текст"
    },
    {
        "code":  "246",
        "meaning":  "Рассказывать",
        "az":  "Danışmaq",
        "tr":  "Anlatmak",
        "en":  "Tell",
        "es":  "Contar",
        "class":  "2",
        "notes":  "Речь"
    },
    {
        "code":  "247",
        "meaning":  "Объяснять",
        "az":  "İzah etmək",
        "tr":  "Açıklamak",
        "en":  "Explain",
        "es":  "Explicar",
        "class":  "2",
        "notes":  "Речь"
    },
    {
        "code":  "248",
        "meaning":  "Переводить",
        "az":  "Tərcümə etmək",
        "tr":  "Çevirmek",
        "en":  "Translate",
        "es":  "Traducir",
        "class":  "2",
        "notes":  "Перевод языка"
    },
    {
        "code":  "249",
        "meaning":  "Знакомиться",
        "az":  "Tanış olmaq",
        "tr":  "Tanışmak",
        "en":  "Meet",
        "es":  "Conocerse",
        "class":  "2",
        "notes":  "Знакомство"
    },
    {
        "code":  "250",
        "meaning":  "Передавать",
        "az":  "Ötürmək",
        "tr":  "İletmek",
        "en":  "Pass",
        "es":  "Pasar",
        "class":  "2",
        "notes":  "Круглый якорь передачи"
    },
    {
        "code":  "251",
        "meaning":  "Предлагать",
        "az":  "Təklif etmək",
        "tr":  "Teklif etmek",
        "en":  "Offer",
        "es":  "Ofrecer",
        "class":  "2",
        "notes":  "Взаимодействие"
    },
    {
        "code":  "252",
        "meaning":  "Соглашаться",
        "az":  "Razılaşmaq",
        "tr":  "Kabul etmek",
        "en":  "Agree",
        "es":  "Aceptar",
        "class":  "2",
        "notes":  "Согласие"
    },
    {
        "code":  "253",
        "meaning":  "Отказывать",
        "az":  "İmtina etmək",
        "tr":  "Reddetmek",
        "en":  "Refuse",
        "es":  "Rechazar",
        "class":  "2",
        "notes":  "Отказ"
    },
    {
        "code":  "254",
        "meaning":  "Просить",
        "az":  "Xahiş etmək",
        "tr":  "Rica etmek",
        "en":  "Request",
        "es":  "Pedir",
        "class":  "2",
        "notes":  "Просьба"
    },
    {
        "code":  "255",
        "meaning":  "Обещать",
        "az":  "Söz vermək",
        "tr":  "Söz vermek",
        "en":  "Promise",
        "es":  "Prometer",
        "class":  "2",
        "notes":  "Обязательство"
    },
    {
        "code":  "256",
        "meaning":  "Советовать",
        "az":  "Məsləhət görmək",
        "tr":  "Tavsiye etmek",
        "en":  "Advise",
        "es":  "Aconsejar",
        "class":  "2",
        "notes":  "Рекомендация"
    },
    {
        "code":  "257",
        "meaning":  "Разрешать",
        "az":  "İcazə vermək",
        "tr":  "İzin vermek",
        "en":  "Allow",
        "es":  "Permitir",
        "class":  "2",
        "notes":  "Допуск"
    },
    {
        "code":  "258",
        "meaning":  "Запрещать",
        "az":  "Qadağan etmək",
        "tr":  "Yasaklamak",
        "en":  "Forbid",
        "es":  "Prohibir",
        "class":  "2",
        "notes":  "Запрет"
    },
    {
        "code":  "259",
        "meaning":  "Предупреждать",
        "az":  "Xəbərdarlıq etmək",
        "tr":  "Uyarmak",
        "en":  "Warn",
        "es":  "Advertir",
        "class":  "2",
        "notes":  "Предупреждение"
    },
    {
        "code":  "260",
        "meaning":  "Приходить",
        "az":  "Gəlmək",
        "tr":  "Gelmek",
        "en":  "Come",
        "es":  "Venir",
        "class":  "2",
        "notes":  "Круглый якорь прибытия"
    },
    {
        "code":  "261",
        "meaning":  "Уходить",
        "az":  "Getmək",
        "tr":  "Gitmek",
        "en":  "Leave",
        "es":  "Irse",
        "class":  "2",
        "notes":  "Убытие"
    },
    {
        "code":  "262",
        "meaning":  "Входить",
        "az":  "Daxil olmaq",
        "tr":  "Girmek",
        "en":  "Enter",
        "es":  "Entrar",
        "class":  "2",
        "notes":  "Движение внутрь"
    },
    {
        "code":  "263",
        "meaning":  "Выходить",
        "az":  "Çıxmaq",
        "tr":  "Çıkmak",
        "en":  "Exit",
        "es":  "Salir",
        "class":  "2",
        "notes":  "Движение наружу"
    },
    {
        "code":  "264",
        "meaning":  "Возвращаться",
        "az":  "Qayıtmaq",
        "tr":  "Dönmek",
        "en":  "Return",
        "es":  "Volver",
        "class":  "2",
        "notes":  "Возврат"
    },
    {
        "code":  "265",
        "meaning":  "Останавливаться",
        "az":  "Dayanmaq",
        "tr":  "Durmak",
        "en":  "Stop",
        "es":  "Detenerse",
        "class":  "2",
        "notes":  "Остановка"
    },
    {
        "code":  "266",
        "meaning":  "Ждать",
        "az":  "Gözləmək",
        "tr":  "Beklemek",
        "en":  "Wait",
        "es":  "Esperar",
        "class":  "2",
        "notes":  "Ожидание"
    },
    {
        "code":  "267",
        "meaning":  "Спешить",
        "az":  "Tələsmək",
        "tr":  "Acele etmek",
        "en":  "Hurry",
        "es":  "Apresurarse",
        "class":  "2",
        "notes":  "Ускорение"
    },
    {
        "code":  "268",
        "meaning":  "Опаздывать",
        "az":  "Gecikmək",
        "tr":  "Geç kalmak",
        "en":  "Be late",
        "es":  "Llegar tarde",
        "class":  "2",
        "notes":  "Задержка"
    },
    {
        "code":  "269",
        "meaning":  "Успевать",
        "az":  "Çatmaq",
        "tr":  "Yetişmek",
        "en":  "Make it in time",
        "es":  "Llegar a tiempo",
        "class":  "2",
        "notes":  "Вовремя"
    },
    {
        "code":  "270",
        "meaning":  "Менять",
        "az":  "Dəyişmək",
        "tr":  "Değiştirmek",
        "en":  "Change",
        "es":  "Cambiar",
        "class":  "2",
        "notes":  "Круглый якорь изменения"
    },
    {
        "code":  "271",
        "meaning":  "Жить",
        "az":  "Yaşamaq",
        "tr":  "Yaşamak",
        "en":  "Live",
        "es":  "Vivir",
        "class":  "2",
        "notes":  "Жизнь"
    },
    {
        "code":  "272",
        "meaning":  "Спать",
        "az":  "Yatmaq",
        "tr":  "Uyumak",
        "en":  "Sleep",
        "es":  "Dormir",
        "class":  "2",
        "notes":  "Сон"
    },
    {
        "code":  "273",
        "meaning":  "Просыпаться",
        "az":  "Oyanmaq",
        "tr":  "Uyanmak",
        "en":  "Wake up",
        "es":  "Despertarse",
        "class":  "2",
        "notes":  "Пробуждение"
    },
    {
        "code":  "274",
        "meaning":  "Засыпать",
        "az":  "Yuxuya getmək",
        "tr":  "Uykuya dalmak",
        "en":  "Fall asleep",
        "es":  "Dormirse",
        "class":  "2",
        "notes":  "Сон"
    },
    {
        "code":  "275",
        "meaning":  "Пить",
        "az":  "İçmək",
        "tr":  "İçmek",
        "en":  "Drink",
        "es":  "Beber",
        "class":  "2",
        "notes":  "Жажда"
    },
    {
        "code":  "276",
        "meaning":  "Готовить",
        "az":  "Bişirmək",
        "tr":  "Pişirmek",
        "en":  "Cook",
        "es":  "Cocinar",
        "class":  "2",
        "notes":  "Приготовление еды"
    },
    {
        "code":  "277",
        "meaning":  "Мыть",
        "az":  "Yumaq",
        "tr":  "Yıkamak",
        "en":  "Wash",
        "es":  "Lavar",
        "class":  "2",
        "notes":  "Чистота"
    },
    {
        "code":  "278",
        "meaning":  "Купаться",
        "az":  "Çimmək",
        "tr":  "Yıkanmak",
        "en":  "Bathe",
        "es":  "Bañarse",
        "class":  "2",
        "notes":  "Принимать душ"
    },
    {
        "code":  "279",
        "meaning":  "Болеть",
        "az":  "Xəstələnmək",
        "tr":  "Hastalanmak",
        "en":  "Be sick",
        "es":  "Enfermarse",
        "class":  "2",
        "notes":  "Болезнь"
    },
    {
        "code":  "280",
        "meaning":  "Запускать",
        "az":  "Başlatmaq",
        "tr":  "Başlatmak",
        "en":  "Launch",
        "es":  "Iniciar",
        "class":  "2",
        "notes":  "Круглый якорь старта"
    },
    {
        "code":  "281",
        "meaning":  "Заканчивать",
        "az":  "Bitirmək",
        "tr":  "Bitirmek",
        "en":  "Finish",
        "es":  "Terminar",
        "class":  "2",
        "notes":  "Завершение"
    },
    {
        "code":  "282",
        "meaning":  "Продолжать",
        "az":  "Davam etmək",
        "tr":  "Devam etmek",
        "en":  "Continue",
        "es":  "Continuar",
        "class":  "2",
        "notes":  "Процесс"
    },
    {
        "code":  "283",
        "meaning":  "Оставаться",
        "az":  "Qalmaq",
        "tr":  "Kalmak",
        "en":  "Stay",
        "es":  "Quedarse",
        "class":  "2",
        "notes":  "Пребывание"
    },
    {
        "code":  "284",
        "meaning":  "Встречать",
        "az":  "Qarşılamaq",
        "tr":  "Karşılamak",
        "en":  "Meet",
        "es":  "Recibir",
        "class":  "2",
        "notes":  "Встреча"
    },
    {
        "code":  "285",
        "meaning":  "Бежать",
        "az":  "Qaçmaq",
        "tr":  "Koşmak",
        "en":  "Run",
        "es":  "Correr",
        "class":  "2",
        "notes":  "Быстрое движение"
    },
    {
        "code":  "286",
        "meaning":  "Падать",
        "az":  "Yıxılmaq",
        "tr":  "Düşmek",
        "en":  "Fall",
        "es":  "Caer",
        "class":  "2",
        "notes":  "Падение"
    },
    {
        "code":  "287",
        "meaning":  "Брать",
        "az":  "Götürmək",
        "tr":  "Almak",
        "en":  "Take",
        "es":  "Tomar",
        "class":  "2",
        "notes":  "Взятие"
    },
    {
        "code":  "288",
        "meaning":  "Открывать",
        "az":  "Açmaq",
        "tr":  "Açmak",
        "en":  "Open",
        "es":  "Abrir",
        "class":  "2",
        "notes":  "Открытие"
    },
    {
        "code":  "289",
        "meaning":  "Закрывать",
        "az":  "Bağlamaq",
        "tr":  "Kapatmak",
        "en":  "Close",
        "es":  "Cerrar",
        "class":  "2",
        "notes":  "Закрытие"
    },
    {
        "code":  "290",
        "meaning":  "Договариваться",
        "az":  "Razılaşmaq",
        "tr":  "Anlaşmak",
        "en":  "Agree",
        "es":  "Acordar",
        "class":  "2",
        "notes":  "Круглый якорь сделки"
    },
    {
        "code":  "291",
        "meaning":  "Класть",
        "az":  "Qoymaq",
        "tr":  "Koymak",
        "en":  "Put",
        "es":  "Poner",
        "class":  "2",
        "notes":  "Размещение"
    },
    {
        "code":  "292",
        "meaning":  "Отправлять",
        "az":  "Göndərmək",
        "tr":  "Göndermek",
        "en":  "Send",
        "es":  "Enviar",
        "class":  "2",
        "notes":  "Отправка"
    },
    {
        "code":  "293",
        "meaning":  "Получать",
        "az":  "Qəbul etmək",
        "tr":  "Almak",
        "en":  "Receive",
        "es":  "Recibir",
        "class":  "2",
        "notes":  "Получение"
    },
    {
        "code":  "294",
        "meaning":  "Помогать",
        "az":  "Kömək etmək",
        "tr":  "Yardım etmek",
        "en":  "Help",
        "es":  "Ayudar",
        "class":  "2",
        "notes":  "Помощь"
    },
    {
        "code":  "295",
        "meaning":  "Стоить",
        "az":  "Dəyəri olmaq",
        "tr":  "Tutmak",
        "en":  "Cost",
        "es":  "Costar",
        "class":  "2",
        "notes":  "Иметь цену (поднято по частотности)"
    },
    {
        "code":  "296",
        "meaning":  "Прощать",
        "az":  "Bağışlamaq",
        "tr":  "Affetmek",
        "en":  "Forgive",
        "es":  "Perdonar",
        "class":  "2",
        "notes":  "Прощение"
    },
    {
        "code":  "297",
        "meaning":  "Извиняться",
        "az":  "Üzr istəmək",
        "tr":  "Özür dilemek",
        "en":  "Apologize",
        "es":  "Disculparse",
        "class":  "2",
        "notes":  "Извинение"
    },
    {
        "code":  "298",
        "meaning":  "Продавать",
        "az":  "Satmaq",
        "tr":  "Satmak",
        "en":  "Sell",
        "es":  "Vender",
        "class":  "2",
        "notes":  "Торговля"
    },
    {
        "code":  "299",
        "meaning":  "Платить",
        "az":  "Ödəmək",
        "tr":  "Ödemek",
        "en":  "Pay",
        "es":  "Pagar",
        "class":  "2",
        "notes":  "Оплата"
    },
    {
        "code":  "2929",
        "meaning":  "Переводить деньги",
        "az":  "Pul köçürmək",
        "tr":  "Para transfer etmek",
        "en":  "Transfer money",
        "es":  "Transferir dinero",
        "class":  "2",
        "notes":  "Зеркальный якорь оплаты картой"
    },
    {
        "code":  "2992",
        "meaning":  "Банкротиться",
        "az":  "Müflis olmaq",
        "tr":  "İflas etmek",
        "en":  "Go bankrupt",
        "es":  "Quebrar",
        "class":  "2",
        "notes":  "Перевёрнутый якорь потери капитала"
    },
    {
        "code":  "2999",
        "meaning":  "Богатеть",
        "az":  "Varlanmaq",
        "tr":  "Zenginleşmek",
        "en":  "Get rich",
        "es":  "Enriquecerse",
        "class":  "2",
        "notes":  "Якорь роста капитала"
    },
    {
        "code":  "2000",
        "meaning":  "Выздоравливать",
        "az":  "Sağalmaq",
        "tr":  "İyileşmek",
        "en":  "Recover",
        "es":  "Recuperarse",
        "class":  "2",
        "notes":  "Здоровье"
    },
    {
        "code":  "2001",
        "meaning":  "Уставать",
        "az":  "Yorulmaq",
        "tr":  "Yorulmak",
        "en":  "Get tired",
        "es":  "Cansarse",
        "class":  "2",
        "notes":  "Усталость"
    },
    {
        "code":  "2002",
        "meaning":  "Привыкать",
        "az":  "Öyrəşmək",
        "tr":  "Alışmak",
        "en":  "Get used to",
        "es":  "Acostumbrarse",
        "class":  "2",
        "notes":  "Адаптация"
    },
    {
        "code":  "2003",
        "meaning":  "Видеть",
        "az":  "Görmək",
        "tr":  "Görmek",
        "en":  "See",
        "es":  "Ver",
        "class":  "2",
        "notes":  "Непроизвольное зрение"
    },
    {
        "code":  "2004",
        "meaning":  "Слышать",
        "az":  "Eşitmək",
        "tr":  "Duymak",
        "en":  "Hear",
        "es":  "Oír",
        "class":  "2",
        "notes":  "Непроизвольный слух"
    },
    {
        "code":  "2005",
        "meaning":  "Сидеть",
        "az":  "Oturmaq",
        "tr":  "Oturmak",
        "en":  "Sit",
        "es":  "Sentarse",
        "class":  "2",
        "notes":  "Положение тела"
    },
    {
        "code":  "2006",
        "meaning":  "Стоять",
        "az":  "Durmaq",
        "tr":  "Ayakta durmak",
        "en":  "Stand",
        "es":  "Estar de pie",
        "class":  "2",
        "notes":  "Положение тела"
    },
    {
        "code":  "2007",
        "meaning":  "Лежать",
        "az":  "Uzanmaq",
        "tr":  "Uzanmak",
        "en":  "Lie down",
        "es":  "Acostarse",
        "class":  "2",
        "notes":  "Положение тела"
    },
    {
        "code":  "2008",
        "meaning":  "Чистить",
        "az":  "Təmizləmək",
        "tr":  "Temizlemek",
        "en":  "Clean",
        "es":  "Limpiar",
        "class":  "2",
        "notes":  "Уход"
    },
    {
        "code":  "2009",
        "meaning":  "Учиться",
        "az":  "Oxumaq",
        "tr":  "Okumak",
        "en":  "Study",
        "es":  "Estudiar",
        "class":  "2",
        "notes":  "Изучать самому"
    },
    {
        "code":  "2010",
        "meaning":  "Варить",
        "az":  "Qaynatmaq",
        "tr":  "Haşlamak",
        "en":  "Boil",
        "es":  "Hervir",
        "class":  "2",
        "notes":  "Кулинария"
    },
    {
        "code":  "2011",
        "meaning":  "Жарить",
        "az":  "Qızartmaq",
        "tr":  "Kızartmak",
        "en":  "Fry",
        "es":  "Freír",
        "class":  "2",
        "notes":  "Кулинария"
    },
    {
        "code":  "2012",
        "meaning":  "Печь",
        "az":  "Bişirmək",
        "tr":  "Fırınlamak",
        "en":  "Bake",
        "es":  "Hornear",
        "class":  "2",
        "notes":  "Кулинария"
    },
    {
        "code":  "2013",
        "meaning":  "Одеваться",
        "az":  "Geyinmək",
        "tr":  "Giyinmek",
        "en":  "Get dressed",
        "es":  "Vestirse",
        "class":  "2",
        "notes":  "Одежда"
    },
    {
        "code":  "2014",
        "meaning":  "Раздеваться",
        "az":  "Soyunmaq",
        "tr":  "Soyunmak",
        "en":  "Undress",
        "es":  "Desvestirse",
        "class":  "2",
        "notes":  "Одежда"
    },
    {
        "code":  "2015",
        "meaning":  "Бриться",
        "az":  "Üz qırxmaq",
        "tr":  "Tıraş olmak",
        "en":  "Shave",
        "es":  "Afeitarse",
        "class":  "2",
        "notes":  "Уход"
    },
    {
        "code":  "2016",
        "meaning":  "Стричь",
        "az":  "Kəsmək",
        "tr":  "Kesmek",
        "en":  "Cut hair",
        "es":  "Cortar",
        "class":  "2",
        "notes":  "[Ножницами] Уход за волосами"
    },
    {
        "code":  "2017",
        "meaning":  "Гладить",
        "az":  "Ütüləmək",
        "tr":  "Ütülemek",
        "en":  "Iron",
        "es":  "Planchar",
        "class":  "2",
        "notes":  "[Утюгом] Уход за одеждой"
    },
    {
        "code":  "2018",
        "meaning":  "Сушить",
        "az":  "Qurutmaq",
        "tr":  "Kurutmak",
        "en":  "Dry",
        "es":  "Secar",
        "class":  "2",
        "notes":  "Уход"
    },
    {
        "code":  "2019",
        "meaning":  "Играть",
        "az":  "Oynamaq",
        "tr":  "Oynamak",
        "en":  "Play",
        "es":  "Jugar",
        "class":  "2",
        "notes":  "Досуг"
    },
    {
        "code":  "2020",
        "meaning":  "Улыбаться",
        "az":  "Gülümsəmək",
        "tr":  "Gülümsemek",
        "en":  "Smile",
        "es":  "Sonreír",
        "class":  "2",
        "notes":  "Эмоция"
    },
    {
        "code":  "2021",
        "meaning":  "Обнимать",
        "az":  "Qucaqlaşmaq",
        "tr":  "Sarılmak",
        "en":  "Hug",
        "es":  "Abrazar",
        "class":  "2",
        "notes":  "Близость"
    },
    {
        "code":  "2022",
        "meaning":  "Целовать",
        "az":  "Öpmək",
        "tr":  "Öpmek",
        "en":  "Kiss",
        "es":  "Besar",
        "class":  "2",
        "notes":  "Мнемонический якорь (парная двойка)"
    },
    {
        "code":  "2023",
        "meaning":  "Терпеть",
        "az":  "Dözmək",
        "tr":  "Katlanmak",
        "en":  "Endure",
        "es":  "Soportar",
        "class":  "2",
        "notes":  "Стойкость"
    },
    {
        "code":  "2024",
        "meaning":  "Жалеть",
        "az":  "Acımaq",
        "tr":  "Acımak",
        "en":  "Pity",
        "es":  "Compadecer",
        "class":  "2",
        "notes":  "Сочувствие"
    },
    {
        "code":  "2025",
        "meaning":  "Стесняться",
        "az":  "Utanmaq",
        "tr":  "Utanmak",
        "en":  "Be shy",
        "es":  "Avergonzarse",
        "class":  "2",
        "notes":  "Смущение"
    },
    {
        "code":  "2026",
        "meaning":  "Наслаждаться",
        "az":  "Həzz almaq",
        "tr":  "Zevk almak",
        "en":  "Enjoy",
        "es":  "Disfrutar",
        "class":  "2",
        "notes":  "Удовольствие"
    },
    {
        "code":  "2027",
        "meaning":  "Страдать",
        "az":  "Əziyyət çəkmək",
        "tr":  "Acı çekmek",
        "en":  "Suffer",
        "es":  "Sufrir",
        "class":  "2",
        "notes":  "Боль"
    },
    {
        "code":  "2028",
        "meaning":  "Кричать",
        "az":  "Qışqırmaq",
        "tr":  "Bağırmak",
        "en":  "Shout",
        "es":  "Gritar",
        "class":  "2",
        "notes":  "Громкий звук"
    },
    {
        "code":  "2029",
        "meaning":  "Петь",
        "az":  "Oxumaq",
        "tr":  "Şarkı söylemek",
        "en":  "Sing",
        "es":  "Cantar",
        "class":  "2",
        "notes":  "Музыка"
    },
    {
        "code":  "2030",
        "meaning":  "Жениться",
        "az":  "Evlənmək",
        "tr":  "Evlenmek",
        "en":  "Marry",
        "es":  "Casarse",
        "class":  "2",
        "notes":  "Брак"
    },
    {
        "code":  "2031",
        "meaning":  "Поворачивать",
        "az":  "Dönmək",
        "tr":  "Dönmek",
        "en":  "Turn",
        "es":  "Girar",
        "class":  "2",
        "notes":  "Направление"
    },
    {
        "code":  "2032",
        "meaning":  "Подниматься",
        "az":  "Qalxmaq",
        "tr":  "Çıkmak",
        "en":  "Go up",
        "es":  "Subir",
        "class":  "2",
        "notes":  "Движение вверх"
    },
    {
        "code":  "2033",
        "meaning":  "Спускаться",
        "az":  "Enmək",
        "tr":  "İnmek",
        "en":  "Go down",
        "es":  "Bajar",
        "class":  "2",
        "notes":  "Движение вниз"
    },
    {
        "code":  "2034",
        "meaning":  "Лететь",
        "az":  "Uçmaq",
        "tr":  "Uçmak",
        "en":  "Fly",
        "es":  "Volar",
        "class":  "2",
        "notes":  "Воздух"
    },
    {
        "code":  "2035",
        "meaning":  "Плыть",
        "az":  "Üzmək",
        "tr":  "Yüzmek",
        "en":  "Swim",
        "es":  "Nadar",
        "class":  "2",
        "notes":  "Вода"
    },
    {
        "code":  "2036",
        "meaning":  "Переходить",
        "az":  "Keçmək",
        "tr":  "Geçmek",
        "en":  "Cross",
        "es":  "Cruzar",
        "class":  "2",
        "notes":  "Пересекать"
    },
    {
        "code":  "2037",
        "meaning":  "Провожать",
        "az":  "Yola salmaq",
        "tr":  "Uğurlamak",
        "en":  "See off",
        "es":  "Despedir",
        "class":  "2",
        "notes":  "Сопровождение"
    },
    {
        "code":  "2038",
        "meaning":  "Доставлять",
        "az":  "Çatdırmaq",
        "tr":  "Teslim etmek",
        "en":  "Deliver",
        "es":  "Entregar",
        "class":  "2",
        "notes":  "Доставка"
    },
    {
        "code":  "2039",
        "meaning":  "Переезжать",
        "az":  "Köçmək",
        "tr":  "Taşınmak",
        "en":  "Move",
        "es":  "Mudarse",
        "class":  "2",
        "notes":  "Смена жилья"
    },
    {
        "code":  "2040",
        "meaning":  "Путешествовать",
        "az":  "Səyahət etmək",
        "tr":  "Seyahat etmek",
        "en":  "Travel",
        "es":  "Viajar",
        "class":  "2",
        "notes":  "Поездка"
    },
    {
        "code":  "2041",
        "meaning":  "Пересаживаться",
        "az":  "Nəqliyyat dəyişmək",
        "tr":  "Aktarma yapmak",
        "en":  "Transfer",
        "es":  "Transbordar",
        "class":  "2",
        "notes":  "Транспорт"
    },
    {
        "code":  "2042",
        "meaning":  "Догонять",
        "az":  "Çatmaq",
        "tr":  "Yetişmek",
        "en":  "Catch up",
        "es":  "Alcanzar",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2043",
        "meaning":  "Обгонять",
        "az":  "Ötmək",
        "tr":  "Solamak",
        "en":  "Overtake",
        "es":  "Adelantar",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2044",
        "meaning":  "Преследовать",
        "az":  "Təqib etmək",
        "tr":  "Takip etmek",
        "en":  "Pursue",
        "es":  "Perseguir",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2045",
        "meaning":  "Следовать",
        "az":  "İzləmək",
        "tr":  "İzlemek",
        "en":  "Follow",
        "es":  "Seguir",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2046",
        "meaning":  "Приближаться",
        "az":  "Yaxınlaşmaq",
        "tr":  "Yaklaşmak",
        "en":  "Approach",
        "es":  "Acercarse",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2047",
        "meaning":  "Удаляться",
        "az":  "Uzaqlaşmaq",
        "tr":  "Uzaklaşmak",
        "en":  "Move away",
        "es":  "Alejarse",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2048",
        "meaning":  "Обходить",
        "az":  "Dolamaq",
        "tr":  "Etrafından dolaşmak",
        "en":  "Bypass",
        "es":  "Rodear",
        "class":  "2",
        "notes":  "Движение"
    },
    {
        "code":  "2049",
        "meaning":  "Заблудиться",
        "az":  "Azmaq",
        "tr":  "Kaybolmak",
        "en":  "Get lost",
        "es":  "Perderse",
        "class":  "2",
        "notes":  "Ориентация"
    },
    {
        "code":  "2050",
        "meaning":  "Нести",
        "az":  "Daşımaq",
        "tr":  "Taşımak",
        "en":  "Carry",
        "es":  "Llevar",
        "class":  "2",
        "notes":  "В руках"
    },
    {
        "code":  "2051",
        "meaning":  "Ставить",
        "az":  "Qoymaq",
        "tr":  "Koymak",
        "en":  "Place",
        "es":  "Colocar",
        "class":  "2",
        "notes":  "Размещение"
    },
    {
        "code":  "2052",
        "meaning":  "Держать",
        "az":  "Tutmaq",
        "tr":  "Tutmak",
        "en":  "Hold",
        "es":  "Sostener",
        "class":  "2",
        "notes":  "Удержание"
    },
    {
        "code":  "2053",
        "meaning":  "Поднимать",
        "az":  "Qaldırmaq",
        "tr":  "Kaldırmak",
        "en":  "Lift",
        "es":  "Levantar",
        "class":  "2",
        "notes":  "Вверх"
    },
    {
        "code":  "2054",
        "meaning":  "Опускать",
        "az":  "Endirmək",
        "tr":  "İndirmek",
        "en":  "Lower",
        "es":  "Bajar",
        "class":  "2",
        "notes":  "Вниз"
    },
    {
        "code":  "2055",
        "meaning":  "Бросать",
        "az":  "Atmaq",
        "tr":  "Atmak",
        "en":  "Throw",
        "es":  "Lanzar",
        "class":  "2",
        "notes":  "Бросок"
    },
    {
        "code":  "2056",
        "meaning":  "Ловить",
        "az":  "Tutmaq",
        "tr":  "Yakalamak",
        "en":  "Catch",
        "es":  "Atrapar",
        "class":  "2",
        "notes":  "Захват"
    },
    {
        "code":  "2057",
        "meaning":  "Тянуть",
        "az":  "Çəkmək",
        "tr":  "Çekmek",
        "en":  "Pull",
        "es":  "Tirar",
        "class":  "2",
        "notes":  "Усилие"
    },
    {
        "code":  "2058",
        "meaning":  "Толкать",
        "az":  "İtələmək",
        "tr":  "İtmek",
        "en":  "Push",
        "es":  "Empujar",
        "class":  "2",
        "notes":  "Усилие"
    },
    {
        "code":  "2059",
        "meaning":  "Нажимать",
        "az":  "Basmaq",
        "tr":  "Basmak",
        "en":  "Press",
        "es":  "Presionar",
        "class":  "2",
        "notes":  "Кнопка"
    },
    {
        "code":  "2060",
        "meaning":  "Резать",
        "az":  "Kəsmək",
        "tr":  "Kesmek",
        "en":  "Cut",
        "es":  "Cortar",
        "class":  "2",
        "notes":  "Разделение"
    },
    {
        "code":  "2061",
        "meaning":  "Ударять",
        "az":  "Vurmaq",
        "tr":  "Vurmak",
        "en":  "Hit",
        "es":  "Golpear",
        "class":  "2",
        "notes":  "Удар"
    },
    {
        "code":  "2062",
        "meaning":  "Трогать",
        "az":  "Toxunmaq",
        "tr":  "Dokunmak",
        "en":  "Touch",
        "es":  "Tocar",
        "class":  "2",
        "notes":  "Касание"
    },
    {
        "code":  "2063",
        "meaning":  "Доставать",
        "az":  "Çıxarmaq",
        "tr":  "Çıkarmak",
        "en":  "Take out",
        "es":  "Sacar",
        "class":  "2",
        "notes":  "Извлечение"
    },
    {
        "code":  "2064",
        "meaning":  "Прятать",
        "az":  "Gizlətmək",
        "tr":  "Saklamak",
        "en":  "Hide",
        "es":  "Esconder",
        "class":  "2",
        "notes":  "Сокрытие"
    },
    {
        "code":  "2065",
        "meaning":  "Собирать",
        "az":  "Yığmaq",
        "tr":  "Toplamak",
        "en":  "Collect",
        "es":  "Recoger",
        "class":  "2",
        "notes":  "Сбор"
    },
    {
        "code":  "2066",
        "meaning":  "Вешать",
        "az":  "Asmaq",
        "tr":  "Asmak",
        "en":  "Hang",
        "es":  "Colgar",
        "class":  "2",
        "notes":  "Размещение"
    },
    {
        "code":  "2067",
        "meaning":  "Снимать",
        "az":  "Çıxarmaq",
        "tr":  "Çıkarmak",
        "en":  "Remove",
        "es":  "Quitar",
        "class":  "2",
        "notes":  "Удаление"
    },
    {
        "code":  "2068",
        "meaning":  "Прикреплять",
        "az":  "Bərkitmək",
        "tr":  "Tutturmak",
        "en":  "Attach",
        "es":  "Fijar",
        "class":  "2",
        "notes":  "Соединение"
    },
    {
        "code":  "2069",
        "meaning":  "Отрывать",
        "az":  "Qoparmaq",
        "tr":  "Koparmak",
        "en":  "Tear off",
        "es":  "Arrancar",
        "class":  "2",
        "notes":  "Разделение"
    },
    {
        "code":  "2070",
        "meaning":  "Завязывать",
        "az":  "Bağlamaq",
        "tr":  "Bağlamak",
        "en":  "Tie",
        "es":  "Atar",
        "class":  "2",
        "notes":  "Узел"
    },
    {
        "code":  "2071",
        "meaning":  "Развязывать",
        "az":  "Açmaq",
        "tr":  "Çözmek",
        "en":  "Untie",
        "es":  "Desatar",
        "class":  "2",
        "notes":  "Узел"
    },
    {
        "code":  "2072",
        "meaning":  "Заворачивать",
        "az":  "Bükmək",
        "tr":  "Sarmak",
        "en":  "Wrap",
        "es":  "Envolver",
        "class":  "2",
        "notes":  "Упаковка"
    },
    {
        "code":  "2073",
        "meaning":  "Разворачивать",
        "az":  "Açmaq",
        "tr":  "Açmak",
        "en":  "Unwrap",
        "es":  "Desenvolver",
        "class":  "2",
        "notes":  "Распаковка"
    },
    {
        "code":  "2074",
        "meaning":  "Вытирать",
        "az":  "Silmək",
        "tr":  "Silmek",
        "en":  "Wipe",
        "es":  "Limpiar",
        "class":  "2",
        "notes":  "Очистка"
    },
    {
        "code":  "2075",
        "meaning":  "Отпускать",
        "az":  "Buraxmaq",
        "tr":  "Bırakmak",
        "en":  "Release",
        "es":  "Soltar",
        "class":  "2",
        "notes":  "Освобождение"
    },
    {
        "code":  "2076",
        "meaning":  "Выбрасывать",
        "az":  "Atmaq",
        "tr":  "Atmak",
        "en":  "Throw away",
        "es":  "Tirar",
        "class":  "2",
        "notes":  "Утилизация"
    },
    {
        "code":  "2077",
        "meaning":  "Создавать",
        "az":  "Yaratmaq",
        "tr":  "Yaratmak",
        "en":  "Create",
        "es":  "Crear",
        "class":  "2",
        "notes":  "Творчество"
    },
    {
        "code":  "2078",
        "meaning":  "Ломать",
        "az":  "Sındırmaq",
        "tr":  "Kırmak",
        "en":  "Break",
        "es":  "Romper",
        "class":  "2",
        "notes":  "Повреждение"
    },
    {
        "code":  "2079",
        "meaning":  "Чинить",
        "az":  "Təmir etmək",
        "tr":  "Tamir etmek",
        "en":  "Repair",
        "es":  "Reparar",
        "class":  "2",
        "notes":  "Ремонт"
    },
    {
        "code":  "2080",
        "meaning":  "Спасать",
        "az":  "Xilas etmək",
        "tr":  "Kurtarmak",
        "en":  "Save",
        "es":  "Salvar",
        "class":  "2",
        "notes":  "Спасение"
    },
    {
        "code":  "2081",
        "meaning":  "Улучшать",
        "az":  "Yaxşılaşdırmaq",
        "tr":  "İyileştirmek",
        "en":  "Improve",
        "es":  "Mejorar",
        "class":  "2",
        "notes":  "Развитие"
    },
    {
        "code":  "2082",
        "meaning":  "Ухудшать",
        "az":  "Pisləşdirmək",
        "tr":  "Kötüleştirmek",
        "en":  "Worsen",
        "es":  "Empeorar",
        "class":  "2",
        "notes":  "Спад"
    },
    {
        "code":  "2083",
        "meaning":  "Защищать",
        "az":  "Qorumaq",
        "tr":  "Korumak",
        "en":  "Protect",
        "es":  "Proteger",
        "class":  "2",
        "notes":  "Защита"
    },
    {
        "code":  "2084",
        "meaning":  "Убивать",
        "az":  "Öldürmək",
        "tr":  "Öldürmek",
        "en":  "Kill",
        "es":  "Matar",
        "class":  "2",
        "notes":  "Вред"
    },
    {
        "code":  "2085",
        "meaning":  "Ранить",
        "az":  "Yaralamaq",
        "tr":  "Yaralamak",
        "en":  "Injure",
        "es":  "Herir",
        "class":  "2",
        "notes":  "Вред"
    },
    {
        "code":  "2086",
        "meaning":  "Включать",
        "az":  "Yandırmaq",
        "tr":  "Açmak",
        "en":  "Turn on",
        "es":  "Encender",
        "class":  "2",
        "notes":  "Техника"
    },
    {
        "code":  "2087",
        "meaning":  "Выключать",
        "az":  "Söndürmək",
        "tr":  "Kapatmak",
        "en":  "Turn off",
        "es":  "Apagar",
        "class":  "2",
        "notes":  "Техника"
    },
    {
        "code":  "2088",
        "meaning":  "Заряжать",
        "az":  "Enerji doldurmaq",
        "tr":  "Şarj etmek",
        "en":  "Charge",
        "es":  "Cargar",
        "class":  "2",
        "notes":  "Техника"
    },
    {
        "code":  "2089",
        "meaning":  "Использовать",
        "az":  "İstifadə etmək",
        "tr":  "Kullanmak",
        "en":  "Use",
        "es":  "Usar",
        "class":  "2",
        "notes":  "Применение"
    },
    {
        "code":  "2090",
        "meaning":  "Сохранять",
        "az":  "Saxlamaq",
        "tr":  "Kaydetmek",
        "en":  "Save",
        "es":  "Guardar",
        "class":  "2",
        "notes":  "Данные"
    },
    {
        "code":  "2091",
        "meaning":  "Удалять",
        "az":  "Silmək",
        "tr":  "Silmek",
        "en":  "Delete",
        "es":  "Eliminar",
        "class":  "2",
        "notes":  "Данные"
    },
    {
        "code":  "2092",
        "meaning":  "Зарабатывать",
        "az":  "Qazanmaq",
        "tr":  "Kazanmak",
        "en":  "Earn",
        "es":  "Ganar",
        "class":  "2",
        "notes":  "Доход"
    },
    {
        "code":  "2093",
        "meaning":  "Делиться",
        "az":  "Paylaşmaq",
        "tr":  "Paylaşmak",
        "en":  "Share",
        "es":  "Compartir",
        "class":  "2",
        "notes":  "Обмен"
    },
    {
        "code":  "2094",
        "meaning":  "Одалживать",
        "az":  "Borc vermək",
        "tr":  "Ödünç vermek",
        "en":  "Lend",
        "es":  "Prestar",
        "class":  "2",
        "notes":  "Долг"
    },
    {
        "code":  "2095",
        "meaning":  "Возвращать",
        "az":  "Qaytarmaq",
        "tr":  "Geri vermek",
        "en":  "Return",
        "es":  "Devolver",
        "class":  "2",
        "notes":  "Возврат долга или вещи"
    },
    {
        "code":  "2096",
        "meaning":  "Уговаривать",
        "az":  "Yola gətirmək",
        "tr":  "İkna etmek",
        "en":  "Persuade",
        "es":  "Convencer",
        "class":  "2",
        "notes":  "Убеждение"
    },
    {
        "code":  "2097",
        "meaning":  "Признаваться",
        "az":  "Etiraf etmək",
        "tr":  "İtiraf etmek",
        "en":  "Confess",
        "es":  "Confesar",
        "class":  "2",
        "notes":  "Искренность"
    },
    {
        "code":  "2098",
        "meaning":  "Врать",
        "az":  "Yalan danışmaq",
        "tr":  "Yalan söylemek",
        "en":  "Lie",
        "es":  "Mentir",
        "class":  "2",
        "notes":  "Ложь"
    },
    {
        "code":  "2099",
        "meaning":  "Жаловаться",
        "az":  "Şikayət etmək",
        "tr":  "Şikayet etmek",
        "en":  "Complain",
        "es":  "Quejarse",
        "class":  "2",
        "notes":  "Недовольство"
    },
    {
        "code":  "2100",
        "meaning":  "Печатать",
        "az":  "Çap etmək",
        "tr":  "Yazdırmak",
        "en":  "Print",
        "es":  "Imprimir",
        "class":  "2",
        "notes":  "Набор текста"
    },
    {
        "code":  "2101",
        "meaning":  "Оскорблять",
        "az":  "Təhqir etmək",
        "tr":  "Hakaret etmek",
        "en":  "Insult",
        "es":  "Insultar",
        "class":  "2",
        "notes":  "Конфликт"
    },
    {
        "code":  "2102",
        "meaning":  "Перебивать",
        "az":  "Sözünü kəsmək",
        "tr":  "Sözünü kesmek",
        "en":  "Interrupt",
        "es":  "Interrumpir",
        "class":  "2",
        "notes":  "Речь"
    },
    {
        "code":  "2103",
        "meaning":  "Различать",
        "az":  "Ayırd etmək",
        "tr":  "Ayırt etmek",
        "en":  "Distinguish",
        "es":  "Distinguir",
        "class":  "2",
        "notes":  "Анализ"
    },
    {
        "code":  "2104",
        "meaning":  "Наблюдать",
        "az":  "Müşahidə etmək",
        "tr":  "Gözlemlemek",
        "en":  "Observe",
        "es":  "Observar",
        "class":  "2",
        "notes":  "Внимание"
    },
    {
        "code":  "2105",
        "meaning":  "Изучать",
        "az":  "Araşdırmaq",
        "tr":  "İncelemek",
        "en":  "Explore",
        "es":  "Estudiar",
        "class":  "2",
        "notes":  "Исследование"
    },
    {
        "code":  "2106",
        "meaning":  "Пробовать",
        "az":  "Sınamaq",
        "tr":  "Denemek",
        "en":  "Try",
        "es":  "Probar",
        "class":  "2",
        "notes":  "Попытка"
    },
    {
        "code":  "2107",
        "meaning":  "Доказывать",
        "az":  "Sübut etmək",
        "tr":  "Kanıtlamak",
        "en":  "Prove",
        "es":  "Demostrar",
        "class":  "2",
        "notes":  "Аргументация"
    },
    {
        "code":  "2108",
        "meaning":  "Осознавать",
        "az":  "Dərk etmək",
        "tr":  "Farkına varmak",
        "en":  "Realize",
        "es":  "Darse cuenta",
        "class":  "2",
        "notes":  "Понимание"
    },
    {
        "code":  "2109",
        "meaning":  "Угадывать",
        "az":  "Tapmaq",
        "tr":  "Tahmin etmek",
        "en":  "Guess",
        "es":  "Acertar",
        "class":  "2",
        "notes":  "Интуиция"
    },
    {
        "code":  "2110",
        "meaning":  "Подслушивать",
        "az":  "Gizli dinləmək",
        "tr":  "Gizlice dinlemek",
        "en":  "Eavesdrop",
        "es":  "Espiar",
        "class":  "2",
        "notes":  "Слух"
    },
    {
        "code":  "2111",
        "meaning":  "Везти",
        "az":  "Aparmaq",
        "tr":  "Götürmek",
        "en":  "Transport",
        "es":  "Transportar",
        "class":  "2",
        "notes":  "На транспорте"
    },
    {
        "code":  "2112",
        "meaning":  "Ссориться",
        "az":  "Mübahisə etmək",
        "tr":  "Kavga etmek",
        "en":  "Quarrel",
        "es":  "Pelear",
        "class":  "2",
        "notes":  "Конфликт"
    },
    {
        "code":  "2113",
        "meaning":  "Мириться",
        "az":  "Barışmaq",
        "tr":  "Barışmak",
        "en":  "Make up",
        "es":  "Reconciliarse",
        "class":  "2",
        "notes":  "Примирение"
    },
    {
        "code":  "2114",
        "meaning":  "Обсуждать",
        "az":  "Müzakirə etmək",
        "tr":  "Tartışmak",
        "en":  "Discuss",
        "es":  "Discutir",
        "class":  "2",
        "notes":  "Диалог"
    },
    {
        "code":  "2115",
        "meaning":  "Поздравлять",
        "az":  "Təbrik etmək",
        "tr":  "Tebrik etmek",
        "en":  "Congratulate",
        "es":  "Felicitar",
        "class":  "2",
        "notes":  "Праздник"
    },
    {
        "code":  "2116",
        "meaning":  "Приглашать",
        "az":  "Dəvət etmək",
        "tr":  "Davet etmek",
        "en":  "Invite",
        "es":  "Invitar",
        "class":  "2",
        "notes":  "Гости"
    },
    {
        "code":  "2117",
        "meaning":  "Убегать",
        "az":  "Qaçmaq",
        "tr":  "Kaçmak",
        "en":  "Run away",
        "es":  "Huir",
        "class":  "2",
        "notes":  "Побег"
    },
    {
        "code":  "2118",
        "meaning":  "Ласкать",
        "az":  "Sığallamaq",
        "tr":  "Okşamak",
        "en":  "Caress",
        "es":  "Acariciar",
        "class":  "2",
        "notes":  "[Рукой] Нежно гладить рукой"
    },
    {
        "code":  "30",
        "meaning":  "Вода",
        "az":  "Su",
        "tr":  "Su",
        "en":  "Water",
        "es":  "Agua",
        "class":  "3",
        "notes":  "Ядро стихии и жидкости (мнемоника H20)"
    },
    {
        "code":  "31",
        "meaning":  "Еда",
        "az":  "Yemək",
        "tr":  "Yemek",
        "en":  "Food",
        "es":  "Comida",
        "class":  "3",
        "notes":  "Ядро питания"
    },
    {
        "code":  "32",
        "meaning":  "Одежда",
        "az":  "Geyim",
        "tr":  "Giyim",
        "en":  "Clothing",
        "es":  "Ropa",
        "class":  "3",
        "notes":  "Ядро гардероба"
    },
    {
        "code":  "33",
        "meaning":  "Вещь",
        "az":  "Əşya",
        "tr":  "Eşya",
        "en":  "Thing",
        "es":  "Cosa",
        "class":  "3",
        "notes":  "Ядро предмета"
    },
    {
        "code":  "34",
        "meaning":  "Дом",
        "az":  "Ev",
        "tr":  "Ev",
        "en":  "House",
        "es":  "Casa",
        "class":  "3",
        "notes":  "Ядро жилья"
    },
    {
        "code":  "35",
        "meaning":  "Город",
        "az":  "Şəhər",
        "tr":  "Şehir",
        "en":  "City",
        "es":  "Ciudad",
        "class":  "3",
        "notes":  "Ядро населённого пункта"
    },
    {
        "code":  "36",
        "meaning":  "Природа",
        "az":  "Təbiət",
        "tr":  "Doğa",
        "en":  "Nature",
        "es":  "Naturaleza",
        "class":  "3",
        "notes":  "Ядро окружающей среды"
    },
    {
        "code":  "37",
        "meaning":  "Дорога",
        "az":  "Yol",
        "tr":  "Yol",
        "en":  "Road",
        "es":  "Camino",
        "class":  "3",
        "notes":  "Ядро пути и движения"
    },
    {
        "code":  "38",
        "meaning":  "Устройство",
        "az":  "Cihaz",
        "tr":  "Cihaz",
        "en":  "Device",
        "es":  "Dispositivo",
        "class":  "3",
        "notes":  "Ядро гаджетов и техники"
    },
    {
        "code":  "39",
        "meaning":  "Дело",
        "az":  "İş",
        "tr":  "İş",
        "en":  "Matter",
        "es":  "Asunto",
        "class":  "3",
        "notes":  "Ядро понятий и здоровья"
    },
    {
        "code":  "300",
        "meaning":  "Питьевая вода",
        "az":  "İçməli su",
        "tr":  "İçme suyu",
        "en":  "Drinking water",
        "es":  "Agua potable",
        "class":  "3",
        "notes":  "Круглый якорь воды и напитков (H20)"
    },
    {
        "code":  "301",
        "meaning":  "Молоко",
        "az":  "Süd",
        "tr":  "Süt",
        "en":  "Milk",
        "es":  "Leche",
        "class":  "3",
        "notes":  "Напиток (базовый)"
    },
    {
        "code":  "302",
        "meaning":  "Чай",
        "az":  "Çay",
        "tr":  "Çay",
        "en":  "Tea",
        "es":  "Té",
        "class":  "3",
        "notes":  "Напиток (базовый)"
    },
    {
        "code":  "303",
        "meaning":  "Кофе",
        "az":  "Qəhvə",
        "tr":  "Kahve",
        "en":  "Coffee",
        "es":  "Café",
        "class":  "3",
        "notes":  "Напиток (базовый)"
    },
    {
        "code":  "304",
        "meaning":  "Сок",
        "az":  "Şirə",
        "tr":  "Meyve suyu",
        "en":  "Juice",
        "es":  "Zumo",
        "class":  "3",
        "notes":  "Основа для склеек ([Фрукт] + 304)"
    },
    {
        "code":  "305",
        "meaning":  "Алкоголь",
        "az":  "Alkoqol",
        "tr":  "Alkol",
        "en":  "Alcohol",
        "es":  "Alcohol",
        "class":  "3",
        "notes":  "Спиртное (0 305 = Безалкогольный)"
    },
    {
        "code":  "306",
        "meaning":  "Вино",
        "az":  "Şərab",
        "tr":  "Şarap",
        "en":  "Wine",
        "es":  "Vino",
        "class":  "3",
        "notes":  "Напиток"
    },
    {
        "code":  "307",
        "meaning":  "Пиво",
        "az":  "Pivə",
        "tr":  "Bira",
        "en":  "Beer",
        "es":  "Cerveza",
        "class":  "3",
        "notes":  "Напиток"
    },
    {
        "code":  "308",
        "meaning":  "Газировка",
        "az":  "Qazlı su",
        "tr":  "Gazoz",
        "en":  "Soda",
        "es":  "Refresco",
        "class":  "3",
        "notes":  "Лимонад и сладкая вода"
    },
    {
        "code":  "309",
        "meaning":  "Кефир",
        "az":  "Kefir",
        "tr":  "Kefir",
        "en":  "Kefir",
        "es":  "Kéfir",
        "class":  "3",
        "notes":  "Айран и кисломолочный напиток"
    },
    {
        "code":  "3000",
        "meaning":  "Напиток",
        "az":  "İçki",
        "tr":  "İçecek",
        "en":  "Drink",
        "es":  "Bebida",
        "class":  "3",
        "notes":  "Общее понятие питья"
    },
    {
        "code":  "3001",
        "meaning":  "Какао",
        "az":  "Kakao",
        "tr":  "Kakao",
        "en":  "Cocoa",
        "es":  "Cacao",
        "class":  "3",
        "notes":  "Горячий напиток"
    },
    {
        "code":  "3002",
        "meaning":  "Компот",
        "az":  "Kompot",
        "tr":  "Komposto",
        "en":  "Compote",
        "es":  "Compota",
        "class":  "3",
        "notes":  "Фруктовый отвар или морс"
    },
    {
        "code":  "3003",
        "meaning":  "Бульон",
        "az":  "Bulyon",
        "tr":  "Et suyu",
        "en":  "Broth",
        "es":  "Caldo",
        "class":  "3",
        "notes":  "Мясной или овощной отвар"
    },
    {
        "code":  "3004",
        "meaning":  "Кисель",
        "az":  "Kisel",
        "tr":  "Kisel",
        "en":  "Kissel",
        "es":  "Kisel",
        "class":  "3",
        "notes":  "Густой ягодный напиток"
    },
    {
        "code":  "3005",
        "meaning":  "Квас",
        "az":  "Kvas",
        "tr":  "Kvas",
        "en":  "Kvass",
        "es":  "Kvas",
        "class":  "3",
        "notes":  "Хлебный напиток"
    },
    {
        "code":  "3006",
        "meaning":  "Коктейль",
        "az":  "Kokteyl",
        "tr":  "Kokteyl",
        "en":  "Cocktail",
        "es":  "Cóctel",
        "class":  "3",
        "notes":  "Смесь напитков или смузи"
    },
    {
        "code":  "3007",
        "meaning":  "Сироп",
        "az":  "Şərbət",
        "tr":  "Şurup",
        "en":  "Syrup",
        "es":  "Jarabe",
        "class":  "3",
        "notes":  "Сладкий концентрат"
    },
    {
        "code":  "3008",
        "meaning":  "Лёд",
        "az":  "Buz",
        "tr":  "Buz",
        "en":  "Ice",
        "es":  "Hielo",
        "class":  "3",
        "notes":  "Пищевой лёд"
    },
    {
        "code":  "3017",
        "meaning":  "Чай чёрный",
        "az":  "Qara çay",
        "tr":  "Siyah çay",
        "en":  "Black tea",
        "es":  "Té negro",
        "class":  "3",
        "notes":  "Цепочка чая"
    },
    {
        "code":  "3018",
        "meaning":  "Чай зелёный",
        "az":  "Yaşıl çay",
        "tr":  "Yeşil çay",
        "en":  "Green tea",
        "es":  "Té verde",
        "class":  "3",
        "notes":  "Цепочка чая"
    },
    {
        "code":  "3019",
        "meaning":  "Заварка",
        "az":  "Dəmləmə",
        "tr":  "Demlik çay",
        "en":  "Tea leaves",
        "es":  "Hojas de té",
        "class":  "3",
        "notes":  "Чайный пакетик или лист"
    },
    {
        "code":  "3020",
        "meaning":  "Кофе растворимый",
        "az":  "Həll olan qəhvə",
        "tr":  "Hazır kahve",
        "en":  "Instant coffee",
        "es":  "Café soluble",
        "class":  "3",
        "notes":  "Цепочка кофе"
    },
    {
        "code":  "3021",
        "meaning":  "Кофе зерновой",
        "az":  "Dənəli qəhvə",
        "tr":  "Çekirdek kahve",
        "en":  "Coffee beans",
        "es":  "Café en grano",
        "class":  "3",
        "notes":  "Молотый или в зёрнах"
    },
    {
        "code":  "3022",
        "meaning":  "Кофе с молоком",
        "az":  "Südlü qəhvə",
        "tr":  "Sütlü kahve",
        "en":  "Coffee with milk",
        "es":  "Café con leche",
        "class":  "3",
        "notes":  "Или склейка 303 301"
    },
    {
        "code":  "310",
        "meaning":  "Блюдо",
        "az":  "Xörək",
        "tr":  "Yemek tabağı",
        "en":  "Dish",
        "es":  "Plato",
        "class":  "3",
        "notes":  "Круглый якорь еды и приёма пищи"
    },
    {
        "code":  "311",
        "meaning":  "Хлеб",
        "az":  "Çörək",
        "tr":  "Ekmek",
        "en":  "Bread",
        "es":  "Pan",
        "class":  "3",
        "notes":  "Продукт (топ-частота)"
    },
    {
        "code":  "312",
        "meaning":  "Мясо",
        "az":  "Ət",
        "tr":  "Et",
        "en":  "Meat",
        "es":  "Carne",
        "class":  "3",
        "notes":  "Продукт (топ-частота; 312 461 = Курятина"
    },
    {
        "code":  "313",
        "meaning":  "Рыба",
        "az":  "Balıq",
        "tr":  "Balık",
        "en":  "Fish",
        "es":  "Pescado",
        "class":  "3",
        "notes":  "Продукт питания"
    },
    {
        "code":  "314",
        "meaning":  "Овощи",
        "az":  "Tərəvəz",
        "tr":  "Sebze",
        "en":  "Vegetables",
        "es":  "Verduras",
        "class":  "3",
        "notes":  "Продукт (топ-частота)"
    },
    {
        "code":  "315",
        "meaning":  "Фрукты",
        "az":  "Meyvə",
        "tr":  "Meyve",
        "en":  "Fruits",
        "es":  "Frutas",
        "class":  "3",
        "notes":  "Продукт (топ-частота)"
    },
    {
        "code":  "316",
        "meaning":  "Яйцо",
        "az":  "Yumurta",
        "tr":  "Yumurta",
        "en":  "Egg",
        "es":  "Huevo",
        "class":  "3",
        "notes":  "Продукт (топ-частота)"
    },
    {
        "code":  "317",
        "meaning":  "Сыр",
        "az":  "Pendir",
        "tr":  "Peynir",
        "en":  "Cheese",
        "es":  "Queso",
        "class":  "3",
        "notes":  "Продукт (топ-частота)"
    },
    {
        "code":  "318",
        "meaning":  "Масло",
        "az":  "Yağ",
        "tr":  "Yağ",
        "en":  "Butter",
        "es":  "Mantequilla",
        "class":  "3",
        "notes":  "Сливочное или растительное"
    },
    {
        "code":  "319",
        "meaning":  "Десерт",
        "az":  "Desert",
        "tr":  "Tatlı",
        "en":  "Dessert",
        "es":  "Postre",
        "class":  "3",
        "notes":  "Сладости"
    },
    {
        "code":  "3100",
        "meaning":  "Яблоко",
        "az":  "Alma",
        "tr":  "Elma",
        "en":  "Apple",
        "es":  "Manzana",
        "class":  "3",
        "notes":  "Фрукт"
    },
    {
        "code":  "3101",
        "meaning":  "Банан",
        "az":  "Banan",
        "tr":  "Muz",
        "en":  "Banana",
        "es":  "Plátano",
        "class":  "3",
        "notes":  "Фрукт"
    },
    {
        "code":  "3102",
        "meaning":  "Лимон",
        "az":  "Limon",
        "tr":  "Limon",
        "en":  "Lemon",
        "es":  "Limón",
        "class":  "3",
        "notes":  "Цитрус"
    },
    {
        "code":  "3103",
        "meaning":  "Апельсин",
        "az":  "Portağal",
        "tr":  "Portakal",
        "en":  "Orange",
        "es":  "Naranja",
        "class":  "3",
        "notes":  "Цитрус"
    },
    {
        "code":  "3104",
        "meaning":  "Помидор",
        "az":  "Pomidor",
        "tr":  "Domates",
        "en":  "Tomato",
        "es":  "Tomate",
        "class":  "3",
        "notes":  "Овощ"
    },
    {
        "code":  "3105",
        "meaning":  "Огурец",
        "az":  "Xiyar",
        "tr":  "Salatalık",
        "en":  "Cucumber",
        "es":  "Pepino",
        "class":  "3",
        "notes":  "Овощ"
    },
    {
        "code":  "3106",
        "meaning":  "Лук",
        "az":  "Soğan",
        "tr":  "Soğan",
        "en":  "Onion",
        "es":  "Cebolla",
        "class":  "3",
        "notes":  "Овощ"
    },
    {
        "code":  "3107",
        "meaning":  "Чеснок",
        "az":  "Sarımsaq",
        "tr":  "Sarımsak",
        "en":  "Garlic",
        "es":  "Ajo",
        "class":  "3",
        "notes":  "Овощ"
    },
    {
        "code":  "3108",
        "meaning":  "Картофель",
        "az":  "Kartof",
        "tr":  "Patates",
        "en":  "Potato",
        "es":  "Patata",
        "class":  "3",
        "notes":  "Овощ"
    },
    {
        "code":  "3110",
        "meaning":  "Колбаса",
        "az":  "Kolbasa",
        "tr":  "Sucuk",
        "en":  "Sausage",
        "es":  "Embutido",
        "class":  "3",
        "notes":  "Мясной продукт"
    },
    {
        "code":  "3111",
        "meaning":  "Сосиски",
        "az":  "Sosis",
        "tr":  "Sosis",
        "en":  "Hot dogs",
        "es":  "Salchichas",
        "class":  "3",
        "notes":  "Мясной продукт"
    },
    {
        "code":  "3112",
        "meaning":  "Суп",
        "az":  "Şorba",
        "tr":  "Çorba",
        "en":  "Soup",
        "es":  "Sopa",
        "class":  "3",
        "notes":  "Первое блюдо"
    },
    {
        "code":  "3113",
        "meaning":  "Рис",
        "az":  "Düyü",
        "tr":  "Pirinç",
        "en":  "Rice",
        "es":  "Arroz",
        "class":  "3",
        "notes":  "Крупа"
    },
    {
        "code":  "3114",
        "meaning":  "Каша",
        "az":  "Sıyıq",
        "tr":  "Lapa",
        "en":  "Porridge",
        "es":  "Gachas",
        "class":  "3",
        "notes":  "Крупа и злаки"
    },
    {
        "code":  "3115",
        "meaning":  "Макароны",
        "az":  "Makaron",
        "tr":  "Makarna",
        "en":  "Pasta",
        "es":  "Pasta",
        "class":  "3",
        "notes":  "Паста"
    },
    {
        "code":  "3116",
        "meaning":  "Сахар",
        "az":  "Şəkər",
        "tr":  "Şeker",
        "en":  "Sugar",
        "es":  "Azúcar",
        "class":  "3",
        "notes":  "Сладкий продукт"
    },
    {
        "code":  "3117",
        "meaning":  "Соль",
        "az":  "Duz",
        "tr":  "Tuz",
        "en":  "Salt",
        "es":  "Sal",
        "class":  "3",
        "notes":  "Пищевая соль"
    },
    {
        "code":  "3118",
        "meaning":  "Специи",
        "az":  "Ədviyyat",
        "tr":  "Baharat",
        "en":  "Spices",
        "es":  "Especias",
        "class":  "3",
        "notes":  "Приправа"
    },
    {
        "code":  "3119",
        "meaning":  "Шоколад",
        "az":  "Şokolad",
        "tr":  "Çikolata",
        "en":  "Chocolate",
        "es":  "Chocolate",
        "class":  "3",
        "notes":  "Сладость"
    },
    {
        "code":  "3120",
        "meaning":  "Конфеты",
        "az":  "Konfet",
        "tr":  "Şekerleme",
        "en":  "Candies",
        "es":  "Caramelos",
        "class":  "3",
        "notes":  "Сладость"
    },
    {
        "code":  "3121",
        "meaning":  "Торт",
        "az":  "Tort",
        "tr":  "Pasta",
        "en":  "Cake",
        "es":  "Tarta",
        "class":  "3",
        "notes":  "Кондитерское изделие"
    },
    {
        "code":  "3122",
        "meaning":  "Пирожок",
        "az":  "Pirojki",
        "tr":  "Poğaça",
        "en":  "Pie",
        "es":  "Empanadilla",
        "class":  "3",
        "notes":  "Выпечка"
    },
    {
        "code":  "3123",
        "meaning":  "Мороженое",
        "az":  "Dondurma",
        "tr":  "Dondurma",
        "en":  "Ice cream",
        "es":  "Helado",
        "class":  "3",
        "notes":  "Холодный десерт"
    },
    {
        "code":  "3124",
        "meaning":  "Орехи",
        "az":  "Qoz-fındıq",
        "tr":  "Kuruyemiş",
        "en":  "Nuts",
        "es":  "Frutos secos",
        "class":  "3",
        "notes":  "Плоды"
    },
    {
        "code":  "3125",
        "meaning":  "Мёд",
        "az":  "Bal",
        "tr":  "Bal",
        "en":  "Honey",
        "es":  "Miel",
        "class":  "3",
        "notes":  "Пчелиный продукт"
    },
    {
        "code":  "3126",
        "meaning":  "Варенье",
        "az":  "Mürəbbə",
        "tr":  "Reçel",
        "en":  "Jam",
        "es":  "Mermelada",
        "class":  "3",
        "notes":  "Джем и повидло"
    },
    {
        "code":  "3127",
        "meaning":  "Соус",
        "az":  "Sous",
        "tr":  "Sos",
        "en":  "Sauce",
        "es":  "Salsa",
        "class":  "3",
        "notes":  "Заправка к блюду"
    },
    {
        "code":  "3128",
        "meaning":  "Кетчуп",
        "az":  "Ketçup",
        "tr":  "Ketçap",
        "en":  "Ketchup",
        "es":  "Kétchup",
        "class":  "3",
        "notes":  "Томатный соус"
    },
    {
        "code":  "3129",
        "meaning":  "Майонез",
        "az":  "Mayonez",
        "tr":  "Mayonez",
        "en":  "Mayonnaise",
        "es":  "Mayonesa",
        "class":  "3",
        "notes":  "Белый соус"
    },
    {
        "code":  "3130",
        "meaning":  "Творог",
        "az":  "Kəsmik",
        "tr":  "Lor peyniri",
        "en":  "Cottage cheese",
        "es":  "Requesón",
        "class":  "3",
        "notes":  "Кисломолочный продукт"
    },
    {
        "code":  "3131",
        "meaning":  "Мука",
        "az":  "Un",
        "tr":  "Un",
        "en":  "Flour",
        "es":  "Harina",
        "class":  "3",
        "notes":  "Основа для теста"
    },
    {
        "code":  "3132",
        "meaning":  "Завтрак",
        "az":  "Səhər yeməyi",
        "tr":  "Kahvaltı",
        "en":  "Breakfast",
        "es":  "Desayuno",
        "class":  "3",
        "notes":  "Утренний приём пищи"
    },
    {
        "code":  "3133",
        "meaning":  "Обед",
        "az":  "Nahar",
        "tr":  "Öğle yemeği",
        "en":  "Lunch",
        "es":  "Almuerzo",
        "class":  "3",
        "notes":  "Дневной приём пищи"
    },
    {
        "code":  "3134",
        "meaning":  "Ужин",
        "az":  "Şam yeməyi",
        "tr":  "Akşam yemeği",
        "en":  "Dinner",
        "es":  "Cena",
        "class":  "3",
        "notes":  "Вечерний приём пищи"
    },
    {
        "code":  "320",
        "meaning":  "Гардероб",
        "az":  "Qarderob",
        "tr":  "Gardırop",
        "en":  "Wardrobe",
        "es":  "Guardarropa",
        "class":  "3",
        "notes":  "Круглый якорь комплекта одежды"
    },
    {
        "code":  "321",
        "meaning":  "Шапка",
        "az":  "Papaq",
        "tr":  "Şapka",
        "en":  "Hat",
        "es":  "Gorro",
        "class":  "3",
        "notes":  "Этаж 1: Голова и шея"
    },
    {
        "code":  "322",
        "meaning":  "Куртка",
        "az":  "Gödəkcə",
        "tr":  "Ceket",
        "en":  "Jacket",
        "es":  "Chaqueta",
        "class":  "3",
        "notes":  "Этаж 2: Верхняя одежда"
    },
    {
        "code":  "323",
        "meaning":  "Рубашка",
        "az":  "Köynək",
        "tr":  "Gömlek",
        "en":  "Shirt",
        "es":  "Camisa",
        "class":  "3",
        "notes":  "Этаж 3: Торс и плечи"
    },
    {
        "code":  "324",
        "meaning":  "Нижнее бельё",
        "az":  "Alt paltarı",
        "tr":  "İç çamaşırı",
        "en":  "Underwear",
        "es":  "Ropa interior",
        "class":  "3",
        "notes":  "Этаж 4: Пояс и бельё"
    },
    {
        "code":  "325",
        "meaning":  "Брюки",
        "az":  "Şalvar",
        "tr":  "Pantolon",
        "en":  "Trousers",
        "es":  "Pantalones",
        "class":  "3",
        "notes":  "Этаж 5: Ноги"
    },
    {
        "code":  "326",
        "meaning":  "Костюм",
        "az":  "Kostyum",
        "tr":  "Takım elbise",
        "en":  "Suit",
        "es":  "Traje",
        "class":  "3",
        "notes":  "Этаж 6: Полный образ (после ног)"
    },
    {
        "code":  "327",
        "meaning":  "Носки",
        "az":  "Corab",
        "tr":  "Çorap",
        "en":  "Socks",
        "es":  "Calcetines",
        "class":  "3",
        "notes":  "Этаж 7: Стопы и обувь"
    },
    {
        "code":  "328",
        "meaning":  "Сумка",
        "az":  "Çanta",
        "tr":  "Çanta",
        "en":  "Bag",
        "es":  "Bolso",
        "class":  "3",
        "notes":  "Этаж 8: Руки и сумки"
    },
    {
        "code":  "329",
        "meaning":  "Ткань",
        "az":  "Parça",
        "tr":  "Kumaş",
        "en":  "Fabric",
        "es":  "Tela",
        "class":  "3",
        "notes":  "Этаж 9: Материалы и фурнитура"
    },
    {
        "code":  "3210",
        "meaning":  "Кепка",
        "az":  "Kepka",
        "tr":  "Kep",
        "en":  "Cap",
        "es":  "Gorra",
        "class":  "3",
        "notes":  "Голова"
    },
    {
        "code":  "3211",
        "meaning":  "Капюшон",
        "az":  "Başlıq",
        "tr":  "Kapüşon",
        "en":  "Hood",
        "es":  "Capucha",
        "class":  "3",
        "notes":  "Голова"
    },
    {
        "code":  "3212",
        "meaning":  "Очки",
        "az":  "Eynək",
        "tr":  "Gözlük",
        "en":  "Glasses",
        "es":  "Gafas",
        "class":  "3",
        "notes":  "Лицо (солнцезащитные = 362 3212)"
    },
    {
        "code":  "3213",
        "meaning":  "Маска",
        "az":  "Maska",
        "tr":  "Maske",
        "en":  "Mask",
        "es":  "Mascarilla",
        "class":  "3",
        "notes":  "Защитная или медицинская"
    },
    {
        "code":  "3214",
        "meaning":  "Шарф",
        "az":  "Şərf",
        "tr":  "Atkı",
        "en":  "Scarf",
        "es":  "Bufanda",
        "class":  "3",
        "notes":  "Шея"
    },
    {
        "code":  "3215",
        "meaning":  "Галстук",
        "az":  "Qalstuk",
        "tr":  "Kravat",
        "en":  "Tie",
        "es":  "Corbata",
        "class":  "3",
        "notes":  "Шея"
    },
    {
        "code":  "3216",
        "meaning":  "Платок",
        "az":  "Yaylıq",
        "tr":  "Eşarp",
        "en":  "Kerchief",
        "es":  "Pañuelo",
        "class":  "3",
        "notes":  "Голова и шея"
    },
    {
        "code":  "3220",
        "meaning":  "Пальто",
        "az":  "Palto",
        "tr":  "Palto",
        "en":  "Coat",
        "es":  "Abrigo",
        "class":  "3",
        "notes":  "Верхняя одежда"
    },
    {
        "code":  "3221",
        "meaning":  "Плащ",
        "az":  "Plaş",
        "tr":  "Yağmurluk",
        "en":  "Raincoat",
        "es":  "Impermeable",
        "class":  "3",
        "notes":  "Ветровка и дождевик"
    },
    {
        "code":  "3222",
        "meaning":  "Шуба",
        "az":  "Kürk",
        "tr":  "Kürk",
        "en":  "Fur coat",
        "es":  "Abrigo de piel",
        "class":  "3",
        "notes":  "Меховая одежда"
    },
    {
        "code":  "3223",
        "meaning":  "Пуховик",
        "az":  "Puxovik",
        "tr":  "Şişme mont",
        "en":  "Down jacket",
        "es":  "Plumífero",
        "class":  "3",
        "notes":  "Зимняя куртка"
    },
    {
        "code":  "3230",
        "meaning":  "Футболка",
        "az":  "Futbolka",
        "tr":  "Tişört",
        "en":  "T-shirt",
        "es":  "Camiseta",
        "class":  "3",
        "notes":  "Торс"
    },
    {
        "code":  "3231",
        "meaning":  "Свитер",
        "az":  "Sviter",
        "tr":  "Kazak",
        "en":  "Sweater",
        "es":  "Suéter",
        "class":  "3",
        "notes":  "Тёплая кофта"
    },
    {
        "code":  "3232",
        "meaning":  "Толстовка",
        "az":  "Tolstovka",
        "tr":  "Kapüşonlu üst",
        "en":  "Hoodie",
        "es":  "Sudadera",
        "class":  "3",
        "notes":  "Худи"
    },
    {
        "code":  "3233",
        "meaning":  "Пиджак",
        "az":  "Pencək",
        "tr":  "Blazer",
        "en":  "Blazer",
        "es":  "Americana",
        "class":  "3",
        "notes":  "Жакет"
    },
    {
        "code":  "3234",
        "meaning":  "Майка",
        "az":  "Mayka",
        "tr":  "Atlet",
        "en":  "Tank top",
        "es":  "Camiseta sin mangas",
        "class":  "3",
        "notes":  "Топ"
    },
    {
        "code":  "3235",
        "meaning":  "Жилет",
        "az":  "Jilet",
        "tr":  "Yelek",
        "en":  "Vest",
        "es":  "Chaleco",
        "class":  "3",
        "notes":  "Безрукавка"
    },
    {
        "code":  "3240",
        "meaning":  "Купальник",
        "az":  "Çimərlik geyimi",
        "tr":  "Mayo",
        "en":  "Swimsuit",
        "es":  "Bañador",
        "class":  "3",
        "notes":  "Пляжная одежда и плавки"
    },
    {
        "code":  "3241",
        "meaning":  "Термобельё",
        "az":  "Termal alt paltarı",
        "tr":  "Termal içlik",
        "en":  "Thermal underwear",
        "es":  "Ropa térmica",
        "class":  "3",
        "notes":  "Тёплое бельё"
    },
    {
        "code":  "3242",
        "meaning":  "Ремень",
        "az":  "Kəmər",
        "tr":  "Kemer",
        "en":  "Belt",
        "es":  "Cinturón",
        "class":  "3",
        "notes":  "Пояс"
    },
    {
        "code":  "3243",
        "meaning":  "Трусы",
        "az":  "Tuman",
        "tr":  "Külot",
        "en":  "Underpants",
        "es":  "Calzoncillos",
        "class":  "3",
        "notes":  "Нижнее бельё"
    },
    {
        "code":  "3244",
        "meaning":  "Бюстгальтер",
        "az":  "Büstqalter",
        "tr":  "Sütyen",
        "en":  "Bra",
        "es":  "Sujetador",
        "class":  "3",
        "notes":  "Женское бельё (мнемонический якорь)"
    },
    {
        "code":  "3250",
        "meaning":  "Джинсы",
        "az":  "Cins şalvar",
        "tr":  "Kot pantolon",
        "en":  "Jeans",
        "es":  "Vaqueros",
        "class":  "3",
        "notes":  "Ноги"
    },
    {
        "code":  "3251",
        "meaning":  "Шорты",
        "az":  "Şort",
        "tr":  "Şort",
        "en":  "Shorts",
        "es":  "Pantalones cortos",
        "class":  "3",
        "notes":  "Ноги"
    },
    {
        "code":  "3260",
        "meaning":  "Платье",
        "az":  "Don",
        "tr":  "Elbise",
        "en":  "Dress",
        "es":  "Vestido",
        "class":  "3",
        "notes":  "Полный образ"
    },
    {
        "code":  "3261",
        "meaning":  "Юбка",
        "az":  "Ətək",
        "tr":  "Etek",
        "en":  "Skirt",
        "es":  "Falda",
        "class":  "3",
        "notes":  "Полный образ"
    },
    {
        "code":  "3262",
        "meaning":  "Комбинезон",
        "az":  "Kombinezon",
        "tr":  "Tulum",
        "en":  "Overalls",
        "es":  "Mono",
        "class":  "3",
        "notes":  "Спортивный костюм"
    },
    {
        "code":  "3263",
        "meaning":  "Пижама",
        "az":  "Pijama",
        "tr":  "Pijama",
        "en":  "Pajamas",
        "es":  "Pijama",
        "class":  "3",
        "notes":  "Одежда для сна"
    },
    {
        "code":  "3264",
        "meaning":  "Халат",
        "az":  "Xalat",
        "tr":  "Sabahlık",
        "en":  "Bathrobe",
        "es":  "Bata",
        "class":  "3",
        "notes":  "Домашняя одежда"
    },
    {
        "code":  "3270",
        "meaning":  "Колготки",
        "az":  "Kolqotka",
        "tr":  "Külotlu çorap",
        "en":  "Tights",
        "es":  "Medias",
        "class":  "3",
        "notes":  "Чулки"
    },
    {
        "code":  "3271",
        "meaning":  "Обувь",
        "az":  "Ayaqqabı",
        "tr":  "Ayakkabı",
        "en":  "Shoes",
        "es":  "Calzado",
        "class":  "3",
        "notes":  "Общее понятие обуви"
    },
    {
        "code":  "3272",
        "meaning":  "Кроссовки",
        "az":  "İdman ayaqqabısı",
        "tr":  "Spor ayakkabı",
        "en":  "Sneakers",
        "es":  "Zapatillas",
        "class":  "3",
        "notes":  "Спортивная обувь"
    },
    {
        "code":  "3273",
        "meaning":  "Туфли",
        "az":  "Tufli",
        "tr":  "Klasik ayakkabı",
        "en":  "Dress shoes",
        "es":  "Zapatos",
        "class":  "3",
        "notes":  "Классическая обувь"
    },
    {
        "code":  "3274",
        "meaning":  "Сапоги",
        "az":  "Çəkmə",
        "tr":  "Çizme",
        "en":  "Boots",
        "es":  "Botas",
        "class":  "3",
        "notes":  "Высокая обувь"
    },
    {
        "code":  "3275",
        "meaning":  "Ботинки",
        "az":  "Botinka",
        "tr":  "Bot",
        "en":  "Ankle boots",
        "es":  "Botines",
        "class":  "3",
        "notes":  "Демисезонная обувь"
    },
    {
        "code":  "3276",
        "meaning":  "Сандалии",
        "az":  "Səndəl",
        "tr":  "Sandalet",
        "en":  "Sandals",
        "es":  "Sandalias",
        "class":  "3",
        "notes":  "Летняя обувь"
    },
    {
        "code":  "3277",
        "meaning":  "Тапочки",
        "az":  "Ev başmağı",
        "tr":  "Terlik",
        "en":  "Slippers",
        "es":  "Zapatillas de casa",
        "class":  "3",
        "notes":  "Домашняя обувь"
    },
    {
        "code":  "3278",
        "meaning":  "Шнурки",
        "az":  "Bağ",
        "tr":  "Ayakkabı bağcığı",
        "en":  "Shoelaces",
        "es":  "Cordones",
        "class":  "3",
        "notes":  "Детали обуви и стельки"
    },
    {
        "code":  "3280",
        "meaning":  "Перчатки",
        "az":  "Əlcək",
        "tr":  "Eldiven",
        "en":  "Gloves",
        "es":  "Guantes",
        "class":  "3",
        "notes":  "Руки и варежки"
    },
    {
        "code":  "3281",
        "meaning":  "Наручные часы",
        "az":  "Qol saatı",
        "tr":  "Kol saati",
        "en":  "Wristwatch",
        "es":  "Reloj de pulsera",
        "class":  "3",
        "notes":  "Аксессуар на руку"
    },
    {
        "code":  "3282",
        "meaning":  "Зонт",
        "az":  "Çətir",
        "tr":  "Şemsiye",
        "en":  "Umbrella",
        "es":  "Paraguas",
        "class":  "3",
        "notes":  "Защита от дождя"
    },
    {
        "code":  "3283",
        "meaning":  "Кошелёк",
        "az":  "Pulqabı",
        "tr":  "Cüzdan",
        "en":  "Wallet",
        "es":  "Cartera",
        "class":  "3",
        "notes":  "Для денег и карт"
    },
    {
        "code":  "3284",
        "meaning":  "Украшение",
        "az":  "Bəzək əşyası",
        "tr":  "Takı",
        "en":  "Jewelry",
        "es":  "Joya",
        "class":  "3",
        "notes":  "Кольцо или аксессуар"
    },
    {
        "code":  "3285",
        "meaning":  "Рюкзак",
        "az":  "Bel çantası",
        "tr":  "Sırt çantası",
        "en":  "Backpack",
        "es":  "Mochila",
        "class":  "3",
        "notes":  "Заплечная сумка"
    },
    {
        "code":  "3290",
        "meaning":  "Хлопок",
        "az":  "Pambıq",
        "tr":  "Pamuk",
        "en":  "Cotton",
        "es":  "Algodón",
        "class":  "3",
        "notes":  "Материал"
    },
    {
        "code":  "3291",
        "meaning":  "Шерсть",
        "az":  "Yun",
        "tr":  "Yün",
        "en":  "Wool",
        "es":  "Lana",
        "class":  "3",
        "notes":  "Материал"
    },
    {
        "code":  "3292",
        "meaning":  "Кожа",
        "az":  "Dəri",
        "tr":  "Deri",
        "en":  "Leather",
        "es":  "Cuero",
        "class":  "3",
        "notes":  "[Материал] Натуральная или искусственная кожа"
    },
    {
        "code":  "3293",
        "meaning":  "Шёлк",
        "az":  "İpək",
        "tr":  "İpek",
        "en":  "Silk",
        "es":  "Seda",
        "class":  "3",
        "notes":  "Материал"
    },
    {
        "code":  "3294",
        "meaning":  "Синтетика",
        "az":  "Sintetika",
        "tr":  "Sentetik",
        "en":  "Synthetics",
        "es":  "Sintético",
        "class":  "3",
        "notes":  "Материал"
    },
    {
        "code":  "3295",
        "meaning":  "Мех",
        "az":  "Xəz",
        "tr":  "Kürk",
        "en":  "Fur",
        "es":  "Piel",
        "class":  "3",
        "notes":  "Материал"
    },
    {
        "code":  "3296",
        "meaning":  "Пуговица",
        "az":  "Düymə",
        "tr":  "Düğme",
        "en":  "Button",
        "es":  "Botón",
        "class":  "3",
        "notes":  "Фурнитура и молния"
    },
    {
        "code":  "330",
        "meaning":  "Посуда",
        "az":  "Qab-qacaq",
        "tr":  "Mutfak eşyası",
        "en":  "Tableware",
        "es":  "Vajilla",
        "class":  "3",
        "notes":  "Круглый якорь посуды и быта"
    },
    {
        "code":  "331",
        "meaning":  "Стол",
        "az":  "Masa",
        "tr":  "Masa",
        "en":  "Table",
        "es":  "Mesa",
        "class":  "3",
        "notes":  "Мебель (топ-частота)"
    },
    {
        "code":  "332",
        "meaning":  "Стул",
        "az":  "Stul",
        "tr":  "Sandalye",
        "en":  "Chair",
        "es":  "Silla",
        "class":  "3",
        "notes":  "Мебель (топ-частота)"
    },
    {
        "code":  "333",
        "meaning":  "Кровать",
        "az":  "Çarpayı",
        "tr":  "Yatak",
        "en":  "Bed",
        "es":  "Cama",
        "class":  "3",
        "notes":  "Мебель для сна"
    },
    {
        "code":  "334",
        "meaning":  "Ключ",
        "az":  "Açar",
        "tr":  "Anahtar",
        "en":  "Key",
        "es":  "Llave",
        "class":  "3",
        "notes":  "Бытовой предмет (топ-частота)"
    },
    {
        "code":  "335",
        "meaning":  "Книга",
        "az":  "Kitab",
        "tr":  "Kitap",
        "en":  "Book",
        "es":  "Libro",
        "class":  "3",
        "notes":  "Чтение (поднято по частотности)"
    },
    {
        "code":  "336",
        "meaning":  "Бумага",
        "az":  "Kağız",
        "tr":  "Kağıt",
        "en":  "Paper",
        "es":  "Papel",
        "class":  "3",
        "notes":  "Материал для письма"
    },
    {
        "code":  "337",
        "meaning":  "Чашка",
        "az":  "Fincan",
        "tr":  "Fincan",
        "en":  "Cup",
        "es":  "Taza",
        "class":  "3",
        "notes":  "Кружка (поднято по частотности)"
    },
    {
        "code":  "338",
        "meaning":  "Тарелка",
        "az":  "Boşqab",
        "tr":  "Tabak",
        "en":  "Plate",
        "es":  "Plato",
        "class":  "3",
        "notes":  "Посуда (поднято по частотности)"
    },
    {
        "code":  "339",
        "meaning":  "Подарок",
        "az":  "Hədiyyə",
        "tr":  "Hediye",
        "en":  "Gift",
        "es":  "Regalo",
        "class":  "3",
        "notes":  "20 339 = Дарить"
    },
    {
        "code":  "3300",
        "meaning":  "Нож",
        "az":  "Bıçaq",
        "tr":  "Bıçak",
        "en":  "Knife",
        "es":  "Cuchillo",
        "class":  "3",
        "notes":  "Столовый прибор"
    },
    {
        "code":  "3301",
        "meaning":  "Вилка",
        "az":  "Çəngəl",
        "tr":  "Çatal",
        "en":  "Fork",
        "es":  "Tenedor",
        "class":  "3",
        "notes":  "Столовый прибор"
    },
    {
        "code":  "3302",
        "meaning":  "Ложка",
        "az":  "Qaşıq",
        "tr":  "Kaşık",
        "en":  "Spoon",
        "es":  "Cuchara",
        "class":  "3",
        "notes":  "Столовый прибор"
    },
    {
        "code":  "3303",
        "meaning":  "Стакан",
        "az":  "Stəkan",
        "tr":  "Bardak",
        "en":  "Glass",
        "es":  "Vaso",
        "class":  "3",
        "notes":  "Посуда для питья"
    },
    {
        "code":  "3304",
        "meaning":  "Бутылка",
        "az":  "Şüşə",
        "tr":  "Şişe",
        "en":  "Bottle",
        "es":  "Botella",
        "class":  "3",
        "notes":  "Ёмкость"
    },
    {
        "code":  "3305",
        "meaning":  "Кастрюля",
        "az":  "Qazan",
        "tr":  "Tencere",
        "en":  "Pot",
        "es":  "Olla",
        "class":  "3",
        "notes":  "Кухонная посуда"
    },
    {
        "code":  "3306",
        "meaning":  "Сковорода",
        "az":  "Tava",
        "tr":  "Tava",
        "en":  "Frying pan",
        "es":  "Sartén",
        "class":  "3",
        "notes":  "Кухонная посуда"
    },
    {
        "code":  "3307",
        "meaning":  "Подушка",
        "az":  "Yastıq",
        "tr":  "Yastık",
        "en":  "Pillow",
        "es":  "Almohada",
        "class":  "3",
        "notes":  "Постельная принадлежность"
    },
    {
        "code":  "3308",
        "meaning":  "Одеяло",
        "az":  "Yorğan",
        "tr":  "Yorgan",
        "en":  "Blanket",
        "es":  "Manta",
        "class":  "3",
        "notes":  "Постельная принадлежность"
    },
    {
        "code":  "3309",
        "meaning":  "Полотенце",
        "az":  "Dəsmal",
        "tr":  "Havlu",
        "en":  "Towel",
        "es":  "Toalla",
        "class":  "3",
        "notes":  "Гигиена"
    },
    {
        "code":  "3310",
        "meaning":  "Мыло",
        "az":  "Sabun",
        "tr":  "Sabun",
        "en":  "Soap",
        "es":  "Jabón",
        "class":  "3",
        "notes":  "Гигиена"
    },
    {
        "code":  "3311",
        "meaning":  "Шампунь",
        "az":  "Şampun",
        "tr":  "Şampuan",
        "en":  "Shampoo",
        "es":  "Champú",
        "class":  "3",
        "notes":  "Гигиена"
    },
    {
        "code":  "3312",
        "meaning":  "Зубная щётка",
        "az":  "Diş fırçası",
        "tr":  "Diş fırçası",
        "en":  "Toothbrush",
        "es":  "Cepillo de dientes",
        "class":  "3",
        "notes":  "Гигиена"
    },
    {
        "code":  "3313",
        "meaning":  "Зубная паста",
        "az":  "Diş məcunu",
        "tr":  "Diş macunu",
        "en":  "Toothpaste",
        "es":  "Pasta de dientes",
        "class":  "3",
        "notes":  "Гигиена"
    },
    {
        "code":  "3314",
        "meaning":  "Ручка",
        "az":  "Qələm",
        "tr":  "Kalem",
        "en":  "Pen",
        "es":  "Bolígrafo",
        "class":  "3",
        "notes":  "Письменная принадлежность"
    },
    {
        "code":  "3315",
        "meaning":  "Карандаш",
        "az":  "Karandaş",
        "tr":  "Kurşun kalem",
        "en":  "Pencil",
        "es":  "Lápiz",
        "class":  "3",
        "notes":  "Письменная принадлежность"
    },
    {
        "code":  "3316",
        "meaning":  "Журнал",
        "az":  "Jurnal",
        "tr":  "Dergi",
        "en":  "Magazine",
        "es":  "Revista",
        "class":  "3",
        "notes":  "Печатное издание"
    },
    {
        "code":  "3317",
        "meaning":  "Чемодан",
        "az":  "Çamadan",
        "tr":  "Bavul",
        "en":  "Suitcase",
        "es":  "Maleta",
        "class":  "3",
        "notes":  "Багаж"
    },
    {
        "code":  "3318",
        "meaning":  "Коробка",
        "az":  "Qutu",
        "tr":  "Kutu",
        "en":  "Box",
        "es":  "Caja",
        "class":  "3",
        "notes":  "Упаковка"
    },
    {
        "code":  "3319",
        "meaning":  "Пакет",
        "az":  "Paket",
        "tr":  "Poşet",
        "en":  "Plastic bag",
        "es":  "Bolsa",
        "class":  "3",
        "notes":  "Бытовой пакет"
    },
    {
        "code":  "3320",
        "meaning":  "Диван",
        "az":  "Divan",
        "tr":  "Kanepe",
        "en":  "Sofa",
        "es":  "Sofá",
        "class":  "3",
        "notes":  "Мягкая мебель и кресло"
    },
    {
        "code":  "3321",
        "meaning":  "Шкаф",
        "az":  "Şkaf",
        "tr":  "Dolap",
        "en":  "Wardrobe",
        "es":  "Armario",
        "class":  "3",
        "notes":  "Мебель для хранения"
    },
    {
        "code":  "3322",
        "meaning":  "Зеркало",
        "az":  "Güzgü",
        "tr":  "Ayna",
        "en":  "Mirror",
        "es":  "Espejo",
        "class":  "3",
        "notes":  "Предмет интерьера"
    },
    {
        "code":  "3323",
        "meaning":  "Мусор",
        "az":  "Zibil",
        "tr":  "Çöp",
        "en":  "Trash",
        "es":  "Basura",
        "class":  "3",
        "notes":  "Отходы"
    },
    {
        "code":  "3324",
        "meaning":  "Салфетка",
        "az":  "Salfet",
        "tr":  "Peçete",
        "en":  "Napkin",
        "es":  "Servilleta",
        "class":  "3",
        "notes":  "Бумажная или тканевая"
    },
    {
        "code":  "340",
        "meaning":  "Здание",
        "az":  "Bina",
        "tr":  "Bina",
        "en":  "Building",
        "es":  "Edificio",
        "class":  "3",
        "notes":  "Круглый якорь жилья и строений"
    },
    {
        "code":  "341",
        "meaning":  "Комната",
        "az":  "Otaq",
        "tr":  "Oda",
        "en":  "Room",
        "es":  "Habitación",
        "class":  "3",
        "notes":  "Помещение"
    },
    {
        "code":  "342",
        "meaning":  "Кухня",
        "az":  "Mətbəx",
        "tr":  "Mutfak",
        "en":  "Kitchen",
        "es":  "Cocina",
        "class":  "3",
        "notes":  "Помещение"
    },
    {
        "code":  "343",
        "meaning":  "Ванная",
        "az":  "Hamam otağı",
        "tr":  "Banyo",
        "en":  "Bathroom",
        "es":  "Baño",
        "class":  "3",
        "notes":  "Помещение для мытья"
    },
    {
        "code":  "344",
        "meaning":  "Дверь",
        "az":  "Qapı",
        "tr":  "Kapı",
        "en":  "Door",
        "es":  "Puerta",
        "class":  "3",
        "notes":  "Элемент здания"
    },
    {
        "code":  "345",
        "meaning":  "Окно",
        "az":  "Pəncərə",
        "tr":  "Pencere",
        "en":  "Window",
        "es":  "Ventana",
        "class":  "3",
        "notes":  "Элемент здания"
    },
    {
        "code":  "346",
        "meaning":  "Электричество",
        "az":  "Elektrik",
        "tr":  "Elektrik",
        "en":  "Electricity",
        "es":  "Electricidad",
        "class":  "3",
        "notes":  "Свет в доме"
    },
    {
        "code":  "347",
        "meaning":  "Уборка",
        "az":  "Təmizlik",
        "tr":  "Temizlik",
        "en":  "Cleaning",
        "es":  "Limpieza",
        "class":  "3",
        "notes":  "20 347 = Убирать"
    },
    {
        "code":  "348",
        "meaning":  "Стирка",
        "az":  "Paltar yuma",
        "tr":  "Çamaşır yıkama",
        "en":  "Laundry",
        "es":  "Lavado",
        "class":  "3",
        "notes":  "20 348 = Стирать"
    },
    {
        "code":  "349",
        "meaning":  "Ремонт",
        "az":  "Təmir",
        "tr":  "Tamir",
        "en":  "Repair",
        "es":  "Reparación",
        "class":  "3",
        "notes":  "20 349 = Ремонтировать"
    },
    {
        "code":  "3400",
        "meaning":  "Туалет",
        "az":  "Tualet",
        "tr":  "Tuvalet",
        "en":  "Toilet",
        "es":  "Inodoro",
        "class":  "3",
        "notes":  "Санузел"
    },
    {
        "code":  "3401",
        "meaning":  "Спальня",
        "az":  "Yataq otağı",
        "tr":  "Yatak odası",
        "en":  "Bedroom",
        "es":  "Dormitorio",
        "class":  "3",
        "notes":  "Комната для сна"
    },
    {
        "code":  "3402",
        "meaning":  "Гостиная",
        "az":  "Qonaq otağı",
        "tr":  "Oturma odası",
        "en":  "Living room",
        "es":  "Salón",
        "class":  "3",
        "notes":  "Зал"
    },
    {
        "code":  "3403",
        "meaning":  "Этаж",
        "az":  "Mərtəbə",
        "tr":  "Kat",
        "en":  "Floor",
        "es":  "Piso",
        "class":  "3",
        "notes":  "Уровень здания"
    },
    {
        "code":  "3404",
        "meaning":  "Лестница",
        "az":  "Pilləkən",
        "tr":  "Merdiven",
        "en":  "Stairs",
        "es":  "Escalera",
        "class":  "3",
        "notes":  "Подъём"
    },
    {
        "code":  "3405",
        "meaning":  "Лифт",
        "az":  "Lift",
        "tr":  "Asansör",
        "en":  "Elevator",
        "es":  "Ascensor",
        "class":  "3",
        "notes":  "Подъёмник"
    },
    {
        "code":  "3406",
        "meaning":  "Стена",
        "az":  "Divar",
        "tr":  "Duvar",
        "en":  "Wall",
        "es":  "Pared",
        "class":  "3",
        "notes":  "Конструкция"
    },
    {
        "code":  "3407",
        "meaning":  "Пол",
        "az":  "Döşəmə",
        "tr":  "Zemin",
        "en":  "Flooring",
        "es":  "Suelo",
        "class":  "3",
        "notes":  "Конструкция"
    },
    {
        "code":  "3408",
        "meaning":  "Потолок",
        "az":  "Tavan",
        "tr":  "Tavan",
        "en":  "Ceiling",
        "es":  "Techo",
        "class":  "3",
        "notes":  "Конструкция"
    },
    {
        "code":  "3409",
        "meaning":  "Крыша",
        "az":  "Dam",
        "tr":  "Çatı",
        "en":  "Roof",
        "es":  "Tejado",
        "class":  "3",
        "notes":  "Конструкция"
    },
    {
        "code":  "3410",
        "meaning":  "Балкон",
        "az":  "Eyvan",
        "tr":  "Balkon",
        "en":  "Balcony",
        "es":  "Balcón",
        "class":  "3",
        "notes":  "Часть квартиры"
    },
    {
        "code":  "3411",
        "meaning":  "Двор",
        "az":  "Həyət",
        "tr":  "Avlu",
        "en":  "Yard",
        "es":  "Patio",
        "class":  "3",
        "notes":  "Территория у дома"
    },
    {
        "code":  "3412",
        "meaning":  "Сад",
        "az":  "Bağ",
        "tr":  "Bahçe",
        "en":  "Garden",
        "es":  "Jardín",
        "class":  "3",
        "notes":  "Огород и участок"
    },
    {
        "code":  "3413",
        "meaning":  "Аренда",
        "az":  "İcarə",
        "tr":  "Kira",
        "en":  "Rent",
        "es":  "Alquiler",
        "class":  "3",
        "notes":  "20 3413 = Арендовать"
    },
    {
        "code":  "350",
        "meaning":  "Городская среда",
        "az":  "Şəhər mühiti",
        "tr":  "Şehir ortamı",
        "en":  "Urban environment",
        "es":  "Entorno urbano",
        "class":  "3",
        "notes":  "Круглый якорь города"
    },
    {
        "code":  "351",
        "meaning":  "Магазин",
        "az":  "Mağaza",
        "tr":  "Mağaza",
        "en":  "Shop",
        "es":  "Tienda",
        "class":  "3",
        "notes":  "Торговая точка"
    },
    {
        "code":  "352",
        "meaning":  "Кафе",
        "az":  "Kafe",
        "tr":  "Kafe",
        "en":  "Cafe",
        "es":  "Cafetería",
        "class":  "3",
        "notes":  "Ресторан и общепит"
    },
    {
        "code":  "353",
        "meaning":  "Больница",
        "az":  "Xəstəxana",
        "tr":  "Hastane",
        "en":  "Hospital",
        "es":  "Hospital",
        "class":  "3",
        "notes":  "Медицинское учреждение"
    },
    {
        "code":  "354",
        "meaning":  "Школа",
        "az":  "Məktəb",
        "tr":  "Okul",
        "en":  "School",
        "es":  "Escuela",
        "class":  "3",
        "notes":  "Учебное заведение"
    },
    {
        "code":  "355",
        "meaning":  "Офис",
        "az":  "Ofis",
        "tr":  "Ofis",
        "en":  "Office",
        "es":  "Oficina",
        "class":  "3",
        "notes":  "Рабочее помещение"
    },
    {
        "code":  "356",
        "meaning":  "Отель",
        "az":  "Otel",
        "tr":  "Otel",
        "en":  "Hotel",
        "es":  "Hotel",
        "class":  "3",
        "notes":  "Гостиница"
    },
    {
        "code":  "357",
        "meaning":  "Аэропорт",
        "az":  "Hava limanı",
        "tr":  "Havalimanı",
        "en":  "Airport",
        "es":  "Aeropuerto",
        "class":  "3",
        "notes":  "Воздушный порт"
    },
    {
        "code":  "358",
        "meaning":  "Адрес",
        "az":  "Ünvan",
        "tr":  "Adres",
        "en":  "Address",
        "es":  "Dirección",
        "class":  "3",
        "notes":  "Местоположение"
    },
    {
        "code":  "359",
        "meaning":  "Страна",
        "az":  "Ölkə",
        "tr":  "Ülke",
        "en":  "Country",
        "es":  "País",
        "class":  "3",
        "notes":  "Государство"
    },
    {
        "code":  "3500",
        "meaning":  "Улица",
        "az":  "Küçə",
        "tr":  "Sokak",
        "en":  "Street",
        "es":  "Calle",
        "class":  "3",
        "notes":  "Проспект и переулок"
    },
    {
        "code":  "3501",
        "meaning":  "Рынок",
        "az":  "Bazar",
        "tr":  "Pazar",
        "en":  "Market",
        "es":  "Mercado",
        "class":  "3",
        "notes":  "Базар"
    },
    {
        "code":  "3502",
        "meaning":  "Аптека",
        "az":  "Aptek",
        "tr":  "Eczane",
        "en":  "Pharmacy",
        "es":  "Farmacia",
        "class":  "3",
        "notes":  "Продажа лекарств"
    },
    {
        "code":  "3503",
        "meaning":  "Банк",
        "az":  "Bank",
        "tr":  "Banka",
        "en":  "Bank",
        "es":  "Banco",
        "class":  "3",
        "notes":  "Финансовое учреждение"
    },
    {
        "code":  "3504",
        "meaning":  "Университет",
        "az":  "Universitet",
        "tr":  "Üniversite",
        "en":  "University",
        "es":  "Universidad",
        "class":  "3",
        "notes":  "Вуз и институт"
    },
    {
        "code":  "3505",
        "meaning":  "Вокзал",
        "az":  "Vağzal",
        "tr":  "Gar",
        "en":  "Train station",
        "es":  "Estación",
        "class":  "3",
        "notes":  "Железнодорожная станция"
    },
    {
        "code":  "3506",
        "meaning":  "Парк",
        "az":  "Park",
        "tr":  "Park",
        "en":  "Park",
        "es":  "Parque",
        "class":  "3",
        "notes":  "Зона отдыха"
    },
    {
        "code":  "3507",
        "meaning":  "Пляж",
        "az":  "Çimərlik",
        "tr":  "Plaj",
        "en":  "Beach",
        "es":  "Playa",
        "class":  "3",
        "notes":  "Берег моря"
    },
    {
        "code":  "3508",
        "meaning":  "Граница",
        "az":  "Sərhəd",
        "tr":  "Sınır",
        "en":  "Border",
        "es":  "Frontera",
        "class":  "3",
        "notes":  "[Таможня и граница страны] Пограничный переход"
    },
    {
        "code":  "3509",
        "meaning":  "Полицейский участок",
        "az":  "Polis bölməsi",
        "tr":  "Polis karakolu",
        "en":  "Police station",
        "es":  "Comisaría",
        "class":  "3",
        "notes":  "Отделение полиции"
    },
    {
        "code":  "3510",
        "meaning":  "Почта",
        "az":  "Poçt",
        "tr":  "Postane",
        "en":  "Post office",
        "es":  "Correos",
        "class":  "3",
        "notes":  "Почтовое отделение"
    },
    {
        "code":  "3511",
        "meaning":  "Парковка",
        "az":  "Dayanacaq",
        "tr":  "Otopark",
        "en":  "Parking",
        "es":  "Aparcamiento",
        "class":  "3",
        "notes":  "20 3511 = Парковаться"
    },
    {
        "code":  "3512",
        "meaning":  "Площадь",
        "az":  "Meydan",
        "tr":  "Meydan",
        "en":  "Square",
        "es":  "Plaza",
        "class":  "3",
        "notes":  "Городское пространство"
    },
    {
        "code":  "3513",
        "meaning":  "Мост",
        "az":  "Körpü",
        "tr":  "Köprü",
        "en":  "Bridge",
        "es":  "Puente",
        "class":  "3",
        "notes":  "Сооружение через реку"
    },
    {
        "code":  "3514",
        "meaning":  "Деревня",
        "az":  "Kənd",
        "tr":  "Köy",
        "en":  "Village",
        "es":  "Pueblo",
        "class":  "3",
        "notes":  "Село"
    },
    {
        "code":  "360",
        "meaning":  "Окружающая среда",
        "az":  "Ətraf mühit",
        "tr":  "Çevre",
        "en":  "Environment",
        "es":  "Medio ambiente",
        "class":  "3",
        "notes":  "Круглый якорь природы"
    },
    {
        "code":  "361",
        "meaning":  "Погода",
        "az":  "Hava",
        "tr":  "Hava durumu",
        "en":  "Weather",
        "es":  "Clima",
        "class":  "3",
        "notes":  "Климат"
    },
    {
        "code":  "362",
        "meaning":  "Солнце",
        "az":  "Günəş",
        "tr":  "Güneş",
        "en":  "Sun",
        "es":  "Sol",
        "class":  "3",
        "notes":  "Светило"
    },
    {
        "code":  "363",
        "meaning":  "Земля",
        "az":  "Torpaq",
        "tr":  "Toprak",
        "en":  "Earth",
        "es":  "Tierra",
        "class":  "3",
        "notes":  "Почва (поднято по частотности)"
    },
    {
        "code":  "364",
        "meaning":  "Воздух",
        "az":  "Hava",
        "tr":  "Hava",
        "en":  "Air",
        "es":  "Aire",
        "class":  "3",
        "notes":  "Атмосфера (поднято по частотности)"
    },
    {
        "code":  "365",
        "meaning":  "Море",
        "az":  "Dəniz",
        "tr":  "Deniz",
        "en":  "Sea",
        "es":  "Mar",
        "class":  "3",
        "notes":  "Океан"
    },
    {
        "code":  "366",
        "meaning":  "Небо",
        "az":  "Səma",
        "tr":  "Gökyüzü",
        "en":  "Sky",
        "es":  "Cielo",
        "class":  "3",
        "notes":  "Небосвод"
    },
    {
        "code":  "367",
        "meaning":  "Дождь",
        "az":  "Yağış",
        "tr":  "Yağmur",
        "en":  "Rain",
        "es":  "Lluvia",
        "class":  "3",
        "notes":  "Осадки"
    },
    {
        "code":  "368",
        "meaning":  "Ветер",
        "az":  "Külək",
        "tr":  "Rüzgar",
        "en":  "Wind",
        "es":  "Viento",
        "class":  "3",
        "notes":  "Движение воздуха"
    },
    {
        "code":  "369",
        "meaning":  "Огонь",
        "az":  "Od",
        "tr":  "Ateş",
        "en":  "Fire",
        "es":  "Fuego",
        "class":  "3",
        "notes":  "Пламя"
    },
    {
        "code":  "3600",
        "meaning":  "Снег",
        "az":  "Qar",
        "tr":  "Kar",
        "en":  "Snow",
        "es":  "Nieve",
        "class":  "3",
        "notes":  "Зимние осадки"
    },
    {
        "code":  "3601",
        "meaning":  "Лес",
        "az":  "Meşə",
        "tr":  "Orman",
        "en":  "Forest",
        "es":  "Bosque",
        "class":  "3",
        "notes":  "Массив деревьев"
    },
    {
        "code":  "3602",
        "meaning":  "Гора",
        "az":  "Dağ",
        "tr":  "Dağ",
        "en":  "Mountain",
        "es":  "Montaña",
        "class":  "3",
        "notes":  "Возвышенность"
    },
    {
        "code":  "3603",
        "meaning":  "Река",
        "az":  "Çay",
        "tr":  "Nehir",
        "en":  "River",
        "es":  "Río",
        "class":  "3",
        "notes":  "Водный поток"
    },
    {
        "code":  "3604",
        "meaning":  "Озеро",
        "az":  "Göl",
        "tr":  "Göl",
        "en":  "Lake",
        "es":  "Lago",
        "class":  "3",
        "notes":  "Водоём"
    },
    {
        "code":  "3605",
        "meaning":  "Песок",
        "az":  "Qum",
        "tr":  "Kum",
        "en":  "Sand",
        "es":  "Arena",
        "class":  "3",
        "notes":  "Сыпучая порода"
    },
    {
        "code":  "3606",
        "meaning":  "Камень",
        "az":  "Daş",
        "tr":  "Taş",
        "en":  "Stone",
        "es":  "Piedra",
        "class":  "3",
        "notes":  "Твёрдая порода"
    },
    {
        "code":  "3607",
        "meaning":  "Дым",
        "az":  "Tüstü",
        "tr":  "Duman",
        "en":  "Smoke",
        "es":  "Humo",
        "class":  "3",
        "notes":  "Продукт горения"
    },
    {
        "code":  "3608",
        "meaning":  "Облако",
        "az":  "Bulud",
        "tr":  "Bulut",
        "en":  "Cloud",
        "es":  "Nube",
        "class":  "3",
        "notes":  "Туча"
    },
    {
        "code":  "3609",
        "meaning":  "Луна",
        "az":  "Ay",
        "tr":  "Ay",
        "en":  "Moon",
        "es":  "Luna",
        "class":  "3",
        "notes":  "Ночное светило"
    },
    {
        "code":  "3610",
        "meaning":  "Звезда",
        "az":  "Ulduz",
        "tr":  "Yıldız",
        "en":  "Star",
        "es":  "Estrella",
        "class":  "3",
        "notes":  "Небесное тело"
    },
    {
        "code":  "3611",
        "meaning":  "Гроза",
        "az":  "Şimşək",
        "tr":  "Fırtına",
        "en":  "Thunderstorm",
        "es":  "Tormenta",
        "class":  "3",
        "notes":  "Молния и гром"
    },
    {
        "code":  "3612",
        "meaning":  "Туман",
        "az":  "Duman",
        "tr":  "Sis",
        "en":  "Fog",
        "es":  "Niebla",
        "class":  "3",
        "notes":  "Дымка"
    },
    {
        "code":  "370",
        "meaning":  "Трафик",
        "az":  "Nəqliyyat axını",
        "tr":  "Trafik",
        "en":  "Traffic",
        "es":  "Tráfico",
        "class":  "3",
        "notes":  "Круглый якорь дорожного движения"
    },
    {
        "code":  "371",
        "meaning":  "Машина",
        "az":  "Maşın",
        "tr":  "Araba",
        "en":  "Car",
        "es":  "Coche",
        "class":  "3",
        "notes":  "Автомобиль"
    },
    {
        "code":  "372",
        "meaning":  "Автобус",
        "az":  "Avtobus",
        "tr":  "Otobüs",
        "en":  "Bus",
        "es":  "Autobús",
        "class":  "3",
        "notes":  "Общественный транспорт"
    },
    {
        "code":  "373",
        "meaning":  "Такси",
        "az":  "Taksi",
        "tr":  "Taksi",
        "en":  "Taxi",
        "es":  "Taxi",
        "class":  "3",
        "notes":  "Частный извоз"
    },
    {
        "code":  "374",
        "meaning":  "Самолёт",
        "az":  "Təyyarə",
        "tr":  "Uçak",
        "en":  "Airplane",
        "es":  "Avión",
        "class":  "3",
        "notes":  "Воздушный транспорт"
    },
    {
        "code":  "375",
        "meaning":  "Билет",
        "az":  "Bilet",
        "tr":  "Bilet",
        "en":  "Ticket",
        "es":  "Billete",
        "class":  "3",
        "notes":  "Проездной документ"
    },
    {
        "code":  "376",
        "meaning":  "Остановка",
        "az":  "Dayanacaq",
        "tr":  "Durak",
        "en":  "Bus stop",
        "es":  "Parada",
        "class":  "3",
        "notes":  "20 376 = Останавливаться"
    },
    {
        "code":  "377",
        "meaning":  "Метро",
        "az":  "Metro",
        "tr":  "Metro",
        "en":  "Subway",
        "es":  "Metro",
        "class":  "3",
        "notes":  "Подземный транспорт"
    },
    {
        "code":  "378",
        "meaning":  "Поезд",
        "az":  "Qatar",
        "tr":  "Tren",
        "en":  "Train",
        "es":  "Tren",
        "class":  "3",
        "notes":  "Железнодорожный транспорт"
    },
    {
        "code":  "379",
        "meaning":  "Путешествие",
        "az":  "Səyahət",
        "tr":  "Seyahat",
        "en":  "Travel",
        "es":  "Viaje",
        "class":  "3",
        "notes":  "20 379 = Путешествовать"
    },
    {
        "code":  "3700",
        "meaning":  "Бензин",
        "az":  "Benzin",
        "tr":  "Benzin",
        "en":  "Gasoline",
        "es":  "Gasolina",
        "class":  "3",
        "notes":  "Топливо"
    },
    {
        "code":  "3701",
        "meaning":  "Пробка",
        "az":  "Tıxac",
        "tr":  "Trafik sıkışıklığı",
        "en":  "Traffic jam",
        "es":  "Atasco",
        "class":  "3",
        "notes":  "Дорожный затор"
    },
    {
        "code":  "3702",
        "meaning":  "Прогулка",
        "az":  "Gəzinti",
        "tr":  "Yürüyüş",
        "en":  "Walk",
        "es":  "Paseo",
        "class":  "3",
        "notes":  "20 3702 = Гулять"
    },
    {
        "code":  "3703",
        "meaning":  "Корабль",
        "az":  "Gəmi",
        "tr":  "Gemi",
        "en":  "Ship",
        "es":  "Barco",
        "class":  "3",
        "notes":  "Водный транспорт"
    },
    {
        "code":  "3704",
        "meaning":  "Велосипед",
        "az":  "Velosiped",
        "tr":  "Bisiklet",
        "en":  "Bicycle",
        "es":  "Bicicleta",
        "class":  "3",
        "notes":  "Двухколёсный транспорт"
    },
    {
        "code":  "3705",
        "meaning":  "Мотоцикл",
        "az":  "Motosiklet",
        "tr":  "Motosiklet",
        "en":  "Motorcycle",
        "es":  "Motocicleta",
        "class":  "3",
        "notes":  "Мототранспорт"
    },
    {
        "code":  "3706",
        "meaning":  "Грузовик",
        "az":  "Yük maşını",
        "tr":  "Kamyon",
        "en":  "Truck",
        "es":  "Camión",
        "class":  "3",
        "notes":  "Грузовой автомобиль"
    },
    {
        "code":  "3707",
        "meaning":  "Колесо",
        "az":  "Təkər",
        "tr":  "Tekerlek",
        "en":  "Wheel",
        "es":  "Rueda",
        "class":  "3",
        "notes":  "Шина"
    },
    {
        "code":  "3708",
        "meaning":  "Светофор",
        "az":  "İşıqfor",
        "tr":  "Trafik lambası",
        "en":  "Traffic light",
        "es":  "Semáforo",
        "class":  "3",
        "notes":  "Регулировщик движения"
    },
    {
        "code":  "380",
        "meaning":  "Гаджет",
        "az":  "Qadcet",
        "tr":  "Cihaz",
        "en":  "Gadget",
        "es":  "Dispositivo",
        "class":  "3",
        "notes":  "Круглый якорь устройств и техники"
    },
    {
        "code":  "381",
        "meaning":  "Телефон",
        "az":  "Telefon",
        "tr":  "Telefon",
        "en":  "Phone",
        "es":  "Teléfono",
        "class":  "3",
        "notes":  "Смартфон"
    },
    {
        "code":  "382",
        "meaning":  "Компьютер",
        "az":  "Kompüter",
        "tr":  "Bilgisayar",
        "en":  "Computer",
        "es":  "Ordenador",
        "class":  "3",
        "notes":  "Ноутбук"
    },
    {
        "code":  "383",
        "meaning":  "Интернет",
        "az":  "İnternet",
        "tr":  "İnternet",
        "en":  "Internet",
        "es":  "Internet",
        "class":  "3",
        "notes":  "Сеть"
    },
    {
        "code":  "384",
        "meaning":  "Сообщение",
        "az":  "Mesaj",
        "tr":  "Mesaj",
        "en":  "Message",
        "es":  "Mensaje",
        "class":  "3",
        "notes":  "Текст в чате"
    },
    {
        "code":  "385",
        "meaning":  "Звонок",
        "az":  "Zəng",
        "tr":  "Arama",
        "en":  "Call",
        "es":  "Llamada",
        "class":  "3",
        "notes":  "20 385 = Звонить"
    },
    {
        "code":  "386",
        "meaning":  "Фото",
        "az":  "Şəkil",
        "tr":  "Fotoğraf",
        "en":  "Photo",
        "es":  "Foto",
        "class":  "3",
        "notes":  "Картинка и изображение"
    },
    {
        "code":  "387",
        "meaning":  "Видео",
        "az":  "Video",
        "tr":  "Video",
        "en":  "Video",
        "es":  "Vídeo",
        "class":  "3",
        "notes":  "Видеозапись (поднято по частотности)"
    },
    {
        "code":  "388",
        "meaning":  "Документ",
        "az":  "Sənəd",
        "tr":  "Belge",
        "en":  "Document",
        "es":  "Documento",
        "class":  "3",
        "notes":  "Файл (поднято по частотности)"
    },
    {
        "code":  "389",
        "meaning":  "Батарея",
        "az":  "Batareya",
        "tr":  "Pil",
        "en":  "Battery",
        "es":  "Batería",
        "class":  "3",
        "notes":  "Зарядка (20 389 = Заряжать)"
    },
    {
        "code":  "3800",
        "meaning":  "Холодильник",
        "az":  "Soyuducu",
        "tr":  "Buzdolabı",
        "en":  "Refrigerator",
        "es":  "Nevera",
        "class":  "3",
        "notes":  "Бытовая техника"
    },
    {
        "code":  "3801",
        "meaning":  "Плита",
        "az":  "Plitə",
        "tr":  "Ocak",
        "en":  "Stove",
        "es":  "Estufa",
        "class":  "3",
        "notes":  "Кухонная плита"
    },
    {
        "code":  "3802",
        "meaning":  "Стиральная машина",
        "az":  "Paltaryuyan maşın",
        "tr":  "Çamaşır makinesi",
        "en":  "Washing machine",
        "es":  "Lavadora",
        "class":  "3",
        "notes":  "Бытовая техника"
    },
    {
        "code":  "3803",
        "meaning":  "Телевизор",
        "az":  "Televizor",
        "tr":  "Televizyon",
        "en":  "Television",
        "es":  "Televisor",
        "class":  "3",
        "notes":  "Экран и монитор"
    },
    {
        "code":  "3804",
        "meaning":  "Кондиционер",
        "az":  "Kondisioner",
        "tr":  "Klima",
        "en":  "Air conditioner",
        "es":  "Aire acondicionado",
        "class":  "3",
        "notes":  "Климат-техника"
    },
    {
        "code":  "3805",
        "meaning":  "Духовка",
        "az":  "Soba",
        "tr":  "Fırın",
        "en":  "Oven",
        "es":  "Horno",
        "class":  "3",
        "notes":  "Бытовая техника"
    },
    {
        "code":  "3806",
        "meaning":  "Микроволновка",
        "az":  "Mikrodalğalı soba",
        "tr":  "Mikrodalga fırın",
        "en":  "Microwave",
        "es":  "Microondas",
        "class":  "3",
        "notes":  "Бытовая техника"
    },
    {
        "code":  "3807",
        "meaning":  "Розетка",
        "az":  "Rozetka",
        "tr":  "Priz",
        "en":  "Socket",
        "es":  "Enchufe",
        "class":  "3",
        "notes":  "Электрический разъём"
    },
    {
        "code":  "3808",
        "meaning":  "Пароль",
        "az":  "Şifrə",
        "tr":  "Şifre",
        "en":  "Password",
        "es":  "Contraseña",
        "class":  "3",
        "notes":  "Код доступа"
    },
    {
        "code":  "3809",
        "meaning":  "Ссылка",
        "az":  "Keçid",
        "tr":  "Bağlantı",
        "en":  "Link",
        "es":  "Enlace",
        "class":  "3",
        "notes":  "Веб-адрес"
    },
    {
        "code":  "3810",
        "meaning":  "Камера",
        "az":  "Kamera",
        "tr":  "Kamera",
        "en":  "Camera",
        "es":  "Cámara",
        "class":  "3",
        "notes":  "Фотоаппарат"
    },
    {
        "code":  "3811",
        "meaning":  "Наушники",
        "az":  "Qulaqlıq",
        "tr":  "Kulaklık",
        "en":  "Headphones",
        "es":  "Auriculares",
        "class":  "3",
        "notes":  "Аудиоустройство"
    },
    {
        "code":  "3812",
        "meaning":  "Микрофон",
        "az":  "Mikrofon",
        "tr":  "Mikrofon",
        "en":  "Microphone",
        "es":  "Micrófono",
        "class":  "3",
        "notes":  "Запись звука"
    },
    {
        "code":  "3813",
        "meaning":  "Кабель",
        "az":  "Kabel",
        "tr":  "Kablo",
        "en":  "Cable",
        "es":  "Cable",
        "class":  "3",
        "notes":  "Провод"
    },
    {
        "code":  "3814",
        "meaning":  "Сайт",
        "az":  "Sayt",
        "tr":  "Web sitesi",
        "en":  "Website",
        "es":  "Sitio web",
        "class":  "3",
        "notes":  "Веб-страница"
    },
    {
        "code":  "3815",
        "meaning":  "Аудио",
        "az":  "Audio",
        "tr":  "Ses kaydı",
        "en":  "Audio",
        "es":  "Audio",
        "class":  "3",
        "notes":  "Голосовое сообщение"
    },
    {
        "code":  "3816",
        "meaning":  "Программа",
        "az":  "Proqram",
        "tr":  "Program",
        "en":  "Program",
        "es":  "Programa",
        "class":  "3",
        "notes":  "Приложение"
    },
    {
        "code":  "3817",
        "meaning":  "Аккаунт",
        "az":  "Hesab",
        "tr":  "Hesap",
        "en":  "Account",
        "es":  "Cuenta",
        "class":  "3",
        "notes":  "Профиль"
    },
    {
        "code":  "3818",
        "meaning":  "Чат",
        "az":  "Çat",
        "tr":  "Sohbet",
        "en":  "Chat",
        "es":  "Chat",
        "class":  "3",
        "notes":  "Мессенджер"
    },
    {
        "code":  "3819",
        "meaning":  "Паспорт",
        "az":  "Pasport",
        "tr":  "Pasaport",
        "en":  "Passport",
        "es":  "Pasaporte",
        "class":  "3",
        "notes":  "Удостоверение личности"
    },
    {
        "code":  "3820",
        "meaning":  "Виза",
        "az":  "Viza",
        "tr":  "Vize",
        "en":  "Visa",
        "es":  "Visado",
        "class":  "3",
        "notes":  "Разрешение на въезд"
    },
    {
        "code":  "3821",
        "meaning":  "Подпись",
        "az":  "İmza",
        "tr":  "İmza",
        "en":  "Signature",
        "es":  "Firma",
        "class":  "3",
        "notes":  "20 3821 = Подписывать"
    },
    {
        "code":  "3822",
        "meaning":  "Номер",
        "az":  "Nömrə",
        "tr":  "Numara",
        "en":  "Number",
        "es":  "Número",
        "class":  "3",
        "notes":  "Цифровой идентификатор"
    },
    {
        "code":  "3823",
        "meaning":  "Навигатор",
        "az":  "Naviqator",
        "tr":  "Navigasyon",
        "en":  "Navigator",
        "es":  "Navegador",
        "class":  "3",
        "notes":  "Географическая карта"
    },
    {
        "code":  "3824",
        "meaning":  "Письмо",
        "az":  "Məktub",
        "tr":  "Mektup",
        "en":  "Letter",
        "es":  "Carta",
        "class":  "3",
        "notes":  "Посылка и корреспонденция"
    },
    {
        "code":  "3825",
        "meaning":  "Договор",
        "az":  "Müqavilə",
        "tr":  "Sözleşme",
        "en":  "Contract",
        "es":  "Contrato",
        "class":  "3",
        "notes":  "Контракт"
    },
    {
        "code":  "390",
        "meaning":  "Аптечка",
        "az":  "Dərman qutusu",
        "tr":  "İlk yardım çantası",
        "en":  "First aid kit",
        "es":  "Botiquín",
        "class":  "3",
        "notes":  "Круглый якорь лекарств и медицины"
    },
    {
        "code":  "391",
        "meaning":  "Здоровье",
        "az":  "Sağlamlıq",
        "tr":  "Sağlık",
        "en":  "Health",
        "es":  "Salud",
        "class":  "3",
        "notes":  "Самочувствие"
    },
    {
        "code":  "392",
        "meaning":  "Боль",
        "az":  "Ağrı",
        "tr":  "Ağrı",
        "en":  "Pain",
        "es":  "Dolor",
        "class":  "3",
        "notes":  "Болезнь (20 392 = Болеть)"
    },
    {
        "code":  "393",
        "meaning":  "Имя",
        "az":  "Ad",
        "tr":  "İsim",
        "en":  "Name",
        "es":  "Nombre",
        "class":  "3",
        "notes":  "Название"
    },
    {
        "code":  "394",
        "meaning":  "Язык",
        "az":  "Dil",
        "tr":  "Dil",
        "en":  "Language",
        "es":  "Idioma",
        "class":  "3",
        "notes":  "Речь"
    },
    {
        "code":  "395",
        "meaning":  "Слово",
        "az":  "Söz",
        "tr":  "Kelime",
        "en":  "Word",
        "es":  "Palabra",
        "class":  "3",
        "notes":  "Единица речи"
    },
    {
        "code":  "396",
        "meaning":  "Вопрос",
        "az":  "Sual",
        "tr":  "Soru",
        "en":  "Question",
        "es":  "Pregunta",
        "class":  "3",
        "notes":  "Тема обсуждения"
    },
    {
        "code":  "397",
        "meaning":  "Ответ",
        "az":  "Cavab",
        "tr":  "Cevap",
        "en":  "Answer",
        "es":  "Respuesta",
        "class":  "3",
        "notes":  "Решение"
    },
    {
        "code":  "398",
        "meaning":  "Проблема",
        "az":  "Problem",
        "tr":  "Sorun",
        "en":  "Problem",
        "es":  "Problema",
        "class":  "3",
        "notes":  "Трудность"
    },
    {
        "code":  "399",
        "meaning":  "Помощь",
        "az":  "Kömək",
        "tr":  "Yardım",
        "en":  "Help",
        "es":  "Ayuda",
        "class":  "3",
        "notes":  "20 399 = Помогать"
    },
    {
        "code":  "3900",
        "meaning":  "Температура",
        "az":  "Hərarət",
        "tr":  "Ateş",
        "en":  "Temperature",
        "es":  "Temperatura",
        "class":  "3",
        "notes":  "Жар при болезни"
    },
    {
        "code":  "3901",
        "meaning":  "Простуда",
        "az":  "Soyuqdəymə",
        "tr":  "Soğuk algınlığı",
        "en":  "Cold",
        "es":  "Resfriado",
        "class":  "3",
        "notes":  "Грипп и ОРВИ"
    },
    {
        "code":  "3902",
        "meaning":  "Анализ",
        "az":  "Analiz",
        "tr":  "Tahlil",
        "en":  "Analysis",
        "es":  "Análisis",
        "class":  "3",
        "notes":  "20 3902 = Проверять"
    },
    {
        "code":  "3903",
        "meaning":  "Укол",
        "az":  "İynə",
        "tr":  "İğne",
        "en":  "Injection",
        "es":  "Inyección",
        "class":  "3",
        "notes":  "Инъекция"
    },
    {
        "code":  "3904",
        "meaning":  "Бинт",
        "az":  "Sarğı",
        "tr":  "Sargı bezi",
        "en":  "Bandage",
        "es":  "Venda",
        "class":  "3",
        "notes":  "Перевязка и пластырь"
    },
    {
        "code":  "3905",
        "meaning":  "Работа",
        "az":  "İş",
        "tr":  "İş",
        "en":  "Work",
        "es":  "Trabajo",
        "class":  "3",
        "notes":  "20 3905 = Работать"
    },
    {
        "code":  "3906",
        "meaning":  "Отдых",
        "az":  "İstirahət",
        "tr":  "Dinlenme",
        "en":  "Rest",
        "es":  "Descanso",
        "class":  "3",
        "notes":  "20 3906 = Отдыхать"
    },
    {
        "code":  "3907",
        "meaning":  "Встреча",
        "az":  "Görüş",
        "tr":  "Toplantı",
        "en":  "Meeting",
        "es":  "Reunión",
        "class":  "3",
        "notes":  "20 3907 = Встречаться"
    },
    {
        "code":  "3908",
        "meaning":  "План",
        "az":  "Plan",
        "tr":  "Plan",
        "en":  "Plan",
        "es":  "Plan",
        "class":  "3",
        "notes":  "20 3908 = Планировать"
    },
    {
        "code":  "3909",
        "meaning":  "Новость",
        "az":  "Xəbər",
        "tr":  "Haber",
        "en":  "News",
        "es":  "Noticia",
        "class":  "3",
        "notes":  "Информация"
    },
    {
        "code":  "3910",
        "meaning":  "Жизнь",
        "az":  "Həyat",
        "tr":  "Hayat",
        "en":  "Life",
        "es":  "Vida",
        "class":  "3",
        "notes":  "Бытие"
    },
    {
        "code":  "3911",
        "meaning":  "Смерть",
        "az":  "Ölüm",
        "tr":  "Ölüm",
        "en":  "Death",
        "es":  "Muerte",
        "class":  "3",
        "notes":  "Конец жизни"
    },
    {
        "code":  "3912",
        "meaning":  "Спокойствие",
        "az":  "Sakitlik",
        "tr":  "Huzur",
        "en":  "Calmness",
        "es":  "Tranquilidad",
        "class":  "3",
        "notes":  "Мир без войны"
    },
    {
        "code":  "3913",
        "meaning":  "Сила",
        "az":  "Güc",
        "tr":  "Güç",
        "en":  "Strength",
        "es":  "Fuerza",
        "class":  "3",
        "notes":  "Энергия человека"
    },
    {
        "code":  "3914",
        "meaning":  "Любовь",
        "az":  "Sevgi",
        "tr":  "Sevgi",
        "en":  "Love",
        "es":  "Amor",
        "class":  "3",
        "notes":  "Чувство"
    },
    {
        "code":  "3915",
        "meaning":  "Радость",
        "az":  "Sevinc",
        "tr":  "Sevinç",
        "en":  "Joy",
        "es":  "Alegría",
        "class":  "3",
        "notes":  "Счастье"
    },
    {
        "code":  "3916",
        "meaning":  "Страх",
        "az":  "Qorxu",
        "tr":  "Korku",
        "en":  "Fear",
        "es":  "Miedo",
        "class":  "3",
        "notes":  "Испуг"
    },
    {
        "code":  "3917",
        "meaning":  "Злость",
        "az":  "Qəzəb",
        "tr":  "Öfke",
        "en":  "Anger",
        "es":  "Ira",
        "class":  "3",
        "notes":  "Гнев"
    },
    {
        "code":  "3918",
        "meaning":  "Стыд",
        "az":  "Utanc",
        "tr":  "Utanç",
        "en":  "Shame",
        "es":  "Vergüenza",
        "class":  "3",
        "notes":  "Смущение"
    },
    {
        "code":  "3919",
        "meaning":  "Надежда",
        "az":  "Ümid",
        "tr":  "Umut",
        "en":  "Hope",
        "es":  "Esperanza",
        "class":  "3",
        "notes":  "20 3919 = Надеяться"
    },
    {
        "code":  "3920",
        "meaning":  "Мечта",
        "az":  "Xəyal",
        "tr":  "Hayal",
        "en":  "Dream",
        "es":  "Sueño",
        "class":  "3",
        "notes":  "20 3920 = Мечтать"
    },
    {
        "code":  "3921",
        "meaning":  "Удача",
        "az":  "Uğur",
        "tr":  "Şans",
        "en":  "Luck",
        "es":  "Suerte",
        "class":  "3",
        "notes":  "Шанс"
    },
    {
        "code":  "3922",
        "meaning":  "Правда",
        "az":  "Həqiqət",
        "tr":  "Gerçek",
        "en":  "Truth",
        "es":  "Verdad",
        "class":  "3",
        "notes":  "Истина"
    },
    {
        "code":  "3923",
        "meaning":  "Ложь",
        "az":  "Yalan",
        "tr":  "Yalan",
        "en":  "Lie",
        "es":  "Mentira",
        "class":  "3",
        "notes":  "Обман (20 3923 = Врать)"
    },
    {
        "code":  "3924",
        "meaning":  "Секрет",
        "az":  "Sirr",
        "tr":  "Sır",
        "en":  "Secret",
        "es":  "Secreto",
        "class":  "3",
        "notes":  "Тайна"
    },
    {
        "code":  "3925",
        "meaning":  "Ошибка",
        "az":  "Səhv",
        "tr":  "Hata",
        "en":  "Mistake",
        "es":  "Error",
        "class":  "3",
        "notes":  "Опечатка"
    },
    {
        "code":  "3926",
        "meaning":  "Причина",
        "az":  "Səbəb",
        "tr":  "Sebep",
        "en":  "Reason",
        "es":  "Razón",
        "class":  "3",
        "notes":  "Основание"
    },
    {
        "code":  "3927",
        "meaning":  "Результат",
        "az":  "Nəticə",
        "tr":  "Sonuç",
        "en":  "Result",
        "es":  "Resultado",
        "class":  "3",
        "notes":  "Итог"
    },
    {
        "code":  "3928",
        "meaning":  "Выбор",
        "az":  "Seçim",
        "tr":  "Seçim",
        "en":  "Choice",
        "es":  "Elección",
        "class":  "3",
        "notes":  "20 3928 = Выбирать"
    },
    {
        "code":  "3929",
        "meaning":  "Замена",
        "az":  "Əvəzetmə",
        "tr":  "Değişim",
        "en":  "Replacement",
        "es":  "Reemplazo",
        "class":  "3",
        "notes":  "20 3929 = Менять"
    },
    {
        "code":  "3930",
        "meaning":  "Перевод",
        "az":  "Tərcümə",
        "tr":  "Çeviri",
        "en":  "Translation",
        "es":  "Traducción",
        "class":  "3",
        "notes":  "20 3930 = Переводить"
    },
    {
        "code":  "3931",
        "meaning":  "Совет",
        "az":  "Məsləhət",
        "tr":  "Tavsiye",
        "en":  "Advice",
        "es":  "Consejo",
        "class":  "3",
        "notes":  "20 3931 = Советовать"
    },
    {
        "code":  "3932",
        "meaning":  "Обещание",
        "az":  "Vəd",
        "tr":  "Söz",
        "en":  "Promise",
        "es":  "Promesa",
        "class":  "3",
        "notes":  "20 3932 = Обещать"
    },
    {
        "code":  "3933",
        "meaning":  "Извинение",
        "az":  "Üzr",
        "tr":  "Özür",
        "en":  "Apology",
        "es":  "Disculpa",
        "class":  "3",
        "notes":  "20 3933 = Извиняться"
    },
    {
        "code":  "3934",
        "meaning":  "Жалоба",
        "az":  "Şikayət",
        "tr":  "Şikayet",
        "en":  "Complaint",
        "es":  "Queja",
        "class":  "3",
        "notes":  "20 3934 = Жаловаться"
    },
    {
        "code":  "3935",
        "meaning":  "Ссора",
        "az":  "Mübahisə",
        "tr":  "Kavga",
        "en":  "Quarrel",
        "es":  "Pelea",
        "class":  "3",
        "notes":  "20 3935 = Ссориться"
    },
    {
        "code":  "3936",
        "meaning":  "Шутка",
        "az":  "Zarafat",
        "tr":  "Şaka",
        "en":  "Joke",
        "es":  "Broma",
        "class":  "3",
        "notes":  "20 3936 = Шутить"
    },
    {
        "code":  "3937",
        "meaning":  "Спор",
        "az":  "Mübahisə",
        "tr":  "Tartışma",
        "en":  "Argument",
        "es":  "Discusión",
        "class":  "3",
        "notes":  "20 3937 = Спорить"
    },
    {
        "code":  "3938",
        "meaning":  "Защита",
        "az":  "Müdafiə",
        "tr":  "Koruma",
        "en":  "Protection",
        "es":  "Protección",
        "class":  "3",
        "notes":  "Безопасность"
    },
    {
        "code":  "3939",
        "meaning":  "Правило",
        "az":  "Qayda",
        "tr":  "Kural",
        "en":  "Rule",
        "es":  "Regla",
        "class":  "3",
        "notes":  "Норма"
    },
    {
        "code":  "3940",
        "meaning":  "Контроль",
        "az":  "Nəzarət",
        "tr":  "Kontrol",
        "en":  "Control",
        "es":  "Control",
        "class":  "3",
        "notes":  "20 3940 = Контролировать"
    },
    {
        "code":  "3941",
        "meaning":  "Учёба",
        "az":  "Təhsil",
        "tr":  "Eğitim",
        "en":  "Study",
        "es":  "Estudio",
        "class":  "3",
        "notes":  "Урок (20 3941 = Учиться)"
    },
    {
        "code":  "3942",
        "meaning":  "Экзамен",
        "az":  "İmtahan",
        "tr":  "Sınav",
        "en":  "Exam",
        "es":  "Examen",
        "class":  "3",
        "notes":  "Тест"
    },
    {
        "code":  "3943",
        "meaning":  "Игра",
        "az":  "Oyun",
        "tr":  "Oyun",
        "en":  "Game",
        "es":  "Juego",
        "class":  "3",
        "notes":  "20 3943 = Играть"
    },
    {
        "code":  "3944",
        "meaning":  "Праздник",
        "az":  "Bayram",
        "tr":  "Bayram",
        "en":  "Holiday",
        "es":  "Fiesta",
        "class":  "3",
        "notes":  "День рождения"
    },
    {
        "code":  "3945",
        "meaning":  "Свадьба",
        "az":  "Toy",
        "tr":  "Düğün",
        "en":  "Wedding",
        "es":  "Boda",
        "class":  "3",
        "notes":  "Брак (20 3945 = Жениться)"
    },
    {
        "code":  "3946",
        "meaning":  "Музыка",
        "az":  "Musiqi",
        "tr":  "Müzik",
        "en":  "Music",
        "es":  "Música",
        "class":  "3",
        "notes":  "Песня (20 3946 = Петь)"
    },
    {
        "code":  "3947",
        "meaning":  "Фильм",
        "az":  "Film",
        "tr":  "Film",
        "en":  "Movie",
        "es":  "Película",
        "class":  "3",
        "notes":  "Кино"
    },
    {
        "code":  "3948",
        "meaning":  "История",
        "az":  "Hekayə",
        "tr":  "Hikaye",
        "en":  "Story",
        "es":  "Historia",
        "class":  "3",
        "notes":  "[Рассказ и сюжет] Художественная или бытовая история"
    },
    {
        "code":  "3949",
        "meaning":  "Идея",
        "az":  "İdeya",
        "tr":  "Fikir",
        "en":  "Idea",
        "es":  "Idea",
        "class":  "3",
        "notes":  "Мысль"
    },
    {
        "code":  "40",
        "meaning":  "Женщина",
        "az":  "Qadın",
        "tr":  "Kadın",
        "en":  "Woman",
        "es":  "Mujer",
        "class":  "4",
        "notes":  "Базовый маркер женского пола и самки (ставится перед словом)"
    },
    {
        "code":  "41",
        "meaning":  "Мужчина",
        "az":  "Kişi",
        "tr":  "Erkek",
        "en":  "Man",
        "es":  "Hombre",
        "class":  "4",
        "notes":  "Базовый маркер мужского пола и самца (ставится перед словом)"
    },
    {
        "code":  "42",
        "meaning":  "Тело",
        "az":  "Bədən",
        "tr":  "Vücut",
        "en":  "Body",
        "es":  "Cuerpo",
        "class":  "4",
        "notes":  "Физическое тело человека"
    },
    {
        "code":  "43",
        "meaning":  "Ребёнок",
        "az":  "Uşaq",
        "tr":  "Çocuk",
        "en":  "Child",
        "es":  "Niño",
        "class":  "4",
        "notes":  "Базовый маркер детёныша (41 43 = Мальчик"
    },
    {
        "code":  "44",
        "meaning":  "Семья",
        "az":  "Ailə",
        "tr":  "Aile",
        "en":  "Family",
        "es":  "Familia",
        "class":  "4",
        "notes":  "Родство и семья"
    },
    {
        "code":  "45",
        "meaning":  "Друг",
        "az":  "Dost",
        "tr":  "Arkadaş",
        "en":  "Friend",
        "es":  "Amigo",
        "class":  "4",
        "notes":  "41 45 = Друг (мужчина)"
    },
    {
        "code":  "46",
        "meaning":  "Гость",
        "az":  "Qonaq",
        "tr":  "Misafir",
        "en":  "Guest",
        "es":  "Invitado",
        "class":  "4",
        "notes":  "Посетитель"
    },
    {
        "code":  "47",
        "meaning":  "Сосед",
        "az":  "Qonşu",
        "tr":  "Komşu",
        "en":  "Neighbor",
        "es":  "Vecino",
        "class":  "4",
        "notes":  "41 47 = Сосед"
    },
    {
        "code":  "48",
        "meaning":  "Коллега",
        "az":  "Həmkar",
        "tr":  "Meslektaş",
        "en":  "Colleague",
        "es":  "Colega",
        "class":  "4",
        "notes":  "Партнёр по работе"
    },
    {
        "code":  "49",
        "meaning":  "Живой мир",
        "az":  "Canlı aləm",
        "tr":  "Canlı dünyası",
        "en":  "Living world",
        "es":  "Mundo vivo",
        "class":  "4",
        "notes":  "Фауна и флора"
    },
    {
        "code":  "400",
        "meaning":  "Человек",
        "az":  "İnsan",
        "tr":  "İnsan",
        "en":  "Person",
        "es":  "Persona",
        "class":  "4",
        "notes":  "Круглый якорь личности"
    },
    {
        "code":  "401",
        "meaning":  "Младенец",
        "az":  "Körpə",
        "tr":  "Bebek",
        "en":  "Baby",
        "es":  "Bebé",
        "class":  "4",
        "notes":  "Грудничок"
    },
    {
        "code":  "402",
        "meaning":  "Подросток",
        "az":  "Yeniyetmə",
        "tr":  "Ergen",
        "en":  "Teenager",
        "es":  "Adolescente",
        "class":  "4",
        "notes":  "Юноша или девушка"
    },
    {
        "code":  "403",
        "meaning":  "Взрослый",
        "az":  "Yetkin",
        "tr":  "Yetişkin",
        "en":  "Adult",
        "es":  "Adulto",
        "class":  "4",
        "notes":  "Совершеннолетний"
    },
    {
        "code":  "404",
        "meaning":  "Пожилой человек",
        "az":  "Yaşlı insan",
        "tr":  "Yaşlı insan",
        "en":  "Elderly person",
        "es":  "Anciano",
        "class":  "4",
        "notes":  "41 404 = Старик"
    },
    {
        "code":  "405",
        "meaning":  "Народ",
        "az":  "Xalq",
        "tr":  "Halk",
        "en":  "People",
        "es":  "Pueblo",
        "class":  "4",
        "notes":  "Люди и общество"
    },
    {
        "code":  "406",
        "meaning":  "Пол",
        "az":  "Cins",
        "tr":  "Cinsiyet",
        "en":  "Gender",
        "es":  "Género",
        "class":  "4",
        "notes":  "Гендер и биологический пол"
    },
    {
        "code":  "410",
        "meaning":  "Знакомый",
        "az":  "Tanış",
        "tr":  "Tanıdık",
        "en":  "Acquaintance",
        "es":  "Conocido",
        "class":  "4",
        "notes":  "Круглый якорь социума (41 410 = Знакомый"
    },
    {
        "code":  "411",
        "meaning":  "Незнакомец",
        "az":  "Yad adam",
        "tr":  "Yabancı",
        "en":  "Stranger",
        "es":  "Desconocido",
        "class":  "4",
        "notes":  "Чужой человек"
    },
    {
        "code":  "412",
        "meaning":  "Начальник",
        "az":  "Rəis",
        "tr":  "Patron",
        "en":  "Boss",
        "es":  "Jefe",
        "class":  "4",
        "notes":  "Руководитель и директор"
    },
    {
        "code":  "413",
        "meaning":  "Сотрудник",
        "az":  "Əməkdaş",
        "tr":  "Çalışan",
        "en":  "Employee",
        "es":  "Empleado",
        "class":  "4",
        "notes":  "Работник"
    },
    {
        "code":  "414",
        "meaning":  "Клиент",
        "az":  "Müştəri",
        "tr":  "Müşteri",
        "en":  "Client",
        "es":  "Cliente",
        "class":  "4",
        "notes":  "Покупатель и пассажир"
    },
    {
        "code":  "415",
        "meaning":  "Хозяин",
        "az":  "Sahib",
        "tr":  "Sahip",
        "en":  "Owner",
        "es":  "Dueño",
        "class":  "4",
        "notes":  "Владелец"
    },
    {
        "code":  "416",
        "meaning":  "Турист",
        "az":  "Turist",
        "tr":  "Turist",
        "en":  "Tourist",
        "es":  "Turista",
        "class":  "4",
        "notes":  "Путешественник"
    },
    {
        "code":  "417",
        "meaning":  "Иностранец",
        "az":  "Əcnəbi",
        "tr":  "Yabancı uyruklu",
        "en":  "Foreigner",
        "es":  "Extranjero",
        "class":  "4",
        "notes":  "Гражданин другой страны"
    },
    {
        "code":  "418",
        "meaning":  "Гражданин",
        "az":  "Vətəndaş",
        "tr":  "Vatandaş",
        "en":  "Citizen",
        "es":  "Ciudadano",
        "class":  "4",
        "notes":  "Житель"
    },
    {
        "code":  "419",
        "meaning":  "Враг",
        "az":  "Düşmən",
        "tr":  "Düşman",
        "en":  "Enemy",
        "es":  "Enemigo",
        "class":  "4",
        "notes":  "Противник"
    },
    {
        "code":  "420",
        "meaning":  "Организм",
        "az":  "Orqanizm",
        "tr":  "Organizma",
        "en":  "Organism",
        "es":  "Organismo",
        "class":  "4",
        "notes":  "Круглый якорь фигуры и тела"
    },
    {
        "code":  "421",
        "meaning":  "Голова",
        "az":  "Baş",
        "tr":  "Baş",
        "en":  "Head",
        "es":  "Cabeza",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "422",
        "meaning":  "Лицо",
        "az":  "Üz",
        "tr":  "Yüz",
        "en":  "Face",
        "es":  "Cara",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "423",
        "meaning":  "Глаз",
        "az":  "Göz",
        "tr":  "Göz",
        "en":  "Eye",
        "es":  "Ojo",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "424",
        "meaning":  "Рука",
        "az":  "Qol",
        "tr":  "Kol",
        "en":  "Arm",
        "es":  "Brazo",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "425",
        "meaning":  "Нога",
        "az":  "Ayaq",
        "tr":  "Bacak",
        "en":  "Leg",
        "es":  "Pierna",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "426",
        "meaning":  "Сердце",
        "az":  "Ürək",
        "tr":  "Kalp",
        "en":  "Heart",
        "es":  "Corazón",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "427",
        "meaning":  "Живот",
        "az":  "Qarın",
        "tr":  "Karın",
        "en":  "Stomach",
        "es":  "Estómago",
        "class":  "4",
        "notes":  "Желудок (топ-частота)"
    },
    {
        "code":  "428",
        "meaning":  "Спина",
        "az":  "Bel",
        "tr":  "Sırt",
        "en":  "Back",
        "es":  "Espalda",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "429",
        "meaning":  "Кровь",
        "az":  "Qan",
        "tr":  "Kan",
        "en":  "Blood",
        "es":  "Sangre",
        "class":  "4",
        "notes":  "Анатомия (топ-частота)"
    },
    {
        "code":  "4224",
        "meaning":  "Лоб",
        "az":  "Alın",
        "tr":  "Alın",
        "en":  "Forehead",
        "es":  "Frente",
        "class":  "4",
        "notes":  "Макушка (сверху вниз)"
    },
    {
        "code":  "4225",
        "meaning":  "Волосы",
        "az":  "Saç",
        "tr":  "Saç",
        "en":  "Hair",
        "es":  "Pelo",
        "class":  "4",
        "notes":  "Голова"
    },
    {
        "code":  "4226",
        "meaning":  "Ухо",
        "az":  "Qulaq",
        "tr":  "Kulak",
        "en":  "Ear",
        "es":  "Oreja",
        "class":  "4",
        "notes":  "Орган слуха"
    },
    {
        "code":  "4227",
        "meaning":  "Нос",
        "az":  "Burun",
        "tr":  "Burun",
        "en":  "Nose",
        "es":  "Nariz",
        "class":  "4",
        "notes":  "Орган обоняния"
    },
    {
        "code":  "4228",
        "meaning":  "Рот",
        "az":  "Ağız",
        "tr":  "Ağız",
        "en":  "Mouth",
        "es":  "Boca",
        "class":  "4",
        "notes":  "Губы"
    },
    {
        "code":  "4229",
        "meaning":  "Зуб",
        "az":  "Diş",
        "tr":  "Diş",
        "en":  "Tooth",
        "es":  "Diente",
        "class":  "4",
        "notes":  "Зубы"
    },
    {
        "code":  "4230",
        "meaning":  "Язык",
        "az":  "Dil",
        "tr":  "Dil",
        "en":  "Tongue",
        "es":  "Lengua",
        "class":  "4",
        "notes":  "[Орган тела] Орган вкуса и речи"
    },
    {
        "code":  "4231",
        "meaning":  "Шея",
        "az":  "Boyun",
        "tr":  "Boyun",
        "en":  "Neck",
        "es":  "Cuello",
        "class":  "4",
        "notes":  "Горло"
    },
    {
        "code":  "4232",
        "meaning":  "Грудь",
        "az":  "Sinə",
        "tr":  "Göğüs",
        "en":  "Chest",
        "es":  "Pecho",
        "class":  "4",
        "notes":  "Плечо и грудная клетка"
    },
    {
        "code":  "4233",
        "meaning":  "Кисть руки",
        "az":  "Əl",
        "tr":  "El",
        "en":  "Hand",
        "es":  "Mano",
        "class":  "4",
        "notes":  "Ладонь и палец"
    },
    {
        "code":  "4234",
        "meaning":  "Стопа",
        "az":  "Pəncə",
        "tr":  "Ayak",
        "en":  "Foot",
        "es":  "Pie",
        "class":  "4",
        "notes":  "Щиколотка и колено (низ)"
    },
    {
        "code":  "4235",
        "meaning":  "Мозг",
        "az":  "Beyin",
        "tr":  "Beyin",
        "en":  "Brain",
        "es":  "Cerebro",
        "class":  "4",
        "notes":  "Внутренний орган"
    },
    {
        "code":  "4236",
        "meaning":  "Лёгкие",
        "az":  "Ağciyər",
        "tr":  "Akciğer",
        "en":  "Lungs",
        "es":  "Pulmones",
        "class":  "4",
        "notes":  "Внутренний орган"
    },
    {
        "code":  "4237",
        "meaning":  "Печень",
        "az":  "Qaraciyər",
        "tr":  "Karaciğer",
        "en":  "Liver",
        "es":  "Hígado",
        "class":  "4",
        "notes":  "И почки (внутренние органы)"
    },
    {
        "code":  "4238",
        "meaning":  "Кожа",
        "az":  "Dəri",
        "tr":  "Cilt",
        "en":  "Skin",
        "es":  "Piel",
        "class":  "4",
        "notes":  "[Орган тела] Кожный покров и кость"
    },
    {
        "code":  "4239",
        "meaning":  "Нервы",
        "az":  "Əsəblər",
        "tr":  "Sinirler",
        "en":  "Nerves",
        "es":  "Nervios",
        "class":  "4",
        "notes":  "Нервная система"
    },
    {
        "code":  "4240",
        "meaning":  "Сосуды",
        "az":  "Damarlar",
        "tr":  "Damarlar",
        "en":  "Vessels",
        "es":  "Vasos sanguíneos",
        "class":  "4",
        "notes":  "Кровеносные сосуды"
    },
    {
        "code":  "4241",
        "meaning":  "Мышца",
        "az":  "Əzələ",
        "tr":  "Kas",
        "en":  "Muscle",
        "es":  "Músculo",
        "class":  "4",
        "notes":  "Мускулатура"
    },
    {
        "code":  "4242",
        "meaning":  "Поясница",
        "az":  "Bel nahiyəsi",
        "tr":  "Bel",
        "en":  "Lower back",
        "es":  "Cintura",
        "class":  "4",
        "notes":  "Талия"
    },
    {
        "code":  "4243",
        "meaning":  "Бедро",
        "az":  "Bud",
        "tr":  "Kalça",
        "en":  "Thigh",
        "es":  "Muslo",
        "class":  "4",
        "notes":  "Нога"
    },
    {
        "code":  "4244",
        "meaning":  "Ноготь",
        "az":  "Dırnaq",
        "tr":  "Tırnak",
        "en":  "Nail",
        "es":  "Uña",
        "class":  "4",
        "notes":  "Палец"
    },
    {
        "code":  "430",
        "meaning":  "Специальность",
        "az":  "İxtisas",
        "tr":  "Meslek",
        "en":  "Specialty",
        "es":  "Especialidad",
        "class":  "4",
        "notes":  "Круглый якорь карьеры и профессий"
    },
    {
        "code":  "431",
        "meaning":  "Мастер",
        "az":  "Usta",
        "tr":  "Usta",
        "en":  "Master",
        "es":  "Maestro",
        "class":  "4",
        "notes":  "Инженер и механик (371 431 = Водитель"
    },
    {
        "code":  "432",
        "meaning":  "Врач",
        "az":  "Həkim",
        "tr":  "Doktor",
        "en":  "Doctor",
        "es":  "Médico",
        "class":  "4",
        "notes":  "Доктор (399 432 = Медсестра)"
    },
    {
        "code":  "433",
        "meaning":  "Учитель",
        "az":  "Müəllim",
        "tr":  "Öğretmen",
        "en":  "Teacher",
        "es":  "Profesor",
        "class":  "4",
        "notes":  "Преподаватель"
    },
    {
        "code":  "434",
        "meaning":  "Ученик",
        "az":  "Şagird",
        "tr":  "Öğrenci",
        "en":  "Student",
        "es":  "Alumno",
        "class":  "4",
        "notes":  "Студент"
    },
    {
        "code":  "435",
        "meaning":  "Повар",
        "az":  "Aşpaz",
        "tr":  "Aşçı",
        "en":  "Cook",
        "es":  "Cocinero",
        "class":  "4",
        "notes":  "Пекарь"
    },
    {
        "code":  "436",
        "meaning":  "Строитель",
        "az":  "İnşaatçı",
        "tr":  "İnşaat işçisi",
        "en":  "Builder",
        "es":  "Constructor",
        "class":  "4",
        "notes":  "Рабочий"
    },
    {
        "code":  "437",
        "meaning":  "Программист",
        "az":  "Proqramçı",
        "tr":  "Yazılımcı",
        "en":  "Programmer",
        "es":  "Programador",
        "class":  "4",
        "notes":  "IT-специалист"
    },
    {
        "code":  "438",
        "meaning":  "Юрист",
        "az":  "Hüquqşünas",
        "tr":  "Avukat",
        "en":  "Lawyer",
        "es":  "Abogado",
        "class":  "4",
        "notes":  "Адвокат"
    },
    {
        "code":  "439",
        "meaning":  "Бизнесмен",
        "az":  "İş adamı",
        "tr":  "İş insanı",
        "en":  "Businessman",
        "es":  "Empresario",
        "class":  "4",
        "notes":  "Предприниматель"
    },
    {
        "code":  "4310",
        "meaning":  "Бухгалтер",
        "az":  "Mühasib",
        "tr":  "Muhasebeci",
        "en":  "Accountant",
        "es":  "Contador",
        "class":  "4",
        "notes":  "Учёт и финансы"
    },
    {
        "code":  "4311",
        "meaning":  "Банкир",
        "az":  "Bankir",
        "tr":  "Bankacı",
        "en":  "Banker",
        "es":  "Banquero",
        "class":  "4",
        "notes":  "Финансист"
    },
    {
        "code":  "4312",
        "meaning":  "Учёный",
        "az":  "Alim",
        "tr":  "Bilim insanı",
        "en":  "Scientist",
        "es":  "Científico",
        "class":  "4",
        "notes":  "Исследователь"
    },
    {
        "code":  "4313",
        "meaning":  "Артист",
        "az":  "Artist",
        "tr":  "Sanatçı",
        "en":  "Artist",
        "es":  "Artista",
        "class":  "4",
        "notes":  "Музыкант"
    },
    {
        "code":  "4314",
        "meaning":  "Художник",
        "az":  "Rəssam",
        "tr":  "Ressam",
        "en":  "Painter",
        "es":  "Pintor",
        "class":  "4",
        "notes":  "Дизайнер"
    },
    {
        "code":  "4315",
        "meaning":  "Спортсмен",
        "az":  "İdmançı",
        "tr":  "Sporcu",
        "en":  "Athlete",
        "es":  "Deportista",
        "class":  "4",
        "notes":  "Тренер"
    },
    {
        "code":  "4316",
        "meaning":  "Военный",
        "az":  "Hərbçi",
        "tr":  "Asker",
        "en":  "Soldier",
        "es":  "Militar",
        "class":  "4",
        "notes":  "Солдат"
    },
    {
        "code":  "4317",
        "meaning":  "Судья",
        "az":  "Hakim",
        "tr":  "Hakim",
        "en":  "Judge",
        "es":  "Juez",
        "class":  "4",
        "notes":  "Правосудие"
    },
    {
        "code":  "440",
        "meaning":  "Жена",
        "az":  "Arvad",
        "tr":  "Eş",
        "en":  "Wife",
        "es":  "Esposa",
        "class":  "4",
        "notes":  "Матрица семьи (44 + 0)"
    },
    {
        "code":  "441",
        "meaning":  "Муж",
        "az":  "Ər",
        "tr":  "Koca",
        "en":  "Husband",
        "es":  "Marido",
        "class":  "4",
        "notes":  "Матрица семьи (44 + 1)"
    },
    {
        "code":  "447",
        "meaning":  "Родители",
        "az":  "Valideynlər",
        "tr":  "Ebeveynler",
        "en":  "Parents",
        "es":  "Padres",
        "class":  "4",
        "notes":  "Мать и отец вместе"
    },
    {
        "code":  "448",
        "meaning":  "Родственник",
        "az":  "Qohum",
        "tr":  "Akraba",
        "en":  "Relative",
        "es":  "Pariente",
        "class":  "4",
        "notes":  "Член семьи"
    },
    {
        "code":  "4000",
        "meaning":  "Бабушка",
        "az":  "Nənə",
        "tr":  "Büyükanne",
        "en":  "Grandmother",
        "es":  "Abuela",
        "class":  "4",
        "notes":  "Старшая женская линия"
    },
    {
        "code":  "4111",
        "meaning":  "Дедушка",
        "az":  "Baba",
        "tr":  "Büyükbaba",
        "en":  "Grandfather",
        "es":  "Abuelo",
        "class":  "4",
        "notes":  "Старшая мужская линия"
    },
    {
        "code":  "4040",
        "meaning":  "Дочь",
        "az":  "Qız övladı",
        "tr":  "Kız evlat",
        "en":  "Daughter",
        "es":  "Hija",
        "class":  "4",
        "notes":  "40 + 40"
    },
    {
        "code":  "4141",
        "meaning":  "Сын",
        "az":  "Oğul",
        "tr":  "Erkek evlat",
        "en":  "Son",
        "es":  "Hijo",
        "class":  "4",
        "notes":  "41 + 41"
    },
    {
        "code":  "4410",
        "meaning":  "Мать",
        "az":  "Ana",
        "tr":  "Anne",
        "en":  "Mother",
        "es":  "Madre",
        "class":  "4",
        "notes":  "Мама (441 + 0)"
    },
    {
        "code":  "4411",
        "meaning":  "Отец",
        "az":  "Ata",
        "tr":  "Baba",
        "en":  "Father",
        "es":  "Padre",
        "class":  "4",
        "notes":  "Папа (441 + 1)"
    },
    {
        "code":  "4420",
        "meaning":  "Сестра",
        "az":  "Bacı",
        "tr":  "Kız kardeş",
        "en":  "Sister",
        "es":  "Hermana",
        "class":  "4",
        "notes":  "442 + 0"
    },
    {
        "code":  "4421",
        "meaning":  "Брат",
        "az":  "Qardaş",
        "tr":  "Erkek kardeş",
        "en":  "Brother",
        "es":  "Hermano",
        "class":  "4",
        "notes":  "442 + 1"
    },
    {
        "code":  "4430",
        "meaning":  "Тётя",
        "az":  "Xala",
        "tr":  "Teyze",
        "en":  "Aunt",
        "es":  "Tía",
        "class":  "4",
        "notes":  "443 + 0"
    },
    {
        "code":  "4431",
        "meaning":  "Дядя",
        "az":  "Dayı",
        "tr":  "Dayı",
        "en":  "Uncle",
        "es":  "Tío",
        "class":  "4",
        "notes":  "443 + 1"
    },
    {
        "code":  "4440",
        "meaning":  "Внучка",
        "az":  "Qız nəvə",
        "tr":  "Kız torun",
        "en":  "Granddaughter",
        "es":  "Nieta",
        "class":  "4",
        "notes":  "Младшее поколение (444 + 0)"
    },
    {
        "code":  "4441",
        "meaning":  "Внук",
        "az":  "Oğlan nəvə",
        "tr":  "Erkek torun",
        "en":  "Grandson",
        "es":  "Nieto",
        "class":  "4",
        "notes":  "Младшее поколение (444 + 1)"
    },
    {
        "code":  "4444",
        "meaning":  "Крёстный",
        "az":  "Xaç atası",
        "tr":  "Vaftiz babası",
        "en":  "Godfather",
        "es":  "Padrino",
        "class":  "4",
        "notes":  "Духовное родство (40 4444 = Крёстная"
    },
    {
        "code":  "4450",
        "meaning":  "Племянница",
        "az":  "Qız qardaşoğlu",
        "tr":  "Yeğen",
        "en":  "Niece",
        "es":  "Sobrina",
        "class":  "4",
        "notes":  "445 + 0"
    },
    {
        "code":  "4451",
        "meaning":  "Племянник",
        "az":  "Oğlan qardaşoğlu",
        "tr":  "Erkek yeğen",
        "en":  "Nephew",
        "es":  "Sobrino",
        "class":  "4",
        "notes":  "445 + 1"
    },
    {
        "code":  "4460",
        "meaning":  "Невеста",
        "az":  "Gəlin",
        "tr":  "Gelin",
        "en":  "Bride",
        "es":  "Novia",
        "class":  "4",
        "notes":  "Девушка в паре"
    },
    {
        "code":  "4461",
        "meaning":  "Жених",
        "az":  "Bəy",
        "tr":  "Damat",
        "en":  "Groom",
        "es":  "Novio",
        "class":  "4",
        "notes":  "Парень в паре"
    },
    {
        "code":  "450",
        "meaning":  "Питомец",
        "az":  "Ev heyvanı",
        "tr":  "Evcil hayvan",
        "en":  "Pet",
        "es":  "Mascota",
        "class":  "4",
        "notes":  "Круглый якорь домашних животных (41 + код = самец"
    },
    {
        "code":  "451",
        "meaning":  "Собака",
        "az":  "İt",
        "tr":  "Köpek",
        "en":  "Dog",
        "es":  "Perro",
        "class":  "4",
        "notes":  "41 451 = Кобель"
    },
    {
        "code":  "452",
        "meaning":  "Кошка",
        "az":  "Pişik",
        "tr":  "Kedi",
        "en":  "Cat",
        "es":  "Gato",
        "class":  "4",
        "notes":  "41 452 = Кот"
    },
    {
        "code":  "453",
        "meaning":  "Корова",
        "az":  "İnək",
        "tr":  "İnek",
        "en":  "Cow",
        "es":  "Vaca",
        "class":  "4",
        "notes":  "41 453 = Бык"
    },
    {
        "code":  "454",
        "meaning":  "Лошадь",
        "az":  "At",
        "tr":  "At",
        "en":  "Horse",
        "es":  "Caballo",
        "class":  "4",
        "notes":  "41 454 = Конь"
    },
    {
        "code":  "455",
        "meaning":  "Овца",
        "az":  "Qoyun",
        "tr":  "Koyun",
        "en":  "Sheep",
        "es":  "Oveja",
        "class":  "4",
        "notes":  "41 455 = Баран"
    },
    {
        "code":  "456",
        "meaning":  "Коза",
        "az":  "Keçi",
        "tr":  "Keçi",
        "en":  "Goat",
        "es":  "Cabra",
        "class":  "4",
        "notes":  "41 456 = Козёл"
    },
    {
        "code":  "457",
        "meaning":  "Свинья",
        "az":  "Donuz",
        "tr":  "Domuz",
        "en":  "Pig",
        "es":  "Cerdo",
        "class":  "4",
        "notes":  "41 457 = Кабан"
    },
    {
        "code":  "458",
        "meaning":  "Кролик",
        "az":  "Dovşan",
        "tr":  "Tavşan",
        "en":  "Rabbit",
        "es":  "Conejo",
        "class":  "4",
        "notes":  "Заяц"
    },
    {
        "code":  "459",
        "meaning":  "Мышь",
        "az":  "Siçan",
        "tr":  "Fare",
        "en":  "Mouse",
        "es":  "Ratón",
        "class":  "4",
        "notes":  "Мелкий грызун"
    },
    {
        "code":  "4500",
        "meaning":  "Крыса",
        "az":  "Siçovul",
        "tr":  "Sıçan",
        "en":  "Rat",
        "es":  "Rata",
        "class":  "4",
        "notes":  "Грызун"
    },
    {
        "code":  "4501",
        "meaning":  "Волк",
        "az":  "Canavar",
        "tr":  "Kurt",
        "en":  "Wolf",
        "es":  "Lobo",
        "class":  "4",
        "notes":  "Дикий хищник"
    },
    {
        "code":  "4502",
        "meaning":  "Лиса",
        "az":  "Tülkü",
        "tr":  "Tilki",
        "en":  "Fox",
        "es":  "Zorro",
        "class":  "4",
        "notes":  "Дикий хищник"
    },
    {
        "code":  "4503",
        "meaning":  "Медведь",
        "az":  "Ayı",
        "tr":  "Ayı",
        "en":  "Bear",
        "es":  "Oso",
        "class":  "4",
        "notes":  "Крупный зверь"
    },
    {
        "code":  "4504",
        "meaning":  "Лев",
        "az":  "Şir",
        "tr":  "Aslan",
        "en":  "Lion",
        "es":  "León",
        "class":  "4",
        "notes":  "Хищник"
    },
    {
        "code":  "4505",
        "meaning":  "Тигр",
        "az":  "Pələng",
        "tr":  "Kaplan",
        "en":  "Tiger",
        "es":  "Tigre",
        "class":  "4",
        "notes":  "Хищник"
    },
    {
        "code":  "4506",
        "meaning":  "Слон",
        "az":  "Fil",
        "tr":  "Fil",
        "en":  "Elephant",
        "es":  "Elefante",
        "class":  "4",
        "notes":  "Крупное животное"
    },
    {
        "code":  "4507",
        "meaning":  "Змея",
        "az":  "İlan",
        "tr":  "Yılan",
        "en":  "Snake",
        "es":  "Serpiente",
        "class":  "4",
        "notes":  "Рептилия"
    },
    {
        "code":  "4508",
        "meaning":  "Черепаха",
        "az":  "Tısbağa",
        "tr":  "Kaplumbağa",
        "en":  "Turtle",
        "es":  "Tortuga",
        "class":  "4",
        "notes":  "Рептилия"
    },
    {
        "code":  "4509",
        "meaning":  "Обезьяна",
        "az":  "Meymun",
        "tr":  "Maymun",
        "en":  "Monkey",
        "es":  "Mono",
        "class":  "4",
        "notes":  "Примат"
    },
    {
        "code":  "460",
        "meaning":  "Пернатые",
        "az":  "Quşlar",
        "tr":  "Kuşlar",
        "en":  "Birds",
        "es":  "Aves",
        "class":  "4",
        "notes":  "Круглый якорь птиц"
    },
    {
        "code":  "461",
        "meaning":  "Курица",
        "az":  "Toyuq",
        "tr":  "Tavuk",
        "en":  "Chicken",
        "es":  "Gallina",
        "class":  "4",
        "notes":  "[Птица живая] 41 461 = Петух"
    },
    {
        "code":  "462",
        "meaning":  "Утка",
        "az":  "Ördək",
        "tr":  "Ördek",
        "en":  "Duck",
        "es":  "Pato",
        "class":  "4",
        "notes":  "Домашняя или дикая птица"
    },
    {
        "code":  "463",
        "meaning":  "Гусь",
        "az":  "Qaz",
        "tr":  "Kaz",
        "en":  "Goose",
        "es":  "Ganso",
        "class":  "4",
        "notes":  "Птица"
    },
    {
        "code":  "464",
        "meaning":  "Голубь",
        "az":  "Göyərçin",
        "tr":  "Güvercin",
        "en":  "Pigeon",
        "es":  "Paloma",
        "class":  "4",
        "notes":  "Городская птица"
    },
    {
        "code":  "465",
        "meaning":  "Воробей",
        "az":  "Sərçə",
        "tr":  "Serçe",
        "en":  "Sparrow",
        "es":  "Gorrión",
        "class":  "4",
        "notes":  "Мелкая птица"
    },
    {
        "code":  "466",
        "meaning":  "Ворона",
        "az":  "Qarğa",
        "tr":  "Karga",
        "en":  "Crow",
        "es":  "Cuervo",
        "class":  "4",
        "notes":  "Птица"
    },
    {
        "code":  "467",
        "meaning":  "Орёл",
        "az":  "Qartal",
        "tr":  "Kartal",
        "en":  "Eagle",
        "es":  "Águila",
        "class":  "4",
        "notes":  "Хищная птица"
    },
    {
        "code":  "468",
        "meaning":  "Лебедь",
        "az":  "Qu quşu",
        "tr":  "Kuğu",
        "en":  "Swan",
        "es":  "Cisne",
        "class":  "4",
        "notes":  "Водоплавающая птица"
    },
    {
        "code":  "469",
        "meaning":  "Чайка",
        "az":  "Qağayı",
        "tr":  "Martı",
        "en":  "Seagull",
        "es":  "Gaviota",
        "class":  "4",
        "notes":  "Морская птица"
    },
    {
        "code":  "4600",
        "meaning":  "Индюк",
        "az":  "Hinduşka",
        "tr":  "Hindi",
        "en":  "Turkey",
        "es":  "Pavo",
        "class":  "4",
        "notes":  "Домашняя птица"
    },
    {
        "code":  "4601",
        "meaning":  "Сокол",
        "az":  "Şahin",
        "tr":  "Şahin",
        "en":  "Falcon",
        "es":  "Halcón",
        "class":  "4",
        "notes":  "Хищная птица"
    },
    {
        "code":  "470",
        "meaning":  "Морские обитатели",
        "az":  "Dəniz canlıları",
        "tr":  "Deniz canlıları",
        "en":  "Marine life",
        "es":  "Fauna marina",
        "class":  "4",
        "notes":  "Круглый якорь водной фауны и живой рыбы"
    },
    {
        "code":  "471",
        "meaning":  "Дельфин",
        "az":  "Delfin",
        "tr":  "Yunus",
        "en":  "Dolphin",
        "es":  "Delfín",
        "class":  "4",
        "notes":  "Морское млекопитающее"
    },
    {
        "code":  "472",
        "meaning":  "Кит",
        "az":  "Balina",
        "tr":  "Balina",
        "en":  "Whale",
        "es":  "Ballena",
        "class":  "4",
        "notes":  "Морское млекопитающее"
    },
    {
        "code":  "473",
        "meaning":  "Акула",
        "az":  "Köpəkbalığı",
        "tr":  "Köpekbalığı",
        "en":  "Shark",
        "es":  "Tiburón",
        "class":  "4",
        "notes":  "Морской хищник"
    },
    {
        "code":  "474",
        "meaning":  "Краб",
        "az":  "Xərçəng",
        "tr":  "Yengeç",
        "en":  "Crab",
        "es":  "Cangrejo",
        "class":  "4",
        "notes":  "Ракообразное"
    },
    {
        "code":  "475",
        "meaning":  "Креветка",
        "az":  "Krevet",
        "tr":  "Karides",
        "en":  "Shrimp",
        "es":  "Gamba",
        "class":  "4",
        "notes":  "Ракообразное"
    },
    {
        "code":  "476",
        "meaning":  "Осьминог",
        "az":  "Səkkizayaq",
        "tr":  "Ahtapot",
        "en":  "Octopus",
        "es":  "Pulpo",
        "class":  "4",
        "notes":  "Моллюск"
    },
    {
        "code":  "477",
        "meaning":  "Медуза",
        "az":  "Meduza",
        "tr":  "Denizanası",
        "en":  "Jellyfish",
        "es":  "Medusa",
        "class":  "4",
        "notes":  "Морское животное"
    },
    {
        "code":  "478",
        "meaning":  "Лягушка",
        "az":  "Qurbağa",
        "tr":  "Kurbağa",
        "en":  "Frog",
        "es":  "Rana",
        "class":  "4",
        "notes":  "Земноводное"
    },
    {
        "code":  "480",
        "meaning":  "Насекомые",
        "az":  "Həşəratlar",
        "tr":  "Böcekler",
        "en":  "Insects",
        "es":  "Insectos",
        "class":  "4",
        "notes":  "Круглый якорь насекомых и жуков"
    },
    {
        "code":  "481",
        "meaning":  "Пчела",
        "az":  "Arı",
        "tr":  "Arı",
        "en":  "Bee",
        "es":  "Abeja",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "482",
        "meaning":  "Оса",
        "az":  "Eşşəkarısı",
        "tr":  "Yaban arısı",
        "en":  "Wasp",
        "es":  "Avispa",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "483",
        "meaning":  "Муха",
        "az":  "Milçək",
        "tr":  "Sinek",
        "en":  "Fly",
        "es":  "Mosca",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "484",
        "meaning":  "Комар",
        "az":  "Ağcaqanad",
        "tr":  "Sivrisinek",
        "en":  "Mosquito",
        "es":  "Mosquito",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "485",
        "meaning":  "Бабочка",
        "az":  "Kəpənək",
        "tr":  "Kelebek",
        "en":  "Butterfly",
        "es":  "Mariposa",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "486",
        "meaning":  "Муравей",
        "az":  "Qarışqa",
        "tr":  "Karınca",
        "en":  "Ant",
        "es":  "Hormiga",
        "class":  "4",
        "notes":  "Насекомое"
    },
    {
        "code":  "487",
        "meaning":  "Паук",
        "az":  "Hörümçək",
        "tr":  "Örümcek",
        "en":  "Spider",
        "es":  "Araña",
        "class":  "4",
        "notes":  "Паукообразное"
    },
    {
        "code":  "490",
        "meaning":  "Растительность",
        "az":  "Bitki örtüyü",
        "tr":  "Bitki örtüsü",
        "en":  "Vegetation",
        "es":  "Vegetación",
        "class":  "4",
        "notes":  "Круглый якорь флоры и растений"
    },
    {
        "code":  "491",
        "meaning":  "Дерево",
        "az":  "Ağac",
        "tr":  "Ağaç",
        "en":  "Tree",
        "es":  "Árbol",
        "class":  "4",
        "notes":  "Растение"
    },
    {
        "code":  "492",
        "meaning":  "Цветок",
        "az":  "Gül",
        "tr":  "Çiçek",
        "en":  "Flower",
        "es":  "Flor",
        "class":  "4",
        "notes":  "Растение"
    },
    {
        "code":  "493",
        "meaning":  "Трава",
        "az":  "Ot",
        "tr":  "Ot",
        "en":  "Grass",
        "es":  "Hierba",
        "class":  "4",
        "notes":  "Зелень и газон"
    },
    {
        "code":  "494",
        "meaning":  "Куст",
        "az":  "Kol",
        "tr":  "Çalı",
        "en":  "Bush",
        "es":  "Arbusto",
        "class":  "4",
        "notes":  "Кустарник"
    },
    {
        "code":  "495",
        "meaning":  "Лист",
        "az":  "Yarpaq",
        "tr":  "Yaprak",
        "en":  "Leaf",
        "es":  "Hoja",
        "class":  "4",
        "notes":  "Часть растения"
    },
    {
        "code":  "496",
        "meaning":  "Ветка",
        "az":  "Budaq",
        "tr":  "Dal",
        "en":  "Branch",
        "es":  "Rama",
        "class":  "4",
        "notes":  "Часть дерева"
    },
    {
        "code":  "497",
        "meaning":  "Корень",
        "az":  "Kök",
        "tr":  "Kök",
        "en":  "Root",
        "es":  "Raíz",
        "class":  "4",
        "notes":  "Подземная часть растения"
    },
    {
        "code":  "498",
        "meaning":  "Гриб",
        "az":  "Göbələk",
        "tr":  "Mantar",
        "en":  "Mushroom",
        "es":  "Hongo",
        "class":  "4",
        "notes":  "Царство грибов"
    },
    {
        "code":  "499",
        "meaning":  "Ягода",
        "az":  "Giləmeyvə",
        "tr":  "Böğürtlen",
        "en":  "Berry",
        "es":  "Baya",
        "class":  "4",
        "notes":  "Плод"
    },
    {
        "code":  "4900",
        "meaning":  "Зерно",
        "az":  "Taxıl",
        "tr":  "Tahıl",
        "en":  "Grain",
        "es":  "Grano",
        "class":  "4",
        "notes":  "Семена"
    },
    {
        "code":  "4901",
        "meaning":  "Пшеница",
        "az":  "Buğda",
        "tr":  "Buğday",
        "en":  "Wheat",
        "es":  "Trigo",
        "class":  "4",
        "notes":  "Злак"
    },
    {
        "code":  "50",
        "meaning":  "Новый",
        "az":  "Yeni",
        "tr":  "Yeni",
        "en":  "New",
        "es":  "Nuevo",
        "class":  "5",
        "notes":  "Ядро возраста и новизны (0 50 = Старый)"
    },
    {
        "code":  "500",
        "meaning":  "Новейший",
        "az":  "Ən yeni",
        "tr":  "En yeni",
        "en":  "Newest",
        "es":  "Novísimo",
        "class":  "5",
        "notes":  "Только что созданный"
    },
    {
        "code":  "5000",
        "meaning":  "Младенческий",
        "az":  "Körpəlik",
        "tr":  "Bebeksi",
        "en":  "Infantile",
        "es":  "Infantil",
        "class":  "5",
        "notes":  "Новорождённый и чистый лист (ноль оценок)"
    },
    {
        "code":  "5005",
        "meaning":  "Частый",
        "az":  "Tez-tez",
        "tr":  "Sık",
        "en":  "Frequent",
        "es":  "Frecuente",
        "class":  "5",
        "notes":  "Мнемонический якорь (0 5005 = Редкий)"
    },
    {
        "code":  "5006",
        "meaning":  "Ранний",
        "az":  "Erkən",
        "tr":  "Erken",
        "en":  "Early",
        "es":  "Temprano",
        "class":  "5",
        "notes":  "Мнемонический якорь (ассоциация 06:00 утра)"
    },
    {
        "code":  "501",
        "meaning":  "Детский",
        "az":  "Uşaq",
        "tr":  "Çocuksu",
        "en":  "Childish",
        "es":  "Infantil",
        "class":  "5",
        "notes":  "Возрастная шкала"
    },
    {
        "code":  "502",
        "meaning":  "Молодой",
        "az":  "Gənc",
        "tr":  "Genç",
        "en":  "Young",
        "es":  "Joven",
        "class":  "5",
        "notes":  "Юный (возрастная шкала)"
    },
    {
        "code":  "503",
        "meaning":  "Зрелый",
        "az":  "Yetkin",
        "tr":  "Olgun",
        "en":  "Mature",
        "es":  "Maduro",
        "class":  "5",
        "notes":  "Взрослый (возрастная шкала)"
    },
    {
        "code":  "504",
        "meaning":  "Современный",
        "az":  "Müasir",
        "tr":  "Modern",
        "en":  "Modern",
        "es":  "Moderno",
        "class":  "5",
        "notes":  "Актуальный"
    },
    {
        "code":  "505",
        "meaning":  "Недавний",
        "az":  "Yaxın",
        "tr":  "Yakın tarihli",
        "en":  "Recent",
        "es":  "Reciente",
        "class":  "5",
        "notes":  "Прошлый"
    },
    {
        "code":  "506",
        "meaning":  "Пожилой",
        "az":  "Yaşlı",
        "tr":  "Yaşlı",
        "en":  "Elderly",
        "es":  "Anciano",
        "class":  "5",
        "notes":  "Возрастная шкала"
    },
    {
        "code":  "507",
        "meaning":  "Старинный",
        "az":  "Qədimi",
        "tr":  "Eski",
        "en":  "Antique",
        "es":  "Antiguo",
        "class":  "5",
        "notes":  "Возрастная шкала"
    },
    {
        "code":  "508",
        "meaning":  "Антикварный",
        "az":  "Əntiq",
        "tr":  "Antika",
        "en":  "Antiquarian",
        "es":  "De época",
        "class":  "5",
        "notes":  "Вековой"
    },
    {
        "code":  "509",
        "meaning":  "Древний",
        "az":  "Qədim",
        "tr":  "Antik",
        "en":  "Ancient",
        "es":  "Arcaico",
        "class":  "5",
        "notes":  "Первобытный (пик шкалы возраста)"
    },
    {
        "code":  "5010",
        "meaning":  "Регулярный",
        "az":  "Müntəzəm",
        "tr":  "Düzenli",
        "en":  "Regular",
        "es":  "Regular",
        "class":  "5",
        "notes":  "Постоянный по времени"
    },
    {
        "code":  "5011",
        "meaning":  "Будущий",
        "az":  "Gələcək",
        "tr":  "Gelecek",
        "en":  "Future",
        "es":  "Futuro",
        "class":  "5",
        "notes":  "Предстоящий"
    },
    {
        "code":  "5012",
        "meaning":  "Поздний",
        "az":  "Gec",
        "tr":  "Geç",
        "en":  "Late",
        "es":  "Tardío",
        "class":  "5",
        "notes":  "Мнемонический якорь (ассоциация 12:00 ночи)"
    },
    {
        "code":  "5013",
        "meaning":  "Срочный",
        "az":  "Təcili",
        "tr":  "Acil",
        "en":  "Urgent",
        "es":  "Urgente",
        "class":  "5",
        "notes":  "0 5013 = Несрочный"
    },
    {
        "code":  "5015",
        "meaning":  "Свежий",
        "az":  "Təzə",
        "tr":  "Taze",
        "en":  "Fresh",
        "es":  "Fresco",
        "class":  "5",
        "notes":  "О еде или воздухе"
    },
    {
        "code":  "51",
        "meaning":  "Большой",
        "az":  "Böyük",
        "tr":  "Büyük",
        "en":  "Big",
        "es":  "Grande",
        "class":  "5",
        "notes":  "Ядро размеров и формы (0 51 = Маленький)"
    },
    {
        "code":  "510",
        "meaning":  "Маленький",
        "az":  "Kiçik",
        "tr":  "Küçük",
        "en":  "Small",
        "es":  "Pequeño",
        "class":  "5",
        "notes":  "Нулевой старт размерной шкалы"
    },
    {
        "code":  "5100",
        "meaning":  "Микроскопический",
        "az":  "Mikroskopik",
        "tr":  "Mikroskobik",
        "en":  "Microscopic",
        "es":  "Microscópico",
        "class":  "5",
        "notes":  "Крошечный"
    },
    {
        "code":  "511",
        "meaning":  "Длинный",
        "az":  "Uzun",
        "tr":  "Uzun",
        "en":  "Long",
        "es":  "Largo",
        "class":  "5",
        "notes":  "0 511 = Короткий (поднято по частотности)"
    },
    {
        "code":  "512",
        "meaning":  "Широкий",
        "az":  "Geniş",
        "tr":  "Geniş",
        "en":  "Wide",
        "es":  "Ancho",
        "class":  "5",
        "notes":  "Размер по ширине"
    },
    {
        "code":  "513",
        "meaning":  "Средний",
        "az":  "Orta",
        "tr":  "Orta",
        "en":  "Medium",
        "es":  "Mediano",
        "class":  "5",
        "notes":  "Обычный размер (середина шкалы)"
    },
    {
        "code":  "514",
        "meaning":  "Глубокий",
        "az":  "Dərin",
        "tr":  "Derin",
        "en":  "Deep",
        "es":  "Profundo",
        "class":  "5",
        "notes":  "0 514 = Мелкий"
    },
    {
        "code":  "515",
        "meaning":  "Высокий",
        "az":  "Hündür",
        "tr":  "Yüksek",
        "en":  "High",
        "es":  "Alto",
        "class":  "5",
        "notes":  "0 515 = Низкий"
    },
    {
        "code":  "516",
        "meaning":  "Толстый",
        "az":  "Qalın",
        "tr":  "Kalın",
        "en":  "Thick",
        "es":  "Grueso",
        "class":  "5",
        "notes":  "Плотный"
    },
    {
        "code":  "517",
        "meaning":  "Полный",
        "az":  "Dolu",
        "tr":  "Dolu",
        "en":  "Full",
        "es":  "Lleno",
        "class":  "5",
        "notes":  "Наполненный (0 517 = Пустой)"
    },
    {
        "code":  "518",
        "meaning":  "Огромный",
        "az":  "Nəhəng",
        "tr":  "Kocaman",
        "en":  "Huge",
        "es":  "Enorme",
        "class":  "5",
        "notes":  "Громадный"
    },
    {
        "code":  "519",
        "meaning":  "Гигантский",
        "az":  "Nəhəngvari",
        "tr":  "Devasa",
        "en":  "Gigantic",
        "es":  "Gigantesco",
        "class":  "5",
        "notes":  "Бесконечный по размеру"
    },
    {
        "code":  "5110",
        "meaning":  "Круглый",
        "az":  "Dairəvi",
        "tr":  "Yuvarlak",
        "en":  "Round",
        "es":  "Redondo",
        "class":  "5",
        "notes":  "Форма"
    },
    {
        "code":  "5111",
        "meaning":  "Квадратный",
        "az":  "Kvadrat",
        "tr":  "Kare",
        "en":  "Square",
        "es":  "Cuadrado",
        "class":  "5",
        "notes":  "Форма"
    },
    {
        "code":  "5112",
        "meaning":  "Прямоугольный",
        "az":  "Düzbucaqlı",
        "tr":  "Dikdörtgen",
        "en":  "Rectangular",
        "es":  "Rectangular",
        "class":  "5",
        "notes":  "Форма"
    },
    {
        "code":  "5113",
        "meaning":  "Треугольный",
        "az":  "Üçbucaqlı",
        "tr":  "Üçgen",
        "en":  "Triangular",
        "es":  "Triangular",
        "class":  "5",
        "notes":  "Форма"
    },
    {
        "code":  "5114",
        "meaning":  "Прямой",
        "az":  "Düz",
        "tr":  "Düz",
        "en":  "Straight",
        "es":  "Recto",
        "class":  "5",
        "notes":  "Ровный (0 5114 = Кривой)"
    },
    {
        "code":  "5115",
        "meaning":  "Узкий",
        "az":  "Dar",
        "tr":  "Dar",
        "en":  "Narrow",
        "es":  "Estrecho",
        "class":  "5",
        "notes":  "Тонкий и худой и тесный (визуальный якорь 11)"
    },
    {
        "code":  "5116",
        "meaning":  "Близкий",
        "az":  "Yaxın",
        "tr":  "Yakın",
        "en":  "Near",
        "es":  "Cercano",
        "class":  "5",
        "notes":  "Рядом (0 5116 = Далёкий)"
    },
    {
        "code":  "5117",
        "meaning":  "Острый",
        "az":  "İti",
        "tr":  "Keskin",
        "en":  "Sharp",
        "es":  "Afilado",
        "class":  "5",
        "notes":  "0 5117 = Тупой"
    },
    {
        "code":  "5118",
        "meaning":  "Правый",
        "az":  "Sağ",
        "tr":  "Sağ",
        "en":  "Right",
        "es":  "Derecho",
        "class":  "5",
        "notes":  "0 5118 = Левый"
    },
    {
        "code":  "5119",
        "meaning":  "Верхний",
        "az":  "Üst",
        "tr":  "Üst",
        "en":  "Upper",
        "es":  "Superior",
        "class":  "5",
        "notes":  "0 5119 = Нижний"
    },
    {
        "code":  "5120",
        "meaning":  "Внутренний",
        "az":  "Daxili",
        "tr":  "İç",
        "en":  "Internal",
        "es":  "Interno",
        "class":  "5",
        "notes":  "0 5120 = Внешний"
    },
    {
        "code":  "52",
        "meaning":  "Лёгкий",
        "az":  "Asan",
        "tr":  "Kolay",
        "en":  "Easy",
        "es":  "Fácil",
        "class":  "5",
        "notes":  "Ядро сложности и доступа (0 52 = Сложный)"
    },
    {
        "code":  "520",
        "meaning":  "Бесплатный",
        "az":  "Pulsuz",
        "tr":  "Ücretsiz",
        "en":  "Free",
        "es":  "Gratis",
        "class":  "5",
        "notes":  "Даровой"
    },
    {
        "code":  "5200",
        "meaning":  "Элементарный",
        "az":  "İbtidai",
        "tr":  "Basit",
        "en":  "Elementary",
        "es":  "Elemental",
        "class":  "5",
        "notes":  "Простейший"
    },
    {
        "code":  "521",
        "meaning":  "Доступный",
        "az":  "Əlçatan",
        "tr":  "Erişilebilir",
        "en":  "Accessible",
        "es":  "Accesible",
        "class":  "5",
        "notes":  "Открытый (0 521 = Закрытый)"
    },
    {
        "code":  "522",
        "meaning":  "Понятный",
        "az":  "Aydın",
        "tr":  "Anlaşılır",
        "en":  "Clear",
        "es":  "Claro",
        "class":  "5",
        "notes":  "Ясный (0 522 = Запутанный)"
    },
    {
        "code":  "523",
        "meaning":  "Удобный",
        "az":  "Rahat",
        "tr":  "Rahat",
        "en":  "Comfortable",
        "es":  "Cómodo",
        "class":  "5",
        "notes":  "Комфортный (0 523 = Неудобный)"
    },
    {
        "code":  "524",
        "meaning":  "Возможный",
        "az":  "Mümkün",
        "tr":  "Mümkün",
        "en":  "Possible",
        "es":  "Posible",
        "class":  "5",
        "notes":  "Допустимый"
    },
    {
        "code":  "525",
        "meaning":  "Обычный",
        "az":  "Adi",
        "tr":  "Sıradan",
        "en":  "Ordinary",
        "es":  "Común",
        "class":  "5",
        "notes":  "Стандартный"
    },
    {
        "code":  "526",
        "meaning":  "Сложный",
        "az":  "Mürəkkəb",
        "tr":  "Karmaşık",
        "en":  "Complex",
        "es":  "Complejo",
        "class":  "5",
        "notes":  "Замысловатый"
    },
    {
        "code":  "527",
        "meaning":  "Трудный",
        "az":  "Çətin",
        "tr":  "Zor",
        "en":  "Difficult",
        "es":  "Difícil",
        "class":  "5",
        "notes":  "Тяжёлый по усилиям"
    },
    {
        "code":  "528",
        "meaning":  "Редкий",
        "az":  "Nadir",
        "tr":  "Nadir",
        "en":  "Rare",
        "es":  "Raro",
        "class":  "5",
        "notes":  "Эксклюзивный"
    },
    {
        "code":  "529",
        "meaning":  "Невозможный",
        "az":  "Qeyri-mümkün",
        "tr":  "İmkansız",
        "en":  "Impossible",
        "es":  "Imposible",
        "class":  "5",
        "notes":  "Запрещённый (пик шкалы)"
    },
    {
        "code":  "5210",
        "meaning":  "Свободный",
        "az":  "Azad",
        "tr":  "Serbest",
        "en":  "Free",
        "es":  "Libre",
        "class":  "5",
        "notes":  "0 5210 = Занятый"
    },
    {
        "code":  "5211",
        "meaning":  "Официальный",
        "az":  "Rəsmi",
        "tr":  "Resmi",
        "en":  "Official",
        "es":  "Oficial",
        "class":  "5",
        "notes":  "Законный (0 5211 = Незаконный)"
    },
    {
        "code":  "5212",
        "meaning":  "Отдельный",
        "az":  "Ayrı",
        "tr":  "Ayrı",
        "en":  "Separate",
        "es":  "Separado",
        "class":  "5",
        "notes":  "Частный (0 5212 = Общий)"
    },
    {
        "code":  "5213",
        "meaning":  "Местный",
        "az":  "Yerli",
        "tr":  "Yerel",
        "en":  "Local",
        "es":  "Local",
        "class":  "5",
        "notes":  "0 5213 = Иностранный"
    },
    {
        "code":  "53",
        "meaning":  "Быстрый",
        "az":  "Sürətli",
        "tr":  "Hızlı",
        "en":  "Fast",
        "es":  "Rápido",
        "class":  "5",
        "notes":  "Ядро скорости и темпа (0 53 = Медленный)"
    },
    {
        "code":  "530",
        "meaning":  "Медленный",
        "az":  "Yavaş",
        "tr":  "Yavaş",
        "en":  "Slow",
        "es":  "Lento",
        "class":  "5",
        "notes":  "Неспешный"
    },
    {
        "code":  "5300",
        "meaning":  "Неподвижный",
        "az":  "Hərəkətsiz",
        "tr":  "Hareketsiz",
        "en":  "Motionless",
        "es":  "Inmóvil",
        "class":  "5",
        "notes":  "Замерший (нулевая скорость)"
    },
    {
        "code":  "531",
        "meaning":  "Плавный",
        "az":  "Səlis",
        "tr":  "Akıcı",
        "en":  "Smooth",
        "es":  "Fluido",
        "class":  "5",
        "notes":  "Размеренный"
    },
    {
        "code":  "532",
        "meaning":  "Спокойный",
        "az":  "Sakit",
        "tr":  "Sakin",
        "en":  "Calm",
        "es":  "Tranquilo",
        "class":  "5",
        "notes":  "Умеренный по темпу"
    },
    {
        "code":  "533",
        "meaning":  "Умеренный",
        "az":  "Mülayim",
        "tr":  "Ilımlı",
        "en":  "Moderate",
        "es":  "Moderado",
        "class":  "5",
        "notes":  "Средний темп"
    },
    {
        "code":  "534",
        "meaning":  "Бодрый",
        "az":  "Gümrah",
        "tr":  "Dinç",
        "en":  "Brisk",
        "es":  "Animado",
        "class":  "5",
        "notes":  "Живой темп"
    },
    {
        "code":  "535",
        "meaning":  "Проворный",
        "az":  "Çevik",
        "tr":  "Çevik",
        "en":  "Agile",
        "es":  "Ágil",
        "class":  "5",
        "notes":  "Быстрый"
    },
    {
        "code":  "536",
        "meaning":  "Спешный",
        "az":  "Tələsik",
        "tr":  "Aceleci",
        "en":  "Hasty",
        "es":  "Apresurado",
        "class":  "5",
        "notes":  "Торопливый"
    },
    {
        "code":  "537",
        "meaning":  "Стремительный",
        "az":  "Şiddətli",
        "tr":  "Atılgan",
        "en":  "Rapid",
        "es":  "Vertiginoso",
        "class":  "5",
        "notes":  "Высокая скорость"
    },
    {
        "code":  "538",
        "meaning":  "Сверхбыстрый",
        "az":  "İfrat sürətli",
        "tr":  "Çok hızlı",
        "en":  "Ultrafast",
        "es":  "Ultrarrápido",
        "class":  "5",
        "notes":  "Почти мгновенный"
    },
    {
        "code":  "539",
        "meaning":  "Молниеносный",
        "az":  "İldırımsürətli",
        "tr":  "Yıldırım gibi",
        "en":  "Lightning",
        "es":  "Fulminante",
        "class":  "5",
        "notes":  "Мгновенный (пик скорости)"
    },
    {
        "code":  "5310",
        "meaning":  "Внезапный",
        "az":  "Qəfil",
        "tr":  "Ani",
        "en":  "Sudden",
        "es":  "Repentino",
        "class":  "5",
        "notes":  "Резкий"
    },
    {
        "code":  "5311",
        "meaning":  "Постепенный",
        "az":  "Tədrici",
        "tr":  "Kademeli",
        "en":  "Gradual",
        "es":  "Gradual",
        "class":  "5",
        "notes":  "Шаг за шагом"
    },
    {
        "code":  "54",
        "meaning":  "Сильный",
        "az":  "Güclü",
        "tr":  "Güçlü",
        "en":  "Strong",
        "es":  "Fuerte",
        "class":  "5",
        "notes":  "Ядро силы и веса и прочности (0 54 = Слабый)"
    },
    {
        "code":  "540",
        "meaning":  "Слабый",
        "az":  "Zəif",
        "tr":  "Zayıf",
        "en":  "Weak",
        "es":  "Débil",
        "class":  "5",
        "notes":  "Хрупкий"
    },
    {
        "code":  "5400",
        "meaning":  "Невесомый",
        "az":  "Çəkisiz",
        "tr":  "Ağırlıksız",
        "en":  "Weightless",
        "es":  "Ingrávido",
        "class":  "5",
        "notes":  "Воздушный (нулевой вес)"
    },
    {
        "code":  "541",
        "meaning":  "Лёгкий по весу",
        "az":  "Yüngül",
        "tr":  "Hafif",
        "en":  "Light",
        "es":  "Ligero",
        "class":  "5",
        "notes":  "Малый вес"
    },
    {
        "code":  "542",
        "meaning":  "Мягкий",
        "az":  "Yumşaq",
        "tr":  "Yumuşak",
        "en":  "Soft",
        "es":  "Blando",
        "class":  "5",
        "notes":  "0 542 = Твёрдый"
    },
    {
        "code":  "543",
        "meaning":  "Гибкий",
        "az":  "Elastik",
        "tr":  "Esnek",
        "en":  "Flexible",
        "es":  "Flexible",
        "class":  "5",
        "notes":  "Эластичный"
    },
    {
        "code":  "544",
        "meaning":  "Упругий",
        "az":  "Möhkəm",
        "tr":  "Dayanıklı",
        "en":  "Resilient",
        "es":  "Elástico",
        "class":  "5",
        "notes":  "Плотный"
    },
    {
        "code":  "545",
        "meaning":  "Твёрдый",
        "az":  "Bərk",
        "tr":  "Sert",
        "en":  "Hard",
        "es":  "Duro",
        "class":  "5",
        "notes":  "Жёсткий"
    },
    {
        "code":  "546",
        "meaning":  "Тяжёлый",
        "az":  "Ağır",
        "tr":  "Ağır",
        "en":  "Heavy",
        "es":  "Pesado",
        "class":  "5",
        "notes":  "Большой вес"
    },
    {
        "code":  "547",
        "meaning":  "Прочный",
        "az":  "Davamlı",
        "tr":  "Sağlam",
        "en":  "Durable",
        "es":  "Resistente",
        "class":  "5",
        "notes":  "Надёжный"
    },
    {
        "code":  "548",
        "meaning":  "Мощный",
        "az":  "Qüdrətli",
        "tr":  "Kudretli",
        "en":  "Powerful",
        "es":  "Potente",
        "class":  "5",
        "notes":  "Могучий"
    },
    {
        "code":  "549",
        "meaning":  "Несокрушимый",
        "az":  "Sarsılmaz",
        "tr":  "Yıkılmaz",
        "en":  "Indestructible",
        "es":  "Indestructible",
        "class":  "5",
        "notes":  "Стальной (пик прочности)"
    },
    {
        "code":  "5410",
        "meaning":  "Гладкий",
        "az":  "Hamar",
        "tr":  "Pürüzsüz",
        "en":  "Smooth",
        "es":  "Liso",
        "class":  "5",
        "notes":  "0 5410 = Шершавый"
    },
    {
        "code":  "5411",
        "meaning":  "Целый",
        "az":  "Bütöv",
        "tr":  "Bütün",
        "en":  "Whole",
        "es":  "Entero",
        "class":  "5",
        "notes":  "0 5411 = Сломанный"
    },
    {
        "code":  "5412",
        "meaning":  "Включённый",
        "az":  "Qoşulu",
        "tr":  "Açık",
        "en":  "Turned on",
        "es":  "Encendido",
        "class":  "5",
        "notes":  "Работающий (0 5412 = Выключенный)"
    },
    {
        "code":  "55",
        "meaning":  "Хороший",
        "az":  "Yaxşı",
        "tr":  "İyi",
        "en":  "Good",
        "es":  "Bueno",
        "class":  "5",
        "notes":  "Ядро оценки и качества (0 55 = Плохой)"
    },
    {
        "code":  "550",
        "meaning":  "Главный",
        "az":  "Əsas",
        "tr":  "Ana",
        "en":  "Main",
        "es":  "Principal",
        "class":  "5",
        "notes":  "Основной (0 550 = Второстепенный)"
    },
    {
        "code":  "5500",
        "meaning":  "Нейтральный",
        "az":  "Neytral",
        "tr":  "Tarafsız",
        "en":  "Neutral",
        "es":  "Neutral",
        "class":  "5",
        "notes":  "Нулевая оценка"
    },
    {
        "code":  "551",
        "meaning":  "Приемлемый",
        "az":  "Məqbul",
        "tr":  "Kabul edilebilir",
        "en":  "Acceptable",
        "es":  "Aceptable",
        "class":  "5",
        "notes":  "Сносный"
    },
    {
        "code":  "552",
        "meaning":  "Нормальный",
        "az":  "Normal",
        "tr":  "Normal",
        "en":  "Normal",
        "es":  "Normal",
        "class":  "5",
        "notes":  "Обычный по качеству"
    },
    {
        "code":  "553",
        "meaning":  "Неплохой",
        "az":  "Pis deyil",
        "tr":  "Fena değil",
        "en":  "Decent",
        "es":  "Decente",
        "class":  "5",
        "notes":  "Достойный"
    },
    {
        "code":  "554",
        "meaning":  "Качественный",
        "az":  "Keyfiyyətli",
        "tr":  "Kaliteli",
        "en":  "Quality",
        "es":  "De calidad",
        "class":  "5",
        "notes":  "Добротный"
    },
    {
        "code":  "555",
        "meaning":  "Идеальный",
        "az":  "İdeal",
        "tr":  "Mükemmel",
        "en":  "Ideal",
        "es":  "Ideal",
        "class":  "5",
        "notes":  "Превосходный (тройная пятёрка — якорь оценки)"
    },
    {
        "code":  "556",
        "meaning":  "Ценный",
        "az":  "Dəyərli",
        "tr":  "Değerli",
        "en":  "Valuable",
        "es":  "Valioso",
        "class":  "5",
        "notes":  "Важный (0 556 = Неважный)"
    },
    {
        "code":  "557",
        "meaning":  "Замечательный",
        "az":  "Əla",
        "tr":  "Harika",
        "en":  "Wonderful",
        "es":  "Maravilloso",
        "class":  "5",
        "notes":  "Чудесный"
    },
    {
        "code":  "558",
        "meaning":  "Великолепный",
        "az":  "Möhtəşəm",
        "tr":  "Muhteşem",
        "en":  "Magnificent",
        "es":  "Magnífico",
        "class":  "5",
        "notes":  "Роскошный"
    },
    {
        "code":  "559",
        "meaning":  "Гениальный",
        "az":  "Dahi",
        "tr":  "Dahi",
        "en":  "Brilliant",
        "es":  "Genial",
        "class":  "5",
        "notes":  "Совершенный (пик оценки)"
    },
    {
        "code":  "5510",
        "meaning":  "Правильный",
        "az":  "Düzgün",
        "tr":  "Doğru",
        "en":  "Correct",
        "es":  "Correcto",
        "class":  "5",
        "notes":  "Верный (0 5510 = Неправильный)"
    },
    {
        "code":  "5511",
        "meaning":  "Нужный",
        "az":  "Lazımlı",
        "tr":  "Gerekli",
        "en":  "Necessary",
        "es":  "Necesario",
        "class":  "5",
        "notes":  "Полезный (0 5511 = Бесполезный)"
    },
    {
        "code":  "5512",
        "meaning":  "Красивый",
        "az":  "Gözəl",
        "tr":  "Güzel",
        "en":  "Beautiful",
        "es":  "Bonito",
        "class":  "5",
        "notes":  "0 5512 = Некрасивый"
    },
    {
        "code":  "5513",
        "meaning":  "Интересный",
        "az":  "Maraqlı",
        "tr":  "İlginç",
        "en":  "Interesting",
        "es":  "Interesante",
        "class":  "5",
        "notes":  "0 5513 = Скучный"
    },
    {
        "code":  "5514",
        "meaning":  "Настоящий",
        "az":  "Həqiqi",
        "tr":  "Gerçek",
        "en":  "Real",
        "es":  "Verdadero",
        "class":  "5",
        "notes":  "Реальный (0 5514 = Поддельный)"
    },
    {
        "code":  "5515",
        "meaning":  "Одинаковый",
        "az":  "Eyni",
        "tr":  "Aynı",
        "en":  "Same",
        "es":  "Igual",
        "class":  "5",
        "notes":  "0 5515 = Разный"
    },
    {
        "code":  "5516",
        "meaning":  "Точный",
        "az":  "Dəqiq",
        "tr":  "Kesin",
        "en":  "Exact",
        "es":  "Exacto",
        "class":  "5",
        "notes":  "Конкретный (0 5516 = Приблизительный)"
    },
    {
        "code":  "5517",
        "meaning":  "Первый",
        "az":  "Birinci",
        "tr":  "Birinci",
        "en":  "First",
        "es":  "Primero",
        "class":  "5",
        "notes":  "Начальный (0 5517 = Последний)"
    },
    {
        "code":  "56",
        "meaning":  "Чистый",
        "az":  "Təmiz",
        "tr":  "Temiz",
        "en":  "Clean",
        "es":  "Limpio",
        "class":  "5",
        "notes":  "Ядро чистоты и порядка (0 56 = Грязный)"
    },
    {
        "code":  "560",
        "meaning":  "Пустой",
        "az":  "Boş",
        "tr":  "Boş",
        "en":  "Empty",
        "es":  "Vacío",
        "class":  "5",
        "notes":  "Свободный от содержимого"
    },
    {
        "code":  "5600",
        "meaning":  "Стерильный",
        "az":  "Steril",
        "tr":  "Steril",
        "en":  "Sterile",
        "es":  "Estéril",
        "class":  "5",
        "notes":  "Вакуумный (абсолютная чистота)"
    },
    {
        "code":  "561",
        "meaning":  "Аккуратный",
        "az":  "Səliqəli",
        "tr":  "Düzenli",
        "en":  "Neat",
        "es":  "Ordenado",
        "class":  "5",
        "notes":  "Опрятный"
    },
    {
        "code":  "562",
        "meaning":  "Убранный",
        "az":  "Yığışdırılmış",
        "tr":  "Toplanmış",
        "en":  "Tidy",
        "es":  "Recogido",
        "class":  "5",
        "notes":  "Чистый порядок"
    },
    {
        "code":  "563",
        "meaning":  "Пыльный",
        "az":  "Tozlu",
        "tr":  "Tozlu",
        "en":  "Dusty",
        "es":  "Polvoriento",
        "class":  "5",
        "notes":  "Слегка загрязнённый"
    },
    {
        "code":  "564",
        "meaning":  "Мутный",
        "az":  "Bulanıq",
        "tr":  "Bulanık",
        "en":  "Turbid",
        "es":  "Turbio",
        "class":  "5",
        "notes":  "Непрозрачный от примесей"
    },
    {
        "code":  "565",
        "meaning":  "Грязный",
        "az":  "Çirkli",
        "tr":  "Kirli",
        "en":  "Dirty",
        "es":  "Sucio",
        "class":  "5",
        "notes":  "Испачканный"
    },
    {
        "code":  "566",
        "meaning":  "Захламлённый",
        "az":  "Tör-töküntülü",
        "tr":  "Dağınık",
        "en":  "Cluttered",
        "es":  "Desordenado",
        "class":  "5",
        "notes":  "Беспорядочный"
    },
    {
        "code":  "567",
        "meaning":  "Испорченный",
        "az":  "Xarab",
        "tr":  "Bozuk",
        "en":  "Spoiled",
        "es":  "Estropeado",
        "class":  "5",
        "notes":  "Тухлый"
    },
    {
        "code":  "568",
        "meaning":  "Опасный",
        "az":  "Təhlükəli",
        "tr":  "Tehlikeli",
        "en":  "Dangerous",
        "es":  "Peligroso",
        "class":  "5",
        "notes":  "0 568 = Безопасный"
    },
    {
        "code":  "569",
        "meaning":  "Токсичный",
        "az":  "Zəhərli",
        "tr":  "Zehirli",
        "en":  "Toxic",
        "es":  "Tóxico",
        "class":  "5",
        "notes":  "Заражённый и ядовитый (пик загрязнения)"
    },
    {
        "code":  "5610",
        "meaning":  "Сухой",
        "az":  "Quru",
        "tr":  "Kuru",
        "en":  "Dry",
        "es":  "Seco",
        "class":  "5",
        "notes":  "0 5610 = Мокрый"
    },
    {
        "code":  "57",
        "meaning":  "Тёплый",
        "az":  "İsti",
        "tr":  "Ilık",
        "en":  "Warm",
        "es":  "Tibio",
        "class":  "5",
        "notes":  "Ядро температуры и света и вкуса (0 57 = Прохладный)"
    },
    {
        "code":  "570",
        "meaning":  "Ледяной",
        "az":  "Buzlu",
        "tr":  "Buz gibi",
        "en":  "Icy",
        "es":  "Helado",
        "class":  "5",
        "notes":  "Морозный"
    },
    {
        "code":  "5700",
        "meaning":  "Замёрзший",
        "az":  "Donmuş",
        "tr":  "Donmuş",
        "en":  "Frozen",
        "es":  "Congelado",
        "class":  "5",
        "notes":  "Абсолютный холод (нулевая точка)"
    },
    {
        "code":  "571",
        "meaning":  "Холодный",
        "az":  "Soyuq",
        "tr":  "Soğuk",
        "en":  "Cold",
        "es":  "Frío",
        "class":  "5",
        "notes":  "Низкая температура"
    },
    {
        "code":  "572",
        "meaning":  "Прохладный",
        "az":  "Sərin",
        "tr":  "Serin",
        "en":  "Cool",
        "es":  "Fresco",
        "class":  "5",
        "notes":  "Свежий холод"
    },
    {
        "code":  "573",
        "meaning":  "Комнатный",
        "az":  "Otaq temperaturunda",
        "tr":  "Oda sıcaklığında",
        "en":  "Room temperature",
        "es":  "A temperatura ambiente",
        "class":  "5",
        "notes":  "Умеренная температура"
    },
    {
        "code":  "574",
        "meaning":  "Согревающий",
        "az":  "İsidici",
        "tr":  "Isıtıcı",
        "en":  "Warming",
        "es":  "Cálido",
        "class":  "5",
        "notes":  "Приятно тёплый"
    },
    {
        "code":  "575",
        "meaning":  "Горячий",
        "az":  "Qaynar",
        "tr":  "Sıcak",
        "en":  "Hot",
        "es":  "Caliente",
        "class":  "5",
        "notes":  "Высокая температура"
    },
    {
        "code":  "576",
        "meaning":  "Кипящий",
        "az":  "Qaynayan",
        "tr":  "Kaynar",
        "en":  "Boiling",
        "es":  "Hirviendo",
        "class":  "5",
        "notes":  "Обжигающий"
    },
    {
        "code":  "577",
        "meaning":  "Огненный",
        "az":  "Alovlu",
        "tr":  "Ateşli",
        "en":  "Fiery",
        "es":  "Ardiente",
        "class":  "5",
        "notes":  "Пылающий"
    },
    {
        "code":  "578",
        "meaning":  "Жаркий",
        "az":  "Qızmar",
        "tr":  "Kavurucu",
        "en":  "Torrid",
        "es":  "Caluroso",
        "class":  "5",
        "notes":  "Знойный"
    },
    {
        "code":  "579",
        "meaning":  "Раскалённый",
        "az":  "Qızmış",
        "tr":  "Kızgın",
        "en":  "Incandescent",
        "es":  "Candente",
        "class":  "5",
        "notes":  "Пик температуры"
    },
    {
        "code":  "5710",
        "meaning":  "Светлый",
        "az":  "İşıqlı",
        "tr":  "Aydınlık",
        "en":  "Bright",
        "es":  "Claro",
        "class":  "5",
        "notes":  "Яркий (0 5710 = Тёмный)"
    },
    {
        "code":  "5711",
        "meaning":  "Громкий",
        "az":  "Uca",
        "tr":  "Yüksek sesli",
        "en":  "Loud",
        "es":  "Ruidoso",
        "class":  "5",
        "notes":  "Шумный (0 5711 = Тихий)"
    },
    {
        "code":  "5712",
        "meaning":  "Вкусный",
        "az":  "Dadlı",
        "tr":  "Lezzetli",
        "en":  "Delicious",
        "es":  "Delicioso",
        "class":  "5",
        "notes":  "0 5712 = Невкусный"
    },
    {
        "code":  "5713",
        "meaning":  "Сладкий",
        "az":  "Şirin",
        "tr":  "Tatlı",
        "en":  "Sweet",
        "es":  "Dulce",
        "class":  "5",
        "notes":  "Вкус"
    },
    {
        "code":  "5714",
        "meaning":  "Солёный",
        "az":  "Duzlu",
        "tr":  "Tuzlu",
        "en":  "Salty",
        "es":  "Salado",
        "class":  "5",
        "notes":  "0 5714 = Пресный"
    },
    {
        "code":  "5715",
        "meaning":  "Кислый",
        "az":  "Turş",
        "tr":  "Ekşi",
        "en":  "Sour",
        "es":  "Ácido",
        "class":  "5",
        "notes":  "Вкус"
    },
    {
        "code":  "5716",
        "meaning":  "Горький",
        "az":  "Acı",
        "tr":  "Acı",
        "en":  "Bitter",
        "es":  "Amargo",
        "class":  "5",
        "notes":  "Вкус"
    },
    {
        "code":  "5717",
        "meaning":  "Острый на вкус",
        "az":  "Acılı",
        "tr":  "Acı baharatlı",
        "en":  "Spicy",
        "es":  "Picante",
        "class":  "5",
        "notes":  "Пряный"
    },
    {
        "code":  "5718",
        "meaning":  "Сытый",
        "az":  "Tox",
        "tr":  "Tok",
        "en":  "Full",
        "es":  "Satisfecho",
        "class":  "5",
        "notes":  "0 5718 = Голодный"
    },
    {
        "code":  "58",
        "meaning":  "Цветной",
        "az":  "Rəngli",
        "tr":  "Renkli",
        "en":  "Colorful",
        "es":  "Colorido",
        "class":  "5",
        "notes":  "Ядро цветов и узоров (0 58 = Бесцветный)"
    },
    {
        "code":  "580",
        "meaning":  "Прозрачный",
        "az":  "Şəffaf",
        "tr":  "Şeffaf",
        "en":  "Transparent",
        "es":  "Transparente",
        "class":  "5",
        "notes":  "0 580 = Непрозрачный"
    },
    {
        "code":  "5800",
        "meaning":  "Невидимый",
        "az":  "Görünməz",
        "tr":  "Görünmez",
        "en":  "Invisible",
        "es":  "Invisible",
        "class":  "5",
        "notes":  "Кристально прозрачный"
    },
    {
        "code":  "581",
        "meaning":  "Белый",
        "az":  "Ağ",
        "tr":  "Beyaz",
        "en":  "White",
        "es":  "Blanco",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "582",
        "meaning":  "Красный",
        "az":  "Qırmızı",
        "tr":  "Kırmızı",
        "en":  "Red",
        "es":  "Rojo",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "583",
        "meaning":  "Оранжевый",
        "az":  "Narıncı",
        "tr":  "Turuncu",
        "en":  "Orange",
        "es":  "Naranja",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "584",
        "meaning":  "Жёлтый",
        "az":  "Sarı",
        "tr":  "Sarı",
        "en":  "Yellow",
        "es":  "Amarillo",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "585",
        "meaning":  "Зелёный",
        "az":  "Yaşıl",
        "tr":  "Yeşil",
        "en":  "Green",
        "es":  "Verde",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "586",
        "meaning":  "Голубой",
        "az":  "Mavi",
        "tr":  "Açık mavi",
        "en":  "Light blue",
        "es":  "Celeste",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "587",
        "meaning":  "Синий",
        "az":  "Göy",
        "tr":  "Mavi",
        "en":  "Blue",
        "es":  "Azul",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "588",
        "meaning":  "Фиолетовый",
        "az":  "Bənövşəyi",
        "tr":  "Mor",
        "en":  "Purple",
        "es":  "Morado",
        "class":  "5",
        "notes":  "Спектр цветов"
    },
    {
        "code":  "589",
        "meaning":  "Тёмный",
        "az":  "Tünd",
        "tr":  "Karanlık",
        "en":  "Dark",
        "es":  "Oscuro",
        "class":  "5",
        "notes":  "Сумрачный"
    },
    {
        "code":  "5810",
        "meaning":  "Чёрный",
        "az":  "Qara",
        "tr":  "Siyah",
        "en":  "Black",
        "es":  "Negro",
        "class":  "5",
        "notes":  "Утверждённый якорь чёрного цвета"
    },
    {
        "code":  "5811",
        "meaning":  "Серый",
        "az":  "Boz",
        "tr":  "Gri",
        "en":  "Gray",
        "es":  "Gris",
        "class":  "5",
        "notes":  "Цвет"
    },
    {
        "code":  "5812",
        "meaning":  "Коричневый",
        "az":  "Qəhvəyi",
        "tr":  "Kahverengi",
        "en":  "Brown",
        "es":  "Marrón",
        "class":  "5",
        "notes":  "Цвет"
    },
    {
        "code":  "5813",
        "meaning":  "Розовый",
        "az":  "Çəhrayı",
        "tr":  "Pembe",
        "en":  "Pink",
        "es":  "Rosa",
        "class":  "5",
        "notes":  "Цвет"
    },
    {
        "code":  "5814",
        "meaning":  "Бежевый",
        "az":  "Bej",
        "tr":  "Bej",
        "en":  "Beige",
        "es":  "Beige",
        "class":  "5",
        "notes":  "Кремовый цвет"
    },
    {
        "code":  "5815",
        "meaning":  "Золотой",
        "az":  "Qızılı",
        "tr":  "Altın rengi",
        "en":  "Golden",
        "es":  "Dorado",
        "class":  "5",
        "notes":  "Цвет металла"
    },
    {
        "code":  "5816",
        "meaning":  "Серебряный",
        "az":  "Gümüşü",
        "tr":  "Gümüş rengi",
        "en":  "Silver",
        "es":  "Plateado",
        "class":  "5",
        "notes":  "Цвет металла"
    },
    {
        "code":  "5817",
        "meaning":  "Однотонный",
        "az":  "Birrəngli",
        "tr":  "Düz renk",
        "en":  "Solid",
        "es":  "Liso",
        "class":  "5",
        "notes":  "Узор"
    },
    {
        "code":  "5818",
        "meaning":  "Полосатый",
        "az":  "Zolaqlı",
        "tr":  "Çizgili",
        "en":  "Striped",
        "es":  "Rayado",
        "class":  "5",
        "notes":  "Узор"
    },
    {
        "code":  "5819",
        "meaning":  "Клетчатый",
        "az":  "Damalı",
        "tr":  "Kareli",
        "en":  "Checkered",
        "es":  "A cuadros",
        "class":  "5",
        "notes":  "Узор"
    },
    {
        "code":  "59",
        "meaning":  "Здоровый",
        "az":  "Sağlam",
        "tr":  "Sağlıklı",
        "en":  "Healthy",
        "es":  "Sano",
        "class":  "5",
        "notes":  "Ядро состояний и характера (0 59 = Больной)"
    },
    {
        "code":  "590",
        "meaning":  "Больной",
        "az":  "Xəstə",
        "tr":  "Hasta",
        "en":  "Sick",
        "es":  "Enfermo",
        "class":  "5",
        "notes":  "Нездоровый"
    },
    {
        "code":  "5900",
        "meaning":  "Истощённый",
        "az":  "Əldən düşmüş",
        "tr":  "Bitkin",
        "en":  "Exhausted",
        "es":  "Agotado",
        "class":  "5",
        "notes":  "Без сил (батарейка на 00)"
    },
    {
        "code":  "591",
        "meaning":  "Уставший",
        "az":  "Yorğun",
        "tr":  "Yorgun",
        "en":  "Tired",
        "es":  "Cansado",
        "class":  "5",
        "notes":  "Сонный"
    },
    {
        "code":  "592",
        "meaning":  "Грустный",
        "az":  "Kədərli",
        "tr":  "Üzgün",
        "en":  "Sad",
        "es":  "Triste",
        "class":  "5",
        "notes":  "Печальный"
    },
    {
        "code":  "593",
        "meaning":  "Уравновешенный",
        "az":  "Təmkinli",
        "tr":  "Dengeli",
        "en":  "Balanced",
        "es":  "Equilibrado",
        "class":  "5",
        "notes":  "Спокойный по характеру"
    },
    {
        "code":  "594",
        "meaning":  "Энергичный",
        "az":  "Enerjili",
        "tr":  "Enerjik",
        "en":  "Energetic",
        "es":  "Enérgico",
        "class":  "5",
        "notes":  "Бодрый"
    },
    {
        "code":  "595",
        "meaning":  "Весёлый",
        "az":  "Şən",
        "tr":  "Neşeli",
        "en":  "Cheerful",
        "es":  "Alegre",
        "class":  "5",
        "notes":  "Радостный"
    },
    {
        "code":  "596",
        "meaning":  "Счастливый",
        "az":  "Xoşbəxt",
        "tr":  "Mutlu",
        "en":  "Happy",
        "es":  "Feliz",
        "class":  "5",
        "notes":  "Состояние счастья"
    },
    {
        "code":  "597",
        "meaning":  "Воодушевлённый",
        "az":  "Ruhlanmış",
        "tr":  "Hevesli",
        "en":  "Inspired",
        "es":  "Entusiasmado",
        "class":  "5",
        "notes":  "Подъём духа"
    },
    {
        "code":  "598",
        "meaning":  "Восторженный",
        "az":  "Heyran",
        "tr":  "Coşkulu",
        "en":  "Enthusiastic",
        "es":  "Extasiado",
        "class":  "5",
        "notes":  "Сильная радость"
    },
    {
        "code":  "599",
        "meaning":  "Блаженный",
        "az":  "Bəxtiyar",
        "tr":  "Mesut",
        "en":  "Blissful",
        "es":  "Dichoso",
        "class":  "5",
        "notes":  "В полном восторге (пик состояния)"
    },
    {
        "code":  "5910",
        "meaning":  "Умный",
        "az":  "Ağıllı",
        "tr":  "Akıllı",
        "en":  "Smart",
        "es":  "Inteligente",
        "class":  "5",
        "notes":  "Мудрый (0 5910 = Глупый)"
    },
    {
        "code":  "5911",
        "meaning":  "Добрый",
        "az":  "Mehriban",
        "tr":  "İyi kalpli",
        "en":  "Kind",
        "es":  "Amable",
        "class":  "5",
        "notes":  "0 5911 = Злой"
    },
    {
        "code":  "5912",
        "meaning":  "Вежливый",
        "az":  "Nəzakətli",
        "tr":  "Nazik",
        "en":  "Polite",
        "es":  "Educado",
        "class":  "5",
        "notes":  "0 5912 = Грубый"
    },
    {
        "code":  "5914",
        "meaning":  "Смелый",
        "az":  "Cəsur",
        "tr":  "Cesur",
        "en":  "Brave",
        "es":  "Valiente",
        "class":  "5",
        "notes":  "Храбрый (0 5914 = Трусливый)"
    },
    {
        "code":  "5915",
        "meaning":  "Трудолюбивый",
        "az":  "Çalışqan",
        "tr":  "Çalışkan",
        "en":  "Hardworking",
        "es":  "Trabajador",
        "class":  "5",
        "notes":  "0 5915 = Ленивый"
    },
    {
        "code":  "5916",
        "meaning":  "Внимательный",
        "az":  "Diqqətli",
        "tr":  "Dikkatli",
        "en":  "Attentive",
        "es":  "Atento",
        "class":  "5",
        "notes":  "Аккуратный (0 5916 = Невнимательный)"
    },
    {
        "code":  "5917",
        "meaning":  "Известный",
        "az":  "Məşhur",
        "tr":  "Ünlü",
        "en":  "Famous",
        "es":  "Famoso",
        "class":  "5",
        "notes":  "Знаменитый (0 5917 = Неизвестный)"
    },
    {
        "code":  "5918",
        "meaning":  "Женатый",
        "az":  "Evli",
        "tr":  "Evli",
        "en":  "Married",
        "es":  "Casado",
        "class":  "5",
        "notes":  "Замужем (0 5918 = Холостой)"
    },
    {
        "code":  "5919",
        "meaning":  "Трезвый",
        "az":  "Ayıq",
        "tr":  "Ayık",
        "en":  "Sober",
        "es":  "Sobrio",
        "class":  "5",
        "notes":  "0 5919 = Пьяный"
    },
    {
        "code":  "5920",
        "meaning":  "Живой",
        "az":  "Diri",
        "tr":  "Canlı",
        "en":  "Alive",
        "es":  "Vivo",
        "class":  "5",
        "notes":  "0 5920 = Мёртвый"
    },
    {
        "code":  "5921",
        "meaning":  "Богатый",
        "az":  "Varlı",
        "tr":  "Zengin",
        "en":  "Rich",
        "es":  "Rico",
        "class":  "5",
        "notes":  "0 5921 = Бедный"
    },
    {
        "code":  "5959",
        "meaning":  "Честный",
        "az":  "Dürüst",
        "tr":  "Dürüst",
        "en":  "Honest",
        "es":  "Honesto",
        "class":  "5",
        "notes":  "Зеркальный якорь искренности (0 5959 = Лживый)"
    },
    {
        "code":  "5999",
        "meaning":  "Дорогой",
        "az":  "Bahalı",
        "tr":  "Pahalı",
        "en":  "Expensive",
        "es":  "Caro",
        "class":  "5",
        "notes":  "Ценный (0 5999 = Дешёвый)"
    },
    {
        "code":  "60",
        "meaning":  "Время",
        "az":  "Vaxt",
        "tr":  "Zaman",
        "en":  "Time",
        "es":  "Tiempo",
        "class":  "6",
        "notes":  "Единый корень времени"
    },
    {
        "code":  "6000",
        "meaning":  "Вечность",
        "az":  "Əbədiyyət",
        "tr":  "Sonsuzluk",
        "en":  "Eternity",
        "es":  "Eternidad",
        "class":  "6",
        "notes":  "Вне времени (ноль времени)"
    },
    {
        "code":  "600",
        "meaning":  "Позавчера",
        "az":  "Srağagün",
        "tr":  "Evvelsi gün",
        "en":  "Day before yesterday",
        "es":  "Anteayer",
        "class":  "6",
        "notes":  "Хронологическая лента дней"
    },
    {
        "code":  "601",
        "meaning":  "Вчера",
        "az":  "Dünən",
        "tr":  "Dün",
        "en":  "Yesterday",
        "es":  "Ayer",
        "class":  "6",
        "notes":  "Хронологическая лента дней"
    },
    {
        "code":  "602",
        "meaning":  "Сегодня",
        "az":  "Bu gün",
        "tr":  "Bugün",
        "en":  "Today",
        "es":  "Hoy",
        "class":  "6",
        "notes":  "Центр 5-дневной ленты"
    },
    {
        "code":  "603",
        "meaning":  "Завтра",
        "az":  "Sabah",
        "tr":  "Yarın",
        "en":  "Tomorrow",
        "es":  "Mañana",
        "class":  "6",
        "notes":  "Хронологическая лента дней"
    },
    {
        "code":  "604",
        "meaning":  "Послезавтра",
        "az":  "Birigün",
        "tr":  "Öbür gün",
        "en":  "Day after tomorrow",
        "es":  "Pasado mañana",
        "class":  "6",
        "notes":  "Хронологическая лента дней"
    },
    {
        "code":  "605",
        "meaning":  "Недавно",
        "az":  "Bu yaxınlarda",
        "tr":  "Geçenlerde",
        "en":  "Recently",
        "es":  "Recientemente",
        "class":  "6",
        "notes":  "На днях"
    },
    {
        "code":  "606",
        "meaning":  "Сейчас",
        "az":  "İndi",
        "tr":  "Şimdi",
        "en":  "Now",
        "es":  "Ahora",
        "class":  "6",
        "notes":  "Текущий момент"
    },
    {
        "code":  "607",
        "meaning":  "Скоро",
        "az":  "Tezliklə",
        "tr":  "Yakında",
        "en":  "Soon",
        "es":  "Pronto",
        "class":  "6",
        "notes":  "В ближайшее время"
    },
    {
        "code":  "608",
        "meaning":  "Вовремя",
        "az":  "Vaxtında",
        "tr":  "Zamanında",
        "en":  "On time",
        "es":  "A tiempo",
        "class":  "6",
        "notes":  "Заранее (0 608 = С опозданием)"
    },
    {
        "code":  "609",
        "meaning":  "Иногда",
        "az":  "Bəzən",
        "tr":  "Bazen",
        "en":  "Sometimes",
        "es":  "A veces",
        "class":  "6",
        "notes":  "Временами и периодически"
    },
    {
        "code":  "699",
        "meaning":  "Постоянно",
        "az":  "Daim",
        "tr":  "Sürekli",
        "en":  "Constantly",
        "es":  "Constantemente",
        "class":  "6",
        "notes":  "Непрерывно (пик длительности)"
    },
    {
        "code":  "6001",
        "meaning":  "Секунда",
        "az":  "Saniyə",
        "tr":  "Saniye",
        "en":  "Second",
        "es":  "Segundo",
        "class":  "6",
        "notes":  "Миг (1)"
    },
    {
        "code":  "6004",
        "meaning":  "Сезон",
        "az":  "Fəsil",
        "tr":  "Mevsim",
        "en":  "Season",
        "es":  "Estación",
        "class":  "6",
        "notes":  "Время года и квартал (4)"
    },
    {
        "code":  "6006",
        "meaning":  "Полугодие",
        "az":  "Yarımil",
        "tr":  "Yarıyıl",
        "en":  "Half-year",
        "es":  "Semestre",
        "class":  "6",
        "notes":  "Будни и рабочий день (6)"
    },
    {
        "code":  "6007",
        "meaning":  "Неделя",
        "az":  "Həftə",
        "tr":  "Hafta",
        "en":  "Week",
        "es":  "Semana",
        "class":  "6",
        "notes":  "Выходные (7)"
    },
    {
        "code":  "6011",
        "meaning":  "Одновременно",
        "az":  "Eyni vaxtda",
        "tr":  "Aynı anda",
        "en":  "Simultaneously",
        "es":  "Simultáneamente",
        "class":  "6",
        "notes":  "Параллельно и единовременно (11)"
    },
    {
        "code":  "6012",
        "meaning":  "Год",
        "az":  "İl",
        "tr":  "Yıl",
        "en":  "Year",
        "es":  "Año",
        "class":  "6",
        "notes":  "12 месяцев"
    },
    {
        "code":  "6023",
        "meaning":  "Ежедневно",
        "az":  "Hər gün",
        "tr":  "Her gün",
        "en":  "Daily",
        "es":  "Diariamente",
        "class":  "6",
        "notes":  "Каждый день (накануне 6024)"
    },
    {
        "code":  "6024",
        "meaning":  "Сутки",
        "az":  "Sutka",
        "tr":  "Gün",
        "en":  "Day",
        "es":  "Día",
        "class":  "6",
        "notes":  "Полный день (24 часа)"
    },
    {
        "code":  "6029",
        "meaning":  "Ежемесячно",
        "az":  "Hər ay",
        "tr":  "Her ay",
        "en":  "Monthly",
        "es":  "Mensualmente",
        "class":  "6",
        "notes":  "Каждый месяц (накануне 6030)"
    },
    {
        "code":  "6030",
        "meaning":  "Месяц",
        "az":  "Ay",
        "tr":  "Ay",
        "en":  "Month",
        "es":  "Mes",
        "class":  "6",
        "notes":  "30 дней"
    },
    {
        "code":  "6060",
        "meaning":  "Час",
        "az":  "Saat",
        "tr":  "Saat",
        "en":  "Hour",
        "es":  "Hora",
        "class":  "6",
        "notes":  "60 минут"
    },
    {
        "code":  "6061",
        "meaning":  "Минута",
        "az":  "Dəqiqə",
        "tr":  "Dakika",
        "en":  "Minute",
        "es":  "Minuto",
        "class":  "6",
        "notes":  "60 секунд (уточнение к 6060)"
    },
    {
        "code":  "6070",
        "meaning":  "Ежегодно",
        "az":  "Hər il",
        "tr":  "Her yıl",
        "en":  "Annually",
        "es":  "Anualmente",
        "class":  "6",
        "notes":  "Каждый год"
    },
    {
        "code":  "6077",
        "meaning":  "Еженедельно",
        "az":  "Hər həftə",
        "tr":  "Haftalık",
        "en":  "Weekly",
        "es":  "Semanalmente",
        "class":  "6",
        "notes":  "Каждую неделю (две семёрки)"
    },
    {
        "code":  "6099",
        "meaning":  "Век",
        "az":  "Əsr",
        "tr":  "Yüzyıl",
        "en":  "Century",
        "es":  "Siglo",
        "class":  "6",
        "notes":  "Столетие и эпоха"
    },
    {
        "code":  "6100",
        "meaning":  "Столетие",
        "az":  "Yüzillik",
        "tr":  "Asır",
        "en":  "Centennial",
        "es":  "Centenario",
        "class":  "6",
        "notes":  "Альтернативный якорь века"
    },
    {
        "code":  "6031",
        "meaning":  "Понедельник",
        "az":  "Bazar ertəsi",
        "tr":  "Pazartesi",
        "en":  "Monday",
        "es":  "Lunes",
        "class":  "6",
        "notes":  "День недели (1)"
    },
    {
        "code":  "6032",
        "meaning":  "Вторник",
        "az":  "Çərşənbə axşamı",
        "tr":  "Salı",
        "en":  "Tuesday",
        "es":  "Martes",
        "class":  "6",
        "notes":  "День недели (2)"
    },
    {
        "code":  "6033",
        "meaning":  "Среда",
        "az":  "Çərşənbə",
        "tr":  "Çarşamba",
        "en":  "Wednesday",
        "es":  "Miércoles",
        "class":  "6",
        "notes":  "День недели (3)"
    },
    {
        "code":  "6034",
        "meaning":  "Четверг",
        "az":  "Cümə axşamı",
        "tr":  "Perşembe",
        "en":  "Thursday",
        "es":  "Jueves",
        "class":  "6",
        "notes":  "День недели (4)"
    },
    {
        "code":  "6035",
        "meaning":  "Пятница",
        "az":  "Cümə",
        "tr":  "Cuma",
        "en":  "Friday",
        "es":  "Viernes",
        "class":  "6",
        "notes":  "День недели (5)"
    },
    {
        "code":  "6036",
        "meaning":  "Суббота",
        "az":  "Şənbə",
        "tr":  "Cumartesi",
        "en":  "Saturday",
        "es":  "Sábado",
        "class":  "6",
        "notes":  "День недели (6)"
    },
    {
        "code":  "6037",
        "meaning":  "Воскресенье",
        "az":  "Bazar",
        "tr":  "Pazar",
        "en":  "Sunday",
        "es":  "Domingo",
        "class":  "6",
        "notes":  "День недели (7)"
    },
    {
        "code":  "6041",
        "meaning":  "Январь",
        "az":  "Yanvar",
        "tr":  "Ocak",
        "en":  "January",
        "es":  "Enero",
        "class":  "6",
        "notes":  "Месяц (1)"
    },
    {
        "code":  "6042",
        "meaning":  "Февраль",
        "az":  "Fevral",
        "tr":  "Şubat",
        "en":  "February",
        "es":  "Febrero",
        "class":  "6",
        "notes":  "Месяц (2)"
    },
    {
        "code":  "6043",
        "meaning":  "Март",
        "az":  "Mart",
        "tr":  "Mart",
        "en":  "March",
        "es":  "Marzo",
        "class":  "6",
        "notes":  "Месяц (3)"
    },
    {
        "code":  "6044",
        "meaning":  "Апрель",
        "az":  "Aprel",
        "tr":  "Nisan",
        "en":  "April",
        "es":  "Abril",
        "class":  "6",
        "notes":  "Месяц (4)"
    },
    {
        "code":  "6045",
        "meaning":  "Май",
        "az":  "May",
        "tr":  "Mayıs",
        "en":  "May",
        "es":  "Mayo",
        "class":  "6",
        "notes":  "Месяц (5)"
    },
    {
        "code":  "6046",
        "meaning":  "Июнь",
        "az":  "İyun",
        "tr":  "Haziran",
        "en":  "June",
        "es":  "Junio",
        "class":  "6",
        "notes":  "Месяц (6)"
    },
    {
        "code":  "6047",
        "meaning":  "Июль",
        "az":  "İyul",
        "tr":  "Temmuz",
        "en":  "July",
        "es":  "Julio",
        "class":  "6",
        "notes":  "Месяц (7)"
    },
    {
        "code":  "6048",
        "meaning":  "Август",
        "az":  "Avqust",
        "tr":  "Ağustos",
        "en":  "August",
        "es":  "Agosto",
        "class":  "6",
        "notes":  "Месяц (8)"
    },
    {
        "code":  "6049",
        "meaning":  "Сентябрь",
        "az":  "Sentyabr",
        "tr":  "Eylül",
        "en":  "September",
        "es":  "Septiembre",
        "class":  "6",
        "notes":  "Месяц (9)"
    },
    {
        "code":  "6050",
        "meaning":  "Октябрь",
        "az":  "Oktyabr",
        "tr":  "Ekim",
        "en":  "October",
        "es":  "Octubre",
        "class":  "6",
        "notes":  "Месяц (10)"
    },
    {
        "code":  "6051",
        "meaning":  "Ноябрь",
        "az":  "Noyabr",
        "tr":  "Kasım",
        "en":  "November",
        "es":  "Noviembre",
        "class":  "6",
        "notes":  "Месяц (11)"
    },
    {
        "code":  "6052",
        "meaning":  "Декабрь",
        "az":  "Dekabr",
        "tr":  "Aralık",
        "en":  "December",
        "es":  "Diciembre",
        "class":  "6",
        "notes":  "Месяц (12)"
    },
    {
        "code":  "630",
        "meaning":  "Местоположение",
        "az":  "Yerləşmə",
        "tr":  "Konum",
        "en":  "Location",
        "es":  "Ubicación",
        "class":  "6",
        "notes":  "Круглый якорь пространства"
    },
    {
        "code":  "631",
        "meaning":  "Здесь",
        "az":  "Burada",
        "tr":  "Burada",
        "en":  "Here",
        "es":  "Aquí",
        "class":  "6",
        "notes":  "Тут"
    },
    {
        "code":  "632",
        "meaning":  "Там",
        "az":  "Orada",
        "tr":  "Orada",
        "en":  "There",
        "es":  "Allí",
        "class":  "6",
        "notes":  "В том месте"
    },
    {
        "code":  "633",
        "meaning":  "Везде",
        "az":  "Hər yerdə",
        "tr":  "Her yerde",
        "en":  "Everywhere",
        "es":  "En todas partes",
        "class":  "6",
        "notes":  "Повсюду (0 633 = Нигде)"
    },
    {
        "code":  "640",
        "meaning":  "Направление",
        "az":  "İstiqamət",
        "tr":  "Yön",
        "en":  "Direction",
        "es":  "Dirección",
        "class":  "6",
        "notes":  "Круглый якорь движения"
    },
    {
        "code":  "641",
        "meaning":  "Вперёд",
        "az":  "İrəli",
        "tr":  "İleri",
        "en":  "Forward",
        "es":  "Adelante",
        "class":  "6",
        "notes":  "0 641 = Назад"
    },
    {
        "code":  "642",
        "meaning":  "Вверх",
        "az":  "Yuxarı",
        "tr":  "Yukarı",
        "en":  "Up",
        "es":  "Arriba",
        "class":  "6",
        "notes":  "0 642 = Вниз"
    },
    {
        "code":  "643",
        "meaning":  "Направо",
        "az":  "Sağa",
        "tr":  "Sağa",
        "en":  "Right",
        "es":  "A la derecha",
        "class":  "6",
        "notes":  "0 643 = Налево"
    },
    {
        "code":  "650",
        "meaning":  "Граница",
        "az":  "Sərhəd",
        "tr":  "Sınır",
        "en":  "Boundary",
        "es":  "Límite",
        "class":  "6",
        "notes":  "[Предел и край] Круглый якорь предела"
    },
    {
        "code":  "660",
        "meaning":  "Расстояние",
        "az":  "Məsafə",
        "tr":  "Mesafe",
        "en":  "Distance",
        "es":  "Distancia",
        "class":  "6",
        "notes":  "Круглый якорь дистанции"
    },
    {
        "code":  "670",
        "meaning":  "Способ",
        "az":  "Üsul",
        "tr":  "Yöntem",
        "en":  "Way",
        "es":  "Modo",
        "class":  "6",
        "notes":  "Круглый якорь образа действия"
    },
    {
        "code":  "680",
        "meaning":  "Степень",
        "az":  "Dərəcə",
        "tr":  "Derece",
        "en":  "Degree",
        "es":  "Grado",
        "class":  "6",
        "notes":  "Круглый якорь меры"
    },
    {
        "code":  "681",
        "meaning":  "Очень",
        "az":  "Çox",
        "tr":  "Çok",
        "en":  "Very",
        "es":  "Muy",
        "class":  "6",
        "notes":  "Сильно (усилитель)"
    },
    {
        "code":  "682",
        "meaning":  "Немного",
        "az":  "Bir az",
        "tr":  "Biraz",
        "en":  "A little",
        "es":  "Un poco",
        "class":  "6",
        "notes":  "Чуть-чуть"
    },
    {
        "code":  "683",
        "meaning":  "Слишком",
        "az":  "Həddindən artıq",
        "tr":  "Fazla",
        "en":  "Too",
        "es":  "Demasiado",
        "class":  "6",
        "notes":  "Чрезмерно"
    },
    {
        "code":  "684",
        "meaning":  "Почти",
        "az":  "Demək olar ki",
        "tr":  "Neredeyse",
        "en":  "Almost",
        "es":  "Casi",
        "class":  "6",
        "notes":  "Чуть не"
    },
    {
        "code":  "69",
        "meaning":  "Причина",
        "az":  "Səbəb",
        "tr":  "Sebep",
        "en":  "Reason",
        "es":  "Causa",
        "class":  "6",
        "notes":  "Корень логических связок"
    },
    {
        "code":  "690",
        "meaning":  "Цель",
        "az":  "Məqsəd",
        "tr":  "Amaç",
        "en":  "Goal",
        "es":  "Objetivo",
        "class":  "6",
        "notes":  "Круглый якорь назначения"
    },
    {
        "code":  "70",
        "meaning":  "В",
        "az":  "İçində",
        "tr":  "İçinde",
        "en":  "In",
        "es":  "En",
        "class":  "7",
        "notes":  "Где? (местонахождение: в доме или на столе)"
    },
    {
        "code":  "71",
        "meaning":  "К",
        "az":  "Tərəf",
        "tr":  "Doğru",
        "en":  "To",
        "es":  "Hacia",
        "class":  "7",
        "notes":  "Куда? (направление движения: в магазин или к другу)"
    },
    {
        "code":  "72",
        "meaning":  "Из",
        "az":  "İçindən",
        "tr":  "İçinden",
        "en":  "From",
        "es":  "De",
        "class":  "7",
        "notes":  "Откуда? (исходная точка: из дома или от врача)"
    },
    {
        "code":  "73",
        "meaning":  "С",
        "az":  "İlə",
        "tr":  "İle",
        "en":  "With",
        "es":  "Con",
        "class":  "7",
        "notes":  "Вместе с (0 73 = Без)"
    },
    {
        "code":  "74",
        "meaning":  "Для",
        "az":  "Üçün",
        "tr":  "İçin",
        "en":  "For",
        "es":  "Para",
        "class":  "7",
        "notes":  "Ради (цель и назначение)"
    },
    {
        "code":  "75",
        "meaning":  "О",
        "az":  "Haqqında",
        "tr":  "Hakkında",
        "en":  "About",
        "es":  "Sobre",
        "class":  "7",
        "notes":  "Про (тема и содержание)"
    },
    {
        "code":  "76",
        "meaning":  "У",
        "az":  "Yanında",
        "tr":  "Yanında",
        "en":  "Near",
        "es":  "Junto a",
        "class":  "7",
        "notes":  "Около и рядом"
    },
    {
        "code":  "77",
        "meaning":  "И",
        "az":  "Və",
        "tr":  "Ve",
        "en":  "And",
        "es":  "Y",
        "class":  "7",
        "notes":  "Главный соединительный союз"
    },
    {
        "code":  "78",
        "meaning":  "Через",
        "az":  "Vasitəsilə",
        "tr":  "Üzerinden",
        "en":  "Through",
        "es":  "A través de",
        "class":  "7",
        "notes":  "Сквозь (маршрут и интервал)"
    },
    {
        "code":  "79",
        "meaning":  "Как",
        "az":  "Kimi",
        "tr":  "Gibi",
        "en":  "As",
        "es":  "Como",
        "class":  "7",
        "notes":  "По и согласно и в качестве"
    },
    {
        "code":  "700",
        "meaning":  "Если",
        "az":  "Əgər",
        "tr":  "Eğer",
        "en":  "If",
        "es":  "Si",
        "class":  "7",
        "notes":  "Круглый якорь условного союза"
    },
    {
        "code":  "701",
        "meaning":  "Но",
        "az":  "Amma",
        "tr":  "Ama",
        "en":  "But",
        "es":  "Pero",
        "class":  "7",
        "notes":  "Однако (противопоставление)"
    },
    {
        "code":  "702",
        "meaning":  "Ни",
        "az":  "Nə",
        "tr":  "Ne",
        "en":  "Nor",
        "es":  "Ni",
        "class":  "7",
        "notes":  "Отрицательное соединение"
    },
    {
        "code":  "703",
        "meaning":  "Ещё",
        "az":  "Hələ",
        "tr":  "Daha",
        "en":  "Still",
        "es":  "Todavía",
        "class":  "7",
        "notes":  "Также (добавление)"
    },
    {
        "code":  "704",
        "meaning":  "Тоже",
        "az":  "Həmçinin",
        "tr":  "De",
        "en":  "Also",
        "es":  "También",
        "class":  "7",
        "notes":  "Аналогия"
    },
    {
        "code":  "705",
        "meaning":  "Что",
        "az":  "Ki",
        "tr":  "Ki",
        "en":  "That",
        "es":  "Que",
        "class":  "7",
        "notes":  "Изъяснительный союз (знаю что...)"
    },
    {
        "code":  "706",
        "meaning":  "Чем",
        "az":  "Nəinki",
        "tr":  "Göre",
        "en":  "Than",
        "es":  "Que",
        "class":  "7",
        "notes":  "Сравнительный союз (лучше чем...)"
    },
    {
        "code":  "708",
        "meaning":  "Или",
        "az":  "Və ya",
        "tr":  "Veya",
        "en":  "Or",
        "es":  "O",
        "class":  "7",
        "notes":  "Союз выбора"
    },
    {
        "code":  "710",
        "meaning":  "Над",
        "az":  "Üstündə",
        "tr":  "Üstünde",
        "en":  "Above",
        "es":  "Encima de",
        "class":  "7",
        "notes":  "Сверху (0 710 = Под и снизу)"
    },
    {
        "code":  "711",
        "meaning":  "Перед",
        "az":  "Qabağında",
        "tr":  "Önünde",
        "en":  "In front of",
        "es":  "Delante de",
        "class":  "7",
        "notes":  "Впереди (0 711 = За и позади)"
    },
    {
        "code":  "712",
        "meaning":  "Внутри",
        "az":  "Daxilində",
        "tr":  "İçinde",
        "en":  "Inside",
        "es":  "Dentro de",
        "class":  "7",
        "notes":  "0 712 = Снаружи и вне"
    },
    {
        "code":  "714",
        "meaning":  "Среди",
        "az":  "Arasında",
        "tr":  "Arasında",
        "en":  "Among",
        "es":  "Entre",
        "class":  "7",
        "notes":  "В окружении"
    },
    {
        "code":  "715",
        "meaning":  "Напротив",
        "az":  "Qarşısında",
        "tr":  "Karşısında",
        "en":  "Opposite",
        "es":  "Enfrente de",
        "class":  "7",
        "notes":  "Против"
    },
    {
        "code":  "716",
        "meaning":  "Вокруг",
        "az":  "Ətrafında",
        "tr":  "Etrafında",
        "en":  "Around",
        "es":  "Alrededor de",
        "class":  "7",
        "notes":  "По кругу"
    },
    {
        "code":  "717",
        "meaning":  "Между",
        "az":  "Arasında",
        "tr":  "Arasında",
        "en":  "Between",
        "es":  "Entre",
        "class":  "7",
        "notes":  "Пространственный ориентир (мнемоника: две семёрки по краям)"
    },
    {
        "code":  "718",
        "meaning":  "Мимо",
        "az":  "Yanından",
        "tr":  "Yanından",
        "en":  "Past",
        "es":  "Por delante de",
        "class":  "7",
        "notes":  "Стороной"
    },
    {
        "code":  "719",
        "meaning":  "До",
        "az":  "Qədər",
        "tr":  "Kadar",
        "en":  "Until",
        "es":  "Hasta",
        "class":  "7",
        "notes":  "Предел в пространстве или времени"
    },
    {
        "code":  "720",
        "meaning":  "После",
        "az":  "Sonra",
        "tr":  "Sonra",
        "en":  "After",
        "es":  "Después de",
        "class":  "7",
        "notes":  "Временной ориентир (0 720 = Раньше)"
    },
    {
        "code":  "721",
        "meaning":  "Во время",
        "az":  "Zamanı",
        "tr":  "Sırasında",
        "en":  "During",
        "es":  "Durante",
        "class":  "7",
        "notes":  "При (одновременность)"
    },
    {
        "code":  "722",
        "meaning":  "Вместо",
        "az":  "Əvəzinə",
        "tr":  "Yerine",
        "en":  "Instead of",
        "es":  "En lugar de",
        "class":  "7",
        "notes":  "Замена"
    },
    {
        "code":  "723",
        "meaning":  "Кроме",
        "az":  "Başqa",
        "tr":  "Dışında",
        "en":  "Except",
        "es":  "Excepto",
        "class":  "7",
        "notes":  "Помимо (исключение)"
    },
    {
        "code":  "724",
        "meaning":  "Поэтому",
        "az":  "Buna görə",
        "tr":  "Bu yüzden",
        "en":  "Therefore",
        "es":  "Por eso",
        "class":  "7",
        "notes":  "Следствие"
    },
    {
        "code":  "725",
        "meaning":  "Потому что",
        "az":  "Çünki",
        "tr":  "Çünkü",
        "en":  "Because",
        "es":  "Porque",
        "class":  "7",
        "notes":  "Причина"
    },
    {
        "code":  "726",
        "meaning":  "Чтобы",
        "az":  "Üçün",
        "tr":  "İçin",
        "en":  "In order to",
        "es":  "Para que",
        "class":  "7",
        "notes":  "Цель действия"
    },
    {
        "code":  "728",
        "meaning":  "Хотя",
        "az":  "Baxmayaraq",
        "tr":  "Rağmen",
        "en":  "Although",
        "es":  "Aunque",
        "class":  "7",
        "notes":  "Уступка"
    },
    {
        "code":  "729",
        "meaning":  "Вдоль",
        "az":  "Boyunca",
        "tr":  "Boyunca",
        "en":  "Along",
        "es":  "A lo largo de",
        "class":  "7",
        "notes":  "По линии (перенесено с 717)"
    },
    {
        "code":  "80",
        "meaning":  "Количество",
        "az":  "Miqdar",
        "tr":  "Miktar",
        "en":  "Quantity",
        "es":  "Cantidad",
        "class":  "8",
        "notes":  "Ядро меры и числа"
    },
    {
        "code":  "81",
        "meaning":  "Деньги",
        "az":  "Pul",
        "tr":  "Para",
        "en":  "Money",
        "es":  "Dinero",
        "class":  "8",
        "notes":  "Ядро финансов"
    },
    {
        "code":  "82",
        "meaning":  "Торговля",
        "az":  "Ticarət",
        "tr":  "Ticaret",
        "en":  "Trade",
        "es":  "Comercio",
        "class":  "8",
        "notes":  "Ядро экономики"
    },
    {
        "code":  "83",
        "meaning":  "Карьера",
        "az":  "Karyera",
        "tr":  "Kariyer",
        "en":  "Career",
        "es":  "Carrera",
        "class":  "8",
        "notes":  "Ядро труда и организации"
    },
    {
        "code":  "84",
        "meaning":  "Искусство",
        "az":  "İncəsənət",
        "tr":  "Sanat",
        "en":  "Art",
        "es":  "Arte",
        "class":  "8",
        "notes":  "Ядро культуры"
    },
    {
        "code":  "85",
        "meaning":  "Спорт",
        "az":  "İdman",
        "tr":  "Spor",
        "en":  "Sport",
        "es":  "Deporte",
        "class":  "8",
        "notes":  "Ядро состязаний"
    },
    {
        "code":  "86",
        "meaning":  "Наука",
        "az":  "Elm",
        "tr":  "Bilim",
        "en":  "Science",
        "es":  "Ciencia",
        "class":  "8",
        "notes":  "Ядро знания и технологий"
    },
    {
        "code":  "87",
        "meaning":  "Закон",
        "az":  "Qanun",
        "tr":  "Kanun",
        "en":  "Law",
        "es":  "Ley",
        "class":  "8",
        "notes":  "Ядро права и государства"
    },
    {
        "code":  "88",
        "meaning":  "Религия",
        "az":  "Din",
        "tr":  "Din",
        "en":  "Religion",
        "es":  "Religión",
        "class":  "8",
        "notes":  "Ядро веры и философии"
    },
    {
        "code":  "89",
        "meaning":  "Вселенная",
        "az":  "Kainat",
        "tr":  "Evren",
        "en":  "Universe",
        "es":  "Universo",
        "class":  "8",
        "notes":  "Ядро мироздания и космоса"
    },
    {
        "code":  "800",
        "meaning":  "Величина",
        "az":  "Kəmiyyət",
        "tr":  "Büyüklük",
        "en":  "Magnitude",
        "es":  "Magnitud",
        "class":  "8",
        "notes":  "Круглый якорь мер и единиц"
    },
    {
        "code":  "8000",
        "meaning":  "Ноль",
        "az":  "Sıfır",
        "tr":  "Sıfır",
        "en":  "Zero",
        "es":  "Cero",
        "class":  "8",
        "notes":  "Отсутствие количества (нулевая точка)"
    },
    {
        "code":  "801",
        "meaning":  "Много",
        "az":  "Çox",
        "tr":  "Çok",
        "en":  "Many",
        "es":  "Mucho",
        "class":  "8",
        "notes":  "0 801 = Мало"
    },
    {
        "code":  "802",
        "meaning":  "Большинство",
        "az":  "Əksəriyyət",
        "tr":  "Çoğunluk",
        "en":  "Majority",
        "es":  "Mayoría",
        "class":  "8",
        "notes":  "0 802 = Меньшинство"
    },
    {
        "code":  "803",
        "meaning":  "Часть",
        "az":  "Hissə",
        "tr":  "Parça",
        "en":  "Part",
        "es":  "Parte",
        "class":  "8",
        "notes":  "Поднято по частотности"
    },
    {
        "code":  "804",
        "meaning":  "Половина",
        "az":  "Yarı",
        "tr":  "Yarım",
        "en":  "Half",
        "es":  "Mitad",
        "class":  "8",
        "notes":  "Дробь 1 и 2 (0.5)"
    },
    {
        "code":  "805",
        "meaning":  "Процент",
        "az":  "Faiz",
        "tr":  "Yüzde",
        "en":  "Percent",
        "es":  "Porcentaje",
        "class":  "8",
        "notes":  "Единица доли"
    },
    {
        "code":  "806",
        "meaning":  "Килограмм",
        "az":  "Kiloqram",
        "tr":  "Kilogram",
        "en":  "Kilogram",
        "es":  "Kilogramo",
        "class":  "8",
        "notes":  "Единица массы"
    },
    {
        "code":  "807",
        "meaning":  "Литр",
        "az":  "Litr",
        "tr":  "Litre",
        "en":  "Liter",
        "es":  "Litro",
        "class":  "8",
        "notes":  "Единица объёма"
    },
    {
        "code":  "808",
        "meaning":  "Метр",
        "az":  "Metr",
        "tr":  "Metre",
        "en":  "Meter",
        "es":  "Metro",
        "class":  "8",
        "notes":  "Единица длины"
    },
    {
        "code":  "809",
        "meaning":  "Штука",
        "az":  "Ədəd",
        "tr":  "Adet",
        "en":  "Piece",
        "es":  "Unidad",
        "class":  "8",
        "notes":  "Единица счёта"
    },
    {
        "code":  "8010",
        "meaning":  "Градус",
        "az":  "Dərəcə",
        "tr":  "Derece",
        "en":  "Degree",
        "es":  "Grado",
        "class":  "8",
        "notes":  "Температура или угол"
    },
    {
        "code":  "8011",
        "meaning":  "Грамм",
        "az":  "Qram",
        "tr":  "Gram",
        "en":  "Gram",
        "es":  "Gramo",
        "class":  "8",
        "notes":  "Малая единица массы"
    },
    {
        "code":  "8012",
        "meaning":  "Миллилитр",
        "az":  "Millilitr",
        "tr":  "Mililitre",
        "en":  "Milliliter",
        "es":  "Mililitro",
        "class":  "8",
        "notes":  "Малая единица объёма"
    },
    {
        "code":  "8013",
        "meaning":  "Километр",
        "az":  "Kilometr",
        "tr":  "Kilometre",
        "en":  "Kilometer",
        "es":  "Kilómetro",
        "class":  "8",
        "notes":  "Большая единица длины"
    },
    {
        "code":  "8014",
        "meaning":  "Сантиметр",
        "az":  "Santimetr",
        "tr":  "Santimetre",
        "en":  "Centimeter",
        "es":  "Centímetro",
        "class":  "8",
        "notes":  "Малая единица длины"
    },
    {
        "code":  "810",
        "meaning":  "Валюта",
        "az":  "Valyuta",
        "tr":  "Para birimi",
        "en":  "Currency",
        "es":  "Moneda",
        "class":  "8",
        "notes":  "Круглый якорь денежной системы"
    },
    {
        "code":  "8100",
        "meaning":  "Банкротство",
        "az":  "Müflislik",
        "tr":  "İflas",
        "en":  "Bankruptcy",
        "es":  "Quiebra",
        "class":  "8",
        "notes":  "Нулевой баланс"
    },
    {
        "code":  "811",
        "meaning":  "Цена",
        "az":  "Qiymət",
        "tr":  "Fiyat",
        "en":  "Price",
        "es":  "Precio",
        "class":  "8",
        "notes":  "Стоимость"
    },
    {
        "code":  "812",
        "meaning":  "Счёт",
        "az":  "Hesab",
        "tr":  "Fatura",
        "en":  "Bill",
        "es":  "Cuenta",
        "class":  "8",
        "notes":  "Оплата по счёту"
    },
    {
        "code":  "813",
        "meaning":  "Карта",
        "az":  "Kart",
        "tr":  "Kart",
        "en":  "Card",
        "es":  "Tarjeta",
        "class":  "8",
        "notes":  "Банковская карта"
    },
    {
        "code":  "814",
        "meaning":  "Наличные",
        "az":  "Nağd pul",
        "tr":  "Nakit",
        "en":  "Cash",
        "es":  "Efectivo",
        "class":  "8",
        "notes":  "Бумажные деньги и монеты"
    },
    {
        "code":  "815",
        "meaning":  "Скидка",
        "az":  "Endirim",
        "tr":  "İndirim",
        "en":  "Discount",
        "es":  "Descuento",
        "class":  "8",
        "notes":  "Акция и снижение цены"
    },
    {
        "code":  "816",
        "meaning":  "Долг",
        "az":  "Borc",
        "tr":  "Borç",
        "en":  "Debt",
        "es":  "Deuda",
        "class":  "8",
        "notes":  "Обязательство"
    },
    {
        "code":  "817",
        "meaning":  "Зарплата",
        "az":  "Maaş",
        "tr":  "Maaş",
        "en":  "Salary",
        "es":  "Salario",
        "class":  "8",
        "notes":  "Оплата труда"
    },
    {
        "code":  "818",
        "meaning":  "Расход",
        "az":  "Xərc",
        "tr":  "Gider",
        "en":  "Expense",
        "es":  "Gasto",
        "class":  "8",
        "notes":  "Трата"
    },
    {
        "code":  "819",
        "meaning":  "Прибыль",
        "az":  "Mənfəət",
        "tr":  "Kar",
        "en":  "Profit",
        "es":  "Beneficio",
        "class":  "8",
        "notes":  "Финансовый результат"
    },
    {
        "code":  "8110",
        "meaning":  "Чек",
        "az":  "Çek",
        "tr":  "Fiş",
        "en":  "Receipt",
        "es":  "Recibo",
        "class":  "8",
        "notes":  "Кассовый чек"
    },
    {
        "code":  "8111",
        "meaning":  "Квитанция",
        "az":  "Qəbz",
        "tr":  "Makbuz",
        "en":  "Voucher",
        "es":  "Comprobante",
        "class":  "8",
        "notes":  "Платёжный документ"
    },
    {
        "code":  "8112",
        "meaning":  "Доход",
        "az":  "Gəlir",
        "tr":  "Gelir",
        "en":  "Income",
        "es":  "Ingreso",
        "class":  "8",
        "notes":  "Поступление средств"
    },
    {
        "code":  "8113",
        "meaning":  "Кредит",
        "az":  "Kredit",
        "tr":  "Kredi",
        "en":  "Loan",
        "es":  "Crédito",
        "class":  "8",
        "notes":  "Банковский займ"
    },
    {
        "code":  "8114",
        "meaning":  "Бюджет",
        "az":  "Büdcə",
        "tr":  "Bütçe",
        "en":  "Budget",
        "es":  "Presupuesto",
        "class":  "8",
        "notes":  "Финансовый план"
    },
    {
        "code":  "8115",
        "meaning":  "Капитал",
        "az":  "Kapital",
        "tr":  "Sermaye",
        "en":  "Capital",
        "es":  "Capital",
        "class":  "8",
        "notes":  "Активы и средства"
    },
    {
        "code":  "820",
        "meaning":  "Экономика",
        "az":  "İqtisadiyyat",
        "tr":  "Ekonomi",
        "en":  "Economy",
        "es":  "Economía",
        "class":  "8",
        "notes":  "Круглый якорь рынка и бизнеса"
    },
    {
        "code":  "8200",
        "meaning":  "Кризис",
        "az":  "Böhran",
        "tr":  "Kriz",
        "en":  "Crisis",
        "es":  "Crisis",
        "class":  "8",
        "notes":  "Экономический спад"
    },
    {
        "code":  "821",
        "meaning":  "Покупка",
        "az":  "Alış",
        "tr":  "Satın alma",
        "en":  "Purchase",
        "es":  "Compra",
        "class":  "8",
        "notes":  "20 821 = Покупать"
    },
    {
        "code":  "822",
        "meaning":  "Продажа",
        "az":  "Satış",
        "tr":  "Satış",
        "en":  "Sale",
        "es":  "Venta",
        "class":  "8",
        "notes":  "20 822 = Продавать"
    },
    {
        "code":  "823",
        "meaning":  "Заказ",
        "az":  "Sifariş",
        "tr":  "Sipariş",
        "en":  "Order",
        "es":  "Pedido",
        "class":  "8",
        "notes":  "20 823 = Заказывать"
    },
    {
        "code":  "824",
        "meaning":  "Доставка",
        "az":  "Çatdırılma",
        "tr":  "Teslimat",
        "en":  "Delivery",
        "es":  "Entrega",
        "class":  "8",
        "notes":  "20 824 = Доставлять"
    },
    {
        "code":  "825",
        "meaning":  "Товар",
        "az":  "Mal",
        "tr":  "Ürün",
        "en":  "Goods",
        "es":  "Mercancía",
        "class":  "8",
        "notes":  "Продукт на продажу"
    },
    {
        "code":  "826",
        "meaning":  "Услуга",
        "az":  "Xidmət",
        "tr":  "Hizmet",
        "en":  "Service",
        "es":  "Servicio",
        "class":  "8",
        "notes":  "Сервис"
    },
    {
        "code":  "827",
        "meaning":  "Реклама",
        "az":  "Reklam",
        "tr":  "Reklam",
        "en":  "Advertising",
        "es":  "Publicidad",
        "class":  "8",
        "notes":  "20 827 = Рекламировать"
    },
    {
        "code":  "828",
        "meaning":  "Конкуренция",
        "az":  "Rəqabət",
        "tr":  "Rekabet",
        "en":  "Competition",
        "es":  "Competencia",
        "class":  "8",
        "notes":  "Соперничество на рынке"
    },
    {
        "code":  "829",
        "meaning":  "Инвестиция",
        "az":  "İnvestisiya",
        "tr":  "Yatırım",
        "en":  "Investment",
        "es":  "Inversión",
        "class":  "8",
        "notes":  "Вложение средств"
    },
    {
        "code":  "8282",
        "meaning":  "Сделка",
        "az":  "Saziş",
        "tr":  "Anlaşma",
        "en":  "Deal",
        "es":  "Trato",
        "class":  "8",
        "notes":  "Зеркальный якорь взаиморасчёта"
    },
    {
        "code":  "830",
        "meaning":  "Компания",
        "az":  "Şirkət",
        "tr":  "Şirket",
        "en":  "Company",
        "es":  "Empresa",
        "class":  "8",
        "notes":  "Круглый якорь организации и фирмы"
    },
    {
        "code":  "8300",
        "meaning":  "Безработица",
        "az":  "İşsizlik",
        "tr":  "İşsizlik",
        "en":  "Unemployment",
        "es":  "Desempleo",
        "class":  "8",
        "notes":  "Отсутствие работы"
    },
    {
        "code":  "831",
        "meaning":  "Должность",
        "az":  "Vəzifə",
        "tr":  "Pozisyon",
        "en":  "Position",
        "es":  "Cargo",
        "class":  "8",
        "notes":  "Позиция в штате"
    },
    {
        "code":  "832",
        "meaning":  "Проект",
        "az":  "Layihə",
        "tr":  "Proje",
        "en":  "Project",
        "es":  "Proyecto",
        "class":  "8",
        "notes":  "Рабочая задача"
    },
    {
        "code":  "833",
        "meaning":  "Отпуск",
        "az":  "Məzuniyyət",
        "tr":  "İzin",
        "en":  "Vacation",
        "es":  "Vacaciones",
        "class":  "8",
        "notes":  "Каникулы и перерыв"
    },
    {
        "code":  "834",
        "meaning":  "Командировка",
        "az":  "Ezamiyyət",
        "tr":  "İş seyahati",
        "en":  "Business trip",
        "es":  "Viaje de negocios",
        "class":  "8",
        "notes":  "Деловая поездка"
    },
    {
        "code":  "835",
        "meaning":  "Собрание",
        "az":  "İclas",
        "tr":  "Toplantı",
        "en":  "Meeting",
        "es":  "Reunión",
        "class":  "8",
        "notes":  "Совещание"
    },
    {
        "code":  "836",
        "meaning":  "Опыт",
        "az":  "Təcrübə",
        "tr":  "Deneyim",
        "en":  "Experience",
        "es":  "Experiencia",
        "class":  "8",
        "notes":  "Стаж"
    },
    {
        "code":  "837",
        "meaning":  "Навык",
        "az":  "Bacarıq",
        "tr":  "Beceri",
        "en":  "Skill",
        "es":  "Habilidad",
        "class":  "8",
        "notes":  "Умение"
    },
    {
        "code":  "838",
        "meaning":  "Успех",
        "az":  "Uğur",
        "tr":  "Başarı",
        "en":  "Success",
        "es":  "Éxito",
        "class":  "8",
        "notes":  "Достижение"
    },
    {
        "code":  "839",
        "meaning":  "Провал",
        "az":  "Uğursuzluq",
        "tr":  "Başarısızlık",
        "en":  "Failure",
        "es":  "Fracaso",
        "class":  "8",
        "notes":  "Неудача"
    },
    {
        "code":  "840",
        "meaning":  "Творчество",
        "az":  "Yaradıcılıq",
        "tr":  "Yaratıcılık",
        "en":  "Creativity",
        "es":  "Creatividad",
        "class":  "8",
        "notes":  "Круглый якорь искусства и культуры"
    },
    {
        "code":  "8400",
        "meaning":  "Тишина",
        "az":  "Sükut",
        "tr":  "Sessizlik",
        "en":  "Silence",
        "es":  "Silencio",
        "class":  "8",
        "notes":  "Пустой холст (нулевая точка)"
    },
    {
        "code":  "841",
        "meaning":  "Картина",
        "az":  "Rəsm",
        "tr":  "Tablo",
        "en":  "Painting",
        "es":  "Cuadro",
        "class":  "8",
        "notes":  "Живопись"
    },
    {
        "code":  "842",
        "meaning":  "Театр",
        "az":  "Teatr",
        "tr":  "Tiyatro",
        "en":  "Theater",
        "es":  "Teatro",
        "class":  "8",
        "notes":  "Спектакль"
    },
    {
        "code":  "843",
        "meaning":  "Литература",
        "az":  "Ədəbiyyat",
        "tr":  "Edebiyat",
        "en":  "Literature",
        "es":  "Literatura",
        "class":  "8",
        "notes":  "Художественный текст"
    },
    {
        "code":  "844",
        "meaning":  "Танец",
        "az":  "Rəqs",
        "tr":  "Dans",
        "en":  "Dance",
        "es":  "Baile",
        "class":  "8",
        "notes":  "20 844 = Танцевать"
    },
    {
        "code":  "845",
        "meaning":  "Концерт",
        "az":  "Konsert",
        "tr":  "Konser",
        "en":  "Concert",
        "es":  "Concierto",
        "class":  "8",
        "notes":  "Выступление"
    },
    {
        "code":  "846",
        "meaning":  "Музей",
        "az":  "Muzey",
        "tr":  "Müze",
        "en":  "Museum",
        "es":  "Museo",
        "class":  "8",
        "notes":  "Хранилище искусства"
    },
    {
        "code":  "847",
        "meaning":  "Традиция",
        "az":  "Ənənə",
        "tr":  "Gelenek",
        "en":  "Tradition",
        "es":  "Tradición",
        "class":  "8",
        "notes":  "Обычай"
    },
    {
        "code":  "848",
        "meaning":  "Стиль",
        "az":  "Üslub",
        "tr":  "Tarz",
        "en":  "Style",
        "es":  "Estilo",
        "class":  "8",
        "notes":  "Мода"
    },
    {
        "code":  "849",
        "meaning":  "Архитектура",
        "az":  "Memarlıq",
        "tr":  "Mimari",
        "en":  "Architecture",
        "es":  "Arquitectura",
        "class":  "8",
        "notes":  "Зодчество"
    },
    {
        "code":  "8410",
        "meaning":  "Поэзия",
        "az":  "Poeziya",
        "tr":  "Şiir",
        "en":  "Poetry",
        "es":  "Poesía",
        "class":  "8",
        "notes":  "Стихи"
    },
    {
        "code":  "8411",
        "meaning":  "Выставка",
        "az":  "Sərgi",
        "tr":  "Sergi",
        "en":  "Exhibition",
        "es":  "Exposición",
        "class":  "8",
        "notes":  "Экспозиция"
    },
    {
        "code":  "8412",
        "meaning":  "Дизайн",
        "az":  "Dizayn",
        "tr":  "Tasarım",
        "en":  "Design",
        "es":  "Diseño",
        "class":  "8",
        "notes":  "Оформление"
    },
    {
        "code":  "8484",
        "meaning":  "Гармония",
        "az":  "Harmoniya",
        "tr":  "Uyum",
        "en":  "Harmony",
        "es":  "Armonía",
        "class":  "8",
        "notes":  "Зеркальный якорь красоты искусства"
    },
    {
        "code":  "850",
        "meaning":  "Соревнование",
        "az":  "Yarış",
        "tr":  "Yarışma",
        "en":  "Competition",
        "es":  "Competición",
        "class":  "8",
        "notes":  "Круглый якорь спорта и турниров"
    },
    {
        "code":  "8500",
        "meaning":  "Ничья",
        "az":  "Heç-heçə",
        "tr":  "Beraberlik",
        "en":  "Draw",
        "es":  "Empate",
        "class":  "8",
        "notes":  "Нулевой перевес в счёте"
    },
    {
        "code":  "851",
        "meaning":  "Команда",
        "az":  "Komanda",
        "tr":  "Takım",
        "en":  "Team",
        "es":  "Equipo",
        "class":  "8",
        "notes":  "Сборная"
    },
    {
        "code":  "852",
        "meaning":  "Матч",
        "az":  "Oyun",
        "tr":  "Maç",
        "en":  "Match",
        "es":  "Partido",
        "class":  "8",
        "notes":  "Поединок"
    },
    {
        "code":  "853",
        "meaning":  "Победа",
        "az":  "Qələbə",
        "tr":  "Zafer",
        "en":  "Victory",
        "es":  "Victoria",
        "class":  "8",
        "notes":  "20 853 = Побеждать"
    },
    {
        "code":  "854",
        "meaning":  "Поражение",
        "az":  "Məğlubiyyət",
        "tr":  "Yenilgi",
        "en":  "Defeat",
        "es":  "Derrota",
        "class":  "8",
        "notes":  "20 854 = Проигрывать"
    },
    {
        "code":  "855",
        "meaning":  "Гол",
        "az":  "Qol",
        "tr":  "Gol",
        "en":  "Goal",
        "es":  "Gol",
        "class":  "8",
        "notes":  "Очко в игре"
    },
    {
        "code":  "856",
        "meaning":  "Тренировка",
        "az":  "Məşq",
        "tr":  "Antrenman",
        "en":  "Training",
        "es":  "Entrenamiento",
        "class":  "8",
        "notes":  "20 856 = Тренироваться"
    },
    {
        "code":  "857",
        "meaning":  "Стадион",
        "az":  "Stadion",
        "tr":  "Stadyum",
        "en":  "Stadium",
        "es":  "Estadio",
        "class":  "8",
        "notes":  "Спортивная арена"
    },
    {
        "code":  "858",
        "meaning":  "Мяч",
        "az":  "Top",
        "tr":  "Top",
        "en":  "Ball",
        "es":  "Pelota",
        "class":  "8",
        "notes":  "Спортивный снаряд"
    },
    {
        "code":  "859",
        "meaning":  "Награда",
        "az":  "Mükafat",
        "tr":  "Ödül",
        "en":  "Award",
        "es":  "Premio",
        "class":  "8",
        "notes":  "Приз"
    },
    {
        "code":  "8510",
        "meaning":  "Медаль",
        "az":  "Medal",
        "tr":  "Madalya",
        "en":  "Medal",
        "es":  "Medalla",
        "class":  "8",
        "notes":  "Знак отличия"
    },
    {
        "code":  "8511",
        "meaning":  "Кубок",
        "az":  "Kubok",
        "tr":  "Kupa",
        "en":  "Cup",
        "es":  "Copa",
        "class":  "8",
        "notes":  "Трофей"
    },
    {
        "code":  "8585",
        "meaning":  "Чемпион",
        "az":  "Çempion",
        "tr":  "Şampiyon",
        "en":  "Champion",
        "es":  "Campeón",
        "class":  "8",
        "notes":  "Зеркальный якорь триумфа"
    },
    {
        "code":  "860",
        "meaning":  "Исследование",
        "az":  "Tədqiqat",
        "tr":  "Araştırma",
        "en":  "Research",
        "es":  "Investigación",
        "class":  "8",
        "notes":  "Круглый якорь науки"
    },
    {
        "code":  "8600",
        "meaning":  "Гипотеза",
        "az":  "Fərziyyə",
        "tr":  "Hipotez",
        "en":  "Hypothesis",
        "es":  "Hipótesis",
        "class":  "8",
        "notes":  "Научное предположение"
    },
    {
        "code":  "861",
        "meaning":  "Математика",
        "az":  "Riyaziyyat",
        "tr":  "Matematik",
        "en":  "Mathematics",
        "es":  "Matemáticas",
        "class":  "8",
        "notes":  "Наука о числах"
    },
    {
        "code":  "862",
        "meaning":  "Физика",
        "az":  "Fizika",
        "tr":  "Fizik",
        "en":  "Physics",
        "es":  "Física",
        "class":  "8",
        "notes":  "Наука о природе"
    },
    {
        "code":  "863",
        "meaning":  "Химия",
        "az":  "Kimya",
        "tr":  "Kimya",
        "en":  "Chemistry",
        "es":  "Química",
        "class":  "8",
        "notes":  "Наука о веществах"
    },
    {
        "code":  "864",
        "meaning":  "Биология",
        "az":  "Biologiya",
        "tr":  "Biyoloji",
        "en":  "Biology",
        "es":  "Biología",
        "class":  "8",
        "notes":  "Наука о жизни"
    },
    {
        "code":  "865",
        "meaning":  "Медицина",
        "az":  "Tibb",
        "tr":  "Tıp",
        "en":  "Medicine",
        "es":  "Medicina",
        "class":  "8",
        "notes":  "Наука о лечении"
    },
    {
        "code":  "866",
        "meaning":  "История",
        "az":  "Tarix",
        "tr":  "Tarih",
        "en":  "History",
        "es":  "Historia",
        "class":  "8",
        "notes":  "[Наука и прошлое] Наука о прошлом"
    },
    {
        "code":  "867",
        "meaning":  "Технология",
        "az":  "Texnologiya",
        "tr":  "Teknoloji",
        "en":  "Technology",
        "es":  "Tecnología",
        "class":  "8",
        "notes":  "Поднято по частотности"
    },
    {
        "code":  "868",
        "meaning":  "Эксперимент",
        "az":  "Eksperiment",
        "tr":  "Deney",
        "en":  "Experiment",
        "es":  "Experimento",
        "class":  "8",
        "notes":  "Научный опыт"
    },
    {
        "code":  "869",
        "meaning":  "Формула",
        "az":  "Formula",
        "tr":  "Formül",
        "en":  "Formula",
        "es":  "Fórmula",
        "class":  "8",
        "notes":  "Поднято по частотности"
    },
    {
        "code":  "8610",
        "meaning":  "Химический элемент",
        "az":  "Kimyəvi element",
        "tr":  "Kimyasal element",
        "en":  "Chemical element",
        "es":  "Elemento químico",
        "class":  "8",
        "notes":  "Системный якорь Менделеева (8610 .19 = Калий)"
    },
    {
        "code":  "8611",
        "meaning":  "География",
        "az":  "Coğrafiya",
        "tr":  "Coğrafya",
        "en":  "Geography",
        "es":  "Geografía",
        "class":  "8",
        "notes":  "Наука о Земле"
    },
    {
        "code":  "8612",
        "meaning":  "Теория",
        "az":  "Nəzəriyyə",
        "tr":  "Teori",
        "en":  "Theory",
        "es":  "Teoría",
        "class":  "8",
        "notes":  "Научная система знаний"
    },
    {
        "code":  "8686",
        "meaning":  "Открытие",
        "az":  "Kəşf",
        "tr":  "Keşif",
        "en":  "Discovery",
        "es":  "Descubrimiento",
        "class":  "8",
        "notes":  "Зеркальный якорь (Эврика)"
    },
    {
        "code":  "870",
        "meaning":  "Государство",
        "az":  "Dövlət",
        "tr":  "Devlet",
        "en":  "State",
        "es":  "Estado",
        "class":  "8",
        "notes":  "Круглый якорь власти и права"
    },
    {
        "code":  "8700",
        "meaning":  "Анархия",
        "az":  "Anarxiya",
        "tr":  "Anarşi",
        "en":  "Anarchy",
        "es":  "Anarquía",
        "class":  "8",
        "notes":  "Безвластие"
    },
    {
        "code":  "871",
        "meaning":  "Право",
        "az":  "Hüquq",
        "tr":  "Hukuk",
        "en":  "Right",
        "es":  "Derecho",
        "class":  "8",
        "notes":  "Юридическая норма"
    },
    {
        "code":  "872",
        "meaning":  "Суд",
        "az":  "Məhkəmə",
        "tr":  "Mahkeme",
        "en":  "Court",
        "es":  "Tribunal",
        "class":  "8",
        "notes":  "Правосудие"
    },
    {
        "code":  "873",
        "meaning":  "Штраф",
        "az":  "Cərimə",
        "tr":  "Ceza",
        "en":  "Fine",
        "es":  "Multa",
        "class":  "8",
        "notes":  "20 873 = Штрафовать"
    },
    {
        "code":  "874",
        "meaning":  "Налог",
        "az":  "Vergi",
        "tr":  "Vergi",
        "en":  "Tax",
        "es":  "Impuesto",
        "class":  "8",
        "notes":  "Пошлина"
    },
    {
        "code":  "875",
        "meaning":  "Страховка",
        "az":  "Sığorta",
        "tr":  "Sigorta",
        "en":  "Insurance",
        "es":  "Seguro",
        "class":  "8",
        "notes":  "20 875 = Страховать"
    },
    {
        "code":  "876",
        "meaning":  "Выборы",
        "az":  "Seçkilər",
        "tr":  "Seçim",
        "en":  "Elections",
        "es":  "Elecciones",
        "class":  "8",
        "notes":  "Голосование"
    },
    {
        "code":  "877",
        "meaning":  "Армия",
        "az":  "Ordu",
        "tr":  "Ordu",
        "en":  "Army",
        "es":  "Ejército",
        "class":  "8",
        "notes":  "Вооружённые силы"
    },
    {
        "code":  "878",
        "meaning":  "Преступление",
        "az":  "Cinayət",
        "tr":  "Suç",
        "en":  "Crime",
        "es":  "Delito",
        "class":  "8",
        "notes":  "Нарушение закона"
    },
    {
        "code":  "879",
        "meaning":  "Гражданство",
        "az":  "Vətəndaşlıq",
        "tr":  "Vatandaşlık",
        "en":  "Citizenship",
        "es":  "Ciudadanía",
        "class":  "8",
        "notes":  "Подданство"
    },
    {
        "code":  "8710",
        "meaning":  "Кодекс",
        "az":  "Məcəllə",
        "tr":  "Kanunname",
        "en":  "Code",
        "es":  "Código",
        "class":  "8",
        "notes":  "Свод законов"
    },
    {
        "code":  "880",
        "meaning":  "Философия",
        "az":  "Fəlsəfə",
        "tr":  "Felsefe",
        "en":  "Philosophy",
        "es":  "Filosofía",
        "class":  "8",
        "notes":  "Круглый якорь духовности"
    },
    {
        "code":  "8800",
        "meaning":  "Нирвана",
        "az":  "Nirvana",
        "tr":  "Nirvana",
        "en":  "Nirvana",
        "es":  "Nirvana",
        "class":  "8",
        "notes":  "Абсолютный покой"
    },
    {
        "code":  "881",
        "meaning":  "Бог",
        "az":  "Allah",
        "tr":  "Tanrı",
        "en":  "God",
        "es":  "Dios",
        "class":  "8",
        "notes":  "Создатель"
    },
    {
        "code":  "882",
        "meaning":  "Вера",
        "az":  "İnam",
        "tr":  "İnanç",
        "en":  "Faith",
        "es":  "Fe",
        "class":  "8",
        "notes":  "Религиозное убеждение"
    },
    {
        "code":  "883",
        "meaning":  "Мечеть",
        "az":  "Məscid",
        "tr":  "Cami",
        "en":  "Mosque",
        "es":  "Mezquita",
        "class":  "8",
        "notes":  "Поднято по частотности"
    },
    {
        "code":  "884",
        "meaning":  "Церковь",
        "az":  "Kilsə",
        "tr":  "Kilise",
        "en":  "Church",
        "es":  "Iglesia",
        "class":  "8",
        "notes":  "Поднято по частотности"
    },
    {
        "code":  "885",
        "meaning":  "Молитва",
        "az":  "Dua",
        "tr":  "Dua",
        "en":  "Prayer",
        "es":  "Oración",
        "class":  "8",
        "notes":  "20 885 = Молиться"
    },
    {
        "code":  "886",
        "meaning":  "Душа",
        "az":  "Ruh",
        "tr":  "Ruh",
        "en":  "Soul",
        "es":  "Alma",
        "class":  "8",
        "notes":  "Внутренний мир"
    },
    {
        "code":  "887",
        "meaning":  "Совесть",
        "az":  "Vicdan",
        "tr":  "Vicdan",
        "en":  "Conscience",
        "es":  "Conciencia",
        "class":  "8",
        "notes":  "Мораль и этика"
    },
    {
        "code":  "889",
        "meaning":  "Смысл",
        "az":  "Məna",
        "tr":  "Anlam",
        "en":  "Meaning",
        "es":  "Sentido",
        "class":  "8",
        "notes":  "Философская истина"
    },
    {
        "code":  "8810",
        "meaning":  "Храм",
        "az":  "Məbəd",
        "tr":  "Tapınak",
        "en":  "Temple",
        "es":  "Templo",
        "class":  "8",
        "notes":  "Общее святилище"
    },
    {
        "code":  "8811",
        "meaning":  "Писание",
        "az":  "Müqəddəs kitab",
        "tr":  "Kutsal kitap",
        "en":  "Scripture",
        "es":  "Escritura",
        "class":  "8",
        "notes":  "Священный текст"
    },
    {
        "code":  "8812",
        "meaning":  "Синагога",
        "az":  "Sinaqoq",
        "tr":  "Sinagog",
        "en":  "Synagogue",
        "es":  "Sinagoga",
        "class":  "8",
        "notes":  "Молитвенный дом"
    },
    {
        "code":  "888",
        "meaning":  "Любовь высшая",
        "az":  "Ali sevgi",
        "tr":  "Yüce sevgi",
        "en":  "Supreme love",
        "es":  "Amor supremo",
        "class":  "8",
        "notes":  "Якорь бесконечной любви"
    },
    {
        "code":  "8888",
        "meaning":  "Счастье абсолютное",
        "az":  "Mütləq xoşbəxtlik",
        "tr":  "Mutlak mutluluk",
        "en":  "Absolute happiness",
        "es":  "Felicidad absoluta",
        "class":  "8",
        "notes":  "Зеркальный якорь высшей гармонии"
    },
    {
        "code":  "890",
        "meaning":  "Космос",
        "az":  "Kosmos",
        "tr":  "Uzay",
        "en":  "Space",
        "es":  "Espacio",
        "class":  "8",
        "notes":  "Круглый якорь мироздания"
    },
    {
        "code":  "8900",
        "meaning":  "Вакуум",
        "az":  "Vakuum",
        "tr":  "Vakum",
        "en":  "Vacuum",
        "es":  "Vacío",
        "class":  "8",
        "notes":  "Пустое пространство"
    },
    {
        "code":  "891",
        "meaning":  "Планета",
        "az":  "Planet",
        "tr":  "Gezegen",
        "en":  "Planet",
        "es":  "Planeta",
        "class":  "8",
        "notes":  "Небесное тело"
    },
    {
        "code":  "892",
        "meaning":  "Галактика",
        "az":  "Qalaktika",
        "tr":  "Galaksi",
        "en":  "Galaxy",
        "es":  "Galaxia",
        "class":  "8",
        "notes":  "Звёздная система"
    },
    {
        "code":  "893",
        "meaning":  "Энергия",
        "az":  "Enerji",
        "tr":  "Enerji",
        "en":  "Energy",
        "es":  "Energía",
        "class":  "8",
        "notes":  "Физическая величина"
    },
    {
        "code":  "894",
        "meaning":  "Материя",
        "az":  "Materiya",
        "tr":  "Madde",
        "en":  "Matter",
        "es":  "Materia",
        "class":  "8",
        "notes":  "Вещество"
    },
    {
        "code":  "895",
        "meaning":  "Пространство",
        "az":  "Məkan",
        "tr":  "Mekan",
        "en":  "Space",
        "es":  "Espacio",
        "class":  "8",
        "notes":  "Физическая среда"
    },
    {
        "code":  "896",
        "meaning":  "Система",
        "az":  "Sistem",
        "tr":  "Sistem",
        "en":  "System",
        "es":  "Sistema",
        "class":  "8",
        "notes":  "Структура"
    },
    {
        "code":  "897",
        "meaning":  "Процесс",
        "az":  "Proses",
        "tr":  "Süreç",
        "en":  "Process",
        "es":  "Proceso",
        "class":  "8",
        "notes":  "Развитие во времени"
    },
    {
        "code":  "898",
        "meaning":  "Судьба",
        "az":  "Tale",
        "tr":  "Kader",
        "en":  "Fate",
        "es":  "Destino",
        "class":  "8",
        "notes":  "Будущее"
    },
    {
        "code":  "899",
        "meaning":  "Вечность",
        "az":  "Əbədilik",
        "tr":  "Sonsuzluk",
        "en":  "Eternity",
        "es":  "Eternidad",
        "class":  "8",
        "notes":  "Бессмертие"
    },
    {
        "code":  "8989",
        "meaning":  "Круговорот вечный",
        "az":  "Əbədi dövran",
        "tr":  "Sonsuz döngü",
        "en":  "Eternal cycle",
        "es":  "Ciclo eterno",
        "class":  "8",
        "notes":  "Зеркальный якорь Вселенной"
    },
    {
        "code":  "90",
        "meaning":  "Кулинария",
        "az":  "Kulinariya",
        "tr":  "Mutfak sanatı",
        "en":  "Cooking",
        "es":  "Culinaria",
        "class":  "9",
        "notes":  "Зеркальный этаж расширения: Гастрономия"
    },
    {
        "code":  "91",
        "meaning":  "Оборудование",
        "az":  "Avadanlıq",
        "tr":  "Ekipman",
        "en":  "Equipment",
        "es":  "Equipamiento",
        "class":  "9",
        "notes":  "Резервный шлюз расширения Класса 1"
    },
    {
        "code":  "92",
        "meaning":  "Инструменты",
        "az":  "Alətlər",
        "tr":  "Aletler",
        "en":  "Tools",
        "es":  "Herramientas",
        "class":  "9",
        "notes":  "Резервный шлюз расширения Класса 2"
    },
    {
        "code":  "93",
        "meaning":  "Предметы доп",
        "az":  "Əlavə əşyalar",
        "tr":  "Ek eşyalar",
        "en":  "Extra items",
        "es":  "Objetos extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 3 (9300-9399)"
    },
    {
        "code":  "94",
        "meaning":  "Природа доп",
        "az":  "Əlavə təbiət",
        "tr":  "Ek doğa",
        "en":  "Extra nature",
        "es":  "Naturaleza extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 4 (9400-9499)"
    },
    {
        "code":  "95",
        "meaning":  "Признаки доп",
        "az":  "Əlavə əlamətlər",
        "tr":  "Ek özellikler",
        "en":  "Extra attributes",
        "es":  "Atributos extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 5 (9500-9599)"
    },
    {
        "code":  "96",
        "meaning":  "Время доп",
        "az":  "Əlavə vaxt",
        "tr":  "Ek zaman",
        "en":  "Extra time",
        "es":  "Tiempo extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 6 (9600-9699)"
    },
    {
        "code":  "97",
        "meaning":  "Связки доп",
        "az":  "Əlavə bağlayıcılar",
        "tr":  "Ek bağlaçlar",
        "en":  "Extra connectors",
        "es":  "Conectores extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 7 (9700-9799)"
    },
    {
        "code":  "98",
        "meaning":  "Наука доп",
        "az":  "Əlavə elm",
        "tr":  "Ek bilim",
        "en":  "Extra science",
        "es":  "Ciencia extra",
        "class":  "9",
        "notes":  "Зеркальный шлюз расширения Класса 8 (9800-9899)"
    },
    {
        "code":  "99",
        "meaning":  "Резерв будущего",
        "az":  "Gələcək ehtiyat",
        "tr":  "Gelecek rezervi",
        "en":  "Future reserve",
        "es":  "Reserva futura",
        "class":  "9",
        "notes":  "Чистый системный резерв (9900-9999)"
    },
    {
        "code":  "900",
        "meaning":  "Рецепт",
        "az":  "Resept",
        "tr":  "Tarif",
        "en":  "Recipe",
        "es":  "Receta",
        "class":  "9",
        "notes":  "Круглый якорь кулинарии и готового блюда"
    },
    {
        "code":  "901",
        "meaning":  "Пряности",
        "az":  "Ədviyyatlar",
        "tr":  "Baharatlar",
        "en":  "Spices",
        "es":  "Especias",
        "class":  "9",
        "notes":  "Категория специй"
    },
    {
        "code":  "902",
        "meaning":  "Зелень",
        "az":  "Göyərti",
        "tr":  "Yeşillik",
        "en":  "Herbs",
        "es":  "Hierbas",
        "class":  "9",
        "notes":  "Столовые и пряные травы"
    },
    {
        "code":  "903",
        "meaning":  "Тесто",
        "az":  "Xəmir",
        "tr":  "Hamur",
        "en":  "Dough",
        "es":  "Masa",
        "class":  "9",
        "notes":  "Кулинарная основа"
    },
    {
        "code":  "904",
        "meaning":  "Плов",
        "az":  "Plov",
        "tr":  "Pilav",
        "en":  "Pilaf",
        "es":  "Pilaf",
        "class":  "9",
        "notes":  "Блюдо из риса"
    },
    {
        "code":  "905",
        "meaning":  "Салат",
        "az":  "Salat",
        "tr":  "Salata",
        "en":  "Salad",
        "es":  "Ensalada",
        "class":  "9",
        "notes":  "Холодная закуска"
    },
    {
        "code":  "906",
        "meaning":  "Шашлык",
        "az":  "Kabab",
        "tr":  "Şiş kebap",
        "en":  "Kebab",
        "es":  "Brocheta",
        "class":  "9",
        "notes":  "Блюдо на гриле или углях"
    },
    {
        "code":  "907",
        "meaning":  "Рагу",
        "az":  "Raqu",
        "tr":  "Yahni",
        "en":  "Stew",
        "es":  "Estofado",
        "class":  "9",
        "notes":  "Тушёное блюдо"
    },
    {
        "code":  "908",
        "meaning":  "Пельмени",
        "az":  "Düşbərə",
        "tr":  "Mantı",
        "en":  "Dumplings",
        "es":  "Empanadillas",
        "class":  "9",
        "notes":  "Манты и фаршированное тесто"
    },
    {
        "code":  "909",
        "meaning":  "Консервы",
        "az":  "Konservlər",
        "tr":  "Konserve",
        "en":  "Canned food",
        "es":  "Conservas",
        "class":  "9",
        "notes":  "Соленья и заготовки"
    },
    {
        "code":  "9000",
        "meaning":  "Перец чёрный",
        "az":  "Qara istiot",
        "tr":  "Karabiber",
        "en":  "Black pepper",
        "es":  "Pimienta negra",
        "class":  "9",
        "notes":  "Специя (топ-частота)"
    },
    {
        "code":  "9001",
        "meaning":  "Перец красный",
        "az":  "Qırmızı istiot",
        "tr":  "Kırmızı biber",
        "en":  "Red pepper",
        "es":  "Pimiento rojo",
        "class":  "9",
        "notes":  "Чили или паприка"
    },
    {
        "code":  "9002",
        "meaning":  "Лавровый лист",
        "az":  "Dəfnə yarpağı",
        "tr":  "Defne yaprağı",
        "en":  "Bay leaf",
        "es":  "Hoja de laurel",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9003",
        "meaning":  "Корица",
        "az":  "Darçın",
        "tr":  "Tarçın",
        "en":  "Cinnamon",
        "es":  "Canela",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9004",
        "meaning":  "Ваниль",
        "az":  "Vanil",
        "tr":  "Vanilya",
        "en":  "Vanilla",
        "es":  "Vainilla",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9005",
        "meaning":  "Куркума",
        "az":  "Sarıkök",
        "tr":  "Zerdeçal",
        "en":  "Turmeric",
        "es":  "Cúrcuma",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9006",
        "meaning":  "Зира",
        "az":  "Zirə",
        "tr":  "Kimyon",
        "en":  "Cumin",
        "es":  "Comino",
        "class":  "9",
        "notes":  "Кумин"
    },
    {
        "code":  "9007",
        "meaning":  "Шафран",
        "az":  "Zəfəran",
        "tr":  "Safran",
        "en":  "Saffron",
        "es":  "Azafrán",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9008",
        "meaning":  "Сумах",
        "az":  "Sumaq",
        "tr":  "Sumak",
        "en":  "Sumac",
        "es":  "Zumaque",
        "class":  "9",
        "notes":  "Специя"
    },
    {
        "code":  "9009",
        "meaning":  "Имбирь",
        "az":  "Zəncəfil",
        "tr":  "Zencefil",
        "en":  "Ginger",
        "es":  "Jengibre",
        "class":  "9",
        "notes":  "Пряность"
    },
    {
        "code":  "9010",
        "meaning":  "Гвоздика",
        "az":  "Mixək",
        "tr":  "Karanfil",
        "en":  "Clove",
        "es":  "Clavo",
        "class":  "9",
        "notes":  "Пряность"
    },
    {
        "code":  "9011",
        "meaning":  "Мускатный орех",
        "az":  "Cövüz",
        "tr":  "Muskat",
        "en":  "Nutmeg",
        "es":  "Nuez moscada",
        "class":  "9",
        "notes":  "Пряность"
    },
    {
        "code":  "9012",
        "meaning":  "Кардамон",
        "az":  "Hil",
        "tr":  "Kakule",
        "en":  "Cardamom",
        "es":  "Cardamomo",
        "class":  "9",
        "notes":  "Пряность"
    },
    {
        "code":  "9013",
        "meaning":  "Кунжут",
        "az":  "Küncüt",
        "tr":  "Susam",
        "en":  "Sesame",
        "es":  "Sésamo",
        "class":  "9",
        "notes":  "Семена для выпечки"
    },
    {
        "code":  "9014",
        "meaning":  "Горчица",
        "az":  "Xardal",
        "tr":  "Hardal",
        "en":  "Mustard",
        "es":  "Mostaza",
        "class":  "9",
        "notes":  "Приправа"
    },
    {
        "code":  "9015",
        "meaning":  "Хрен",
        "az":  "Qıtıqotu",
        "tr":  "Yaban turpu",
        "en":  "Horseradish",
        "es":  "Rábano picante",
        "class":  "9",
        "notes":  "Острая приправа"
    },
    {
        "code":  "9016",
        "meaning":  "Уксус",
        "az":  "Sirkə",
        "tr":  "Sirke",
        "en":  "Vinegar",
        "es":  "Vinagre",
        "class":  "9",
        "notes":  "Кислая заправка"
    },
    {
        "code":  "9017",
        "meaning":  "Дрожжи",
        "az":  "Maya",
        "tr":  "Maya",
        "en":  "Yeast",
        "es":  "Levadura",
        "class":  "9",
        "notes":  "Разрыхлитель для теста"
    },
    {
        "code":  "9018",
        "meaning":  "Желатин",
        "az":  "Jelatin",
        "tr":  "Jelatin",
        "en":  "Gelatin",
        "es":  "Gelatina",
        "class":  "9",
        "notes":  "Загуститель"
    },
    {
        "code":  "9020",
        "meaning":  "Укроп",
        "az":  "Şüyüd",
        "tr":  "Dereotu",
        "en":  "Dill",
        "es":  "Eneldo",
        "class":  "9",
        "notes":  "Пряная зелень"
    },
    {
        "code":  "9021",
        "meaning":  "Петрушка",
        "az":  "Cəfəri",
        "tr":  "Maydanoz",
        "en":  "Parsley",
        "es":  "Perejil",
        "class":  "9",
        "notes":  "Пряная зелень"
    },
    {
        "code":  "9022",
        "meaning":  "Кинза",
        "az":  "Keşniş",
        "tr":  "Kişniş",
        "en":  "Cilantro",
        "es":  "Cilantro",
        "class":  "9",
        "notes":  "Кориандр"
    },
    {
        "code":  "9023",
        "meaning":  "Базилик",
        "az":  "Reyhan",
        "tr":  "Fesleğen",
        "en":  "Basil",
        "es":  "Albahaca",
        "class":  "9",
        "notes":  "Рейхан"
    },
    {
        "code":  "9024",
        "meaning":  "Мята",
        "az":  "Nanə",
        "tr":  "Nane",
        "en":  "Mint",
        "es":  "Menta",
        "class":  "9",
        "notes":  "Пряная трава"
    },
    {
        "code":  "9025",
        "meaning":  "Тархун",
        "az":  "Tərxun",
        "tr":  "Tarhun",
        "en":  "Tarragon",
        "es":  "Estragón",
        "class":  "9",
        "notes":  "Эстрагон"
    },
    {
        "code":  "9026",
        "meaning":  "Шпинат",
        "az":  "İspanaq",
        "tr":  "Ispanak",
        "en":  "Spinach",
        "es":  "Espinaca",
        "class":  "9",
        "notes":  "Листовая зелень"
    },
    {
        "code":  "9027",
        "meaning":  "Зелёный лук",
        "az":  "Yaşıl soğan",
        "tr":  "Taze soğan",
        "en":  "Green onion",
        "es":  "Cebolleta",
        "class":  "9",
        "notes":  "Пряная зелень"
    },
    {
        "code":  "9030",
        "meaning":  "Фасоль",
        "az":  "Lobya",
        "tr":  "Fasulye",
        "en":  "Beans",
        "es":  "Judías",
        "class":  "9",
        "notes":  "Бобовые"
    },
    {
        "code":  "9031",
        "meaning":  "Горох",
        "az":  "Noxud",
        "tr":  "Bezelye",
        "en":  "Peas",
        "es":  "Guisantes",
        "class":  "9",
        "notes":  "Бобовые"
    },
    {
        "code":  "9032",
        "meaning":  "Чечевица",
        "az":  "Mərci",
        "tr":  "Mercimek",
        "en":  "Lentils",
        "es":  "Lentejas",
        "class":  "9",
        "notes":  "Бобовые"
    },
    {
        "code":  "9033",
        "meaning":  "Гречка",
        "az":  "Qarabaşaq",
        "tr":  "Karabuğday",
        "en":  "Buckwheat",
        "es":  "Trigo sarraceno",
        "class":  "9",
        "notes":  "Крупа"
    },
    {
        "code":  "9034",
        "meaning":  "Овсянка",
        "az":  "Yulaf",
        "tr":  "Yulaf ezmesi",
        "en":  "Oatmeal",
        "es":  "Avena",
        "class":  "9",
        "notes":  "Крупа"
    },
    {
        "code":  "9035",
        "meaning":  "Кукуруза",
        "az":  "Qarğıdalı",
        "tr":  "Mısır",
        "en":  "Corn",
        "es":  "Maíz",
        "class":  "9",
        "notes":  "Злак"
    },
    {
        "code":  "9040",
        "meaning":  "Грецкий орех",
        "az":  "Qoz",
        "tr":  "Ceviz",
        "en":  "Walnut",
        "es":  "Nuez",
        "class":  "9",
        "notes":  "Орех"
    },
    {
        "code":  "9041",
        "meaning":  "Фундук",
        "az":  "Fındıq",
        "tr":  "Fındık",
        "en":  "Hazelnut",
        "es":  "Avellana",
        "class":  "9",
        "notes":  "Лесной орех"
    },
    {
        "code":  "9042",
        "meaning":  "Миндаль",
        "az":  "Badam",
        "tr":  "Badem",
        "en":  "Almond",
        "es":  "Almendra",
        "class":  "9",
        "notes":  "Орех"
    },
    {
        "code":  "9043",
        "meaning":  "Фисташки",
        "az":  "Püstə",
        "tr":  "Antep fıstığı",
        "en":  "Pistachios",
        "es":  "Pistachos",
        "class":  "9",
        "notes":  "Орех"
    },
    {
        "code":  "9044",
        "meaning":  "Изюм",
        "az":  "Kişmiş",
        "tr":  "Kuru üzüm",
        "en":  "Raisins",
        "es":  "Pasas",
        "class":  "9",
        "notes":  "Сухофрукт"
    },
    {
        "code":  "9045",
        "meaning":  "Курага",
        "az":  "Ərik qurusu",
        "tr":  "Kuru kayısı",
        "en":  "Dried apricots",
        "es":  "Orejones",
        "class":  "9",
        "notes":  "Сушёный абрикос"
    },
    {
        "code":  "9046",
        "meaning":  "Финики",
        "az":  "Xurma",
        "tr":  "Hurma",
        "en":  "Dates",
        "es":  "Dátiles",
        "class":  "9",
        "notes":  "Сухофрукт"
    },
    {
        "code":  "9050",
        "meaning":  "Фарш",
        "az":  "Qiymə",
        "tr":  "Kıyma",
        "en":  "Minced meat",
        "es":  "Carne picada",
        "class":  "9",
        "notes":  "Мясная основа"
    },
    {
        "code":  "9051",
        "meaning":  "Лаваш",
        "az":  "Lavaş",
        "tr":  "Lavaş",
        "en":  "Lavash",
        "es":  "Lavash",
        "class":  "9",
        "notes":  "Тонкая лепёшка"
    },
    {
        "code":  "9052",
        "meaning":  "Блины",
        "az":  "Blinçik",
        "tr":  "Krep",
        "en":  "Pancakes",
        "es":  "Crepes",
        "class":  "9",
        "notes":  "Оладьи"
    },
    {
        "code":  "9053",
        "meaning":  "Омлет",
        "az":  "Omlet",
        "tr":  "Omlet",
        "en":  "Omelet",
        "es":  "Tortilla",
        "class":  "9",
        "notes":  "Яичница"
    },
    {
        "code":  "9054",
        "meaning":  "Бутерброд",
        "az":  "Buterbrod",
        "tr":  "Sandviç",
        "en":  "Sandwich",
        "es":  "Bocadillo",
        "class":  "9",
        "notes":  "Сэндвич"
    },
    {
        "code":  "9055",
        "meaning":  "Пицца",
        "az":  "Pizza",
        "tr":  "Pizza",
        "en":  "Pizza",
        "es":  "Pizza",
        "class":  "9",
        "notes":  "Выпечка с начинкой"
    },
    {
        "code":  "9056",
        "meaning":  "Бургер",
        "az":  "Burger",
        "tr":  "Burger",
        "en":  "Burger",
        "es":  "Hamburguesa",
        "class":  "9",
        "notes":  "Горячий сэндвич"
    },
    {
        "code":  "9057",
        "meaning":  "Суши",
        "az":  "Suşi",
        "tr":  "Suşi",
        "en":  "Sushi",
        "es":  "Sushi",
        "class":  "9",
        "notes":  "Роллы"
    }
];