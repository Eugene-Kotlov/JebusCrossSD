window.CARD_DECK_RAW = [
  {
    "mutex_group": 1,
    "name": "Без пушек и подушек",
    "image": "card_00001.jpg",
    "type": "shared",
    "short": "Запрещены герои со стартовыми боевыми машинами.",
    "long": "Запрещены герои со стартовыми боевыми машинами (баллистой, палаткой первой помощи или пушкой).",
    "template": [
      {
        "mode": "append",
        "path": "Pack\\Options\\Heroes",
        "value": "-6 -8 -27 -36 -54 -81 -97 -118 -123 -157 -177 -183 -186 -210",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 2,
    "name": "Рейд по деревням",
    "image": "card_00002.jpg",
    "type": "individual",
    "short": "В этой зоне 4 деревни того же типа, что и стартовый замок. Ящики Пандоры на войско и внешние жилища отсутствуют.",
    "long": "В этой зоне 4 деревни того же типа, что и стартовый замок. Ящики Пандоры на войско и внешние жилища отсутствуют.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Neutral towns\\Minimum towns",
        "value": "4",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Neutral towns\\Towns are of same type",
        "value": "x",
        "target": "$zone"
      },
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "-17 n -20 n -6 0 0 n",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 3,
    "name": "Копание в грязи",
    "image": "card_00003.jpg",
    "type": "individual",
    "short": "Устанавливает в этой зоне тип земли - Грязь. Обелиск встречается только здесь (ровно 1 на карту).",
    "long": "Устанавливает в этой зоне тип земли - Грязь. Обелиск встречается только здесь (ровно 1 на карту).",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Terrain\\Match to town",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Terrain\\Dirt",
        "value": "x",
        "target": "$zone"
      },
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "-57 0",
        "target": "$opposite_zone"
      },
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "-57 0",
        "target": "4"
      },
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "-57 0",
        "target": "5"
      }
    ]
  },
  {
    "mutex_group": 3,
    "name": "Болотный Картограф",
    "image": "card_00bk1.jpg",
    "type": "individual",
    "short": "Устанавливает в этой зоне тип земли - Болото. Закрепляет 1 Картограф в этой зоне.",
    "long": "Устанавливает в этой зоне тип земли - Болото. Закрепляет 1 Картограф в этой зоне.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Terrain\\Match to town",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Terrain\\Swamp",
        "value": "x",
        "target": "$zone"
      },
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+13 1 d 99999 d 1 d",
        "target": "$zone"
      },
    ]
  },
  {
    "mutex_group": 4,
    "name": "Одна Конса",
    "image": "card_00kg1.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 1 Консерваторию Грифонов.",
    "long": "Закрепляет в зоне ровно 1 Консерваторию Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 1 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 4,
    "name": "Две Консы",
    "image": "card_00kg2.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 2 Консерватории Грифонов.",
    "long": "Закрепляет в зоне ровно 2 Консерватории Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 2 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 4,
    "name": "Три Консы",
    "image": "card_00kg3.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 3 Консерватории Грифонов.",
    "long": "Закрепляет в зоне ровно 3 Консерватории Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 3 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 4,
    "name": "Четыре Консы",
    "image": "card_00kg4.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 4 Консерватории Грифонов.",
    "long": "Закрепляет в зоне ровно 4 Консерватории Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 4 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 4,
    "name": "Пять Конс",
    "image": "card_00kg5.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 5 Консерваторий Грифонов.",
    "long": "Закрепляет в зоне ровно 5 Консерваторий Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 5 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 4,
    "name": "Шесть Конс",
    "image": "card_00kg6.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 6 Консерваторий Грифонов.",
    "long": "Закрепляет в зоне ровно 6 Консерваторий Грифонов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 2 d 99999 d 6 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Одна Зефа",
    "image": "card_00zn1.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 1 Заставу Налетчиков.",
    "long": "Закрепляет в зоне ровно 1 Заставу Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 1 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Две Зефы",
    "image": "card_00zn2.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 2 Заставы Налетчиков.",
    "long": "Закрепляет в зоне ровно 2 Заставы Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 2 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Три Зефы",
    "image": "card_00zn3.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 3 Заставы Налетчиков.",
    "long": "Закрепляет в зоне ровно 3 Заставы Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 3 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Четыре Зефы",
    "image": "card_00zn4.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 4 Заставы Налетчиков.",
    "long": "Закрепляет в зоне ровно 4 Заставы Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 4 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Пять Зеф",
    "image": "card_00zn5.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 5 Застав Налетчиков.",
    "long": "Закрепляет в зоне ровно 5 Застав Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 5 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 5,
    "name": "Шесть Зеф",
    "image": "card_00zn6.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 6 Застав Налетчиков.",
    "long": "Закрепляет в зоне ровно 6 Застав Налетчиков.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 31 d 99999 d 6 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Один Улик",
    "image": "card_00uz1.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 1 Улей Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 1 Улей Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 1 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Два Улика",
    "image": "card_00uz2.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 2 Улья Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 2 Улья Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 2 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Три Улика",
    "image": "card_00uz3.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 3 Улья Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 3 Улья Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 3 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Четыре Улика",
    "image": "card_00uz4.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 4 Улья Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 4 Улья Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 4 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Пять Уликов",
    "image": "card_00uz5.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 5 Ульев Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 5 Ульев Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 5 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 6,
    "name": "Шесть Уликов",
    "image": "card_00uz6.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 6 Ульев Ядовитых Змей.",
    "long": "Закрепляет в зоне ровно 6 Ульев Ядовитых Змей.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 6 d 99999 d 6 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 7,
    "name": "Кровожадные",
    "image": "card_00007.jpg",
    "type": "individual",
    "short": "В этой зоне все охраны кровожадные.",
    "long": "В этой зоне все охраны кровожадные. Никогда не присоединяются.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Options\\Monsters disposition (standard)",
        "value": "4",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 8,
    "name": "Мальчикам вход воспрещён *",
    "image": "card_00008.jpg",
    "type": "individual",
    "short": "Нападать на ГО или АО этой зоны могут только герои-женщины.",
    "long": "Нападать на ГО или АО этой зоны могут только герои-женщины.\n(* Договорённость, не изменение шаблона).",
    "template": []
  },
  {
    "mutex_group": 8,
    "name": "Девочкам вход воспрещён *",
    "image": "card_000m8.jpg",
    "type": "individual",
    "short": "Нападать на ГО или АО этой зоны могут только герои-мужчины.",
    "long": "Нападать на ГО или АО этой зоны могут только герои-мужчины.\n(* Договорённость, не изменение шаблона).",
    "template": []
  },
  {
    "mutex_group": 9,
    "name": "Эмоции под запретом",
    "image": "card_00009.jpg",
    "type": "shared",
    "short": "Заклинания «Печаль» и «Радость» запрещены.",
    "long": "Заклинания «Печаль» и «Радость» запрещены.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Spells",
        "value": "-49 -50",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 9,
    "name": "Без контроля",
    "image": "card_00ct1.jpg",
    "type": "shared",
    "short": "Заклинания «Полет», «Дверь измерений» и «Городской портал» запрещены.",
    "long": "Заклинания «Полет», «Дверь измерений» и «Городской портал» запрещены.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Spells",
        "value": "-6 -8 -9",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 9,
    "name": "Без вызова",
    "image": "card_00bv4.jpg",
    "type": "shared",
    "short": "Заклинания вызова элементалей запрещены.",
    "long": "Заклинания вызова элементалей запрещены.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Spells",
        "value": "-66 -67 -68 -69",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 10,
    "name": "Бродяги",
    "image": "card_00011.jpg",
    "type": "individual",
    "short": "В этой зоне тип всех охран - Нейтралы.",
    "long": "В этой зоне тип всех охран - Нейтралы.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Castle",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Rampart",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Tower",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Inferno",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Necropolis",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Dungeon",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Stronghold",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Fortress",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Conflux",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Cove",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Factory",
        "value": "",
        "target": "$zone"
      },
      {
        "mode": "replace",
        "path": "Zone\\Monsters\\Bulwark",
        "value": "",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 11,
    "name": "Две Башни",
    "image": "card_00010.jpg",
    "type": "shared",
    "short": "На смежных зонах тип главного замка и деревень - «Башня».",
    "long": "На смежных зонах тип главного замка и деревень - «Башня».",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Castle",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Rampart",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Inferno",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Necropolis",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Dungeon",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Stronghold",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Fortress",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Conflux",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Cove",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Factory",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Bulwark",
        "value": "",
        "target": "4"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Castle",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Rampart",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Inferno",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Necropolis",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Dungeon",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Stronghold",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Fortress",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Conflux",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Cove",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Factory",
        "value": "",
        "target": "5"
      },
      {
        "mode": "replace",
        "path": "Zone\\Town types\\Bulwark",
        "value": "",
        "target": "5"
      }
    ]
  },
  {
    "mutex_group": 12,
    "name": "Шесть шагов к унынию",
    "image": "card_00012.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 6 Гробниц Воинов.",
    "long": "Закрепляет в зоне ровно 6 Гробниц Воинов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+108 0 d 99999 d 6 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 13,
    "name": "Гордость Фракции",
    "image": "card_000t7.jpg",
    "type": "shared",
    "short": "Атаковать ГО или АО могут только герои, в армии которых есть хотя бы одно улучшенное существо 7-го уровня стартового города охраняемой зоны.",
    "long": "Атаковать ГО или АО могут только герои, в армии которых есть хотя бы одно улучшенное существо 7-го уровня стартового города охраняемой зоны.\n(* Договорённость, не изменение шаблона).",
    "template": []
  },
  {
    "mutex_group": 14,
    "name": "Потеряный Легион",
    "image": "card_000pl.jpg",
    "type": "shared",
    "short": "Убраны все артефакты частей Легиона.",
    "long": "Убраны все артефакты частей Легиона.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Artifacts",
        "value": "-118 -119 -120 -121 -122",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 15,
    "name": "Молчание Оракулов",
    "image": "card_000mo.jpg",
    "type": "shared",
    "short": "Убраны все Хижины Провидцев на карте.",
    "long": "Убраны все Хижины Провидцев на карте.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Objects",
        "value": "-83 n n",
        "target": ""
      }
    ]
  },
  {
    "mutex_group": 16,
    "name": "Одна Утопия Драконов",
    "image": "card_00ud1.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 1 Утопию Драконов.",
    "long": "Закрепляет в зоне ровно 1 Утопию Драконов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+25 0 d 99999 d 1 d",
        "target": "$zone"
      }
    ]
  },  
  {
    "mutex_group": 16,
    "name": "Две Утопии Драконов",
    "image": "card_00ud2.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 2 Утопии Драконов.",
    "long": "Закрепляет в зоне ровно 2 Утопии Драконов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+25 0 d 99999 d 2 d",
        "target": "$zone"
      }
    ]
  },  
  {
    "mutex_group": 16,
    "name": "Три Утопии Драконов",
    "image": "card_00ud3.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 3 Утопии Драконов.",
    "long": "Закрепляет в зоне ровно 3 Утопии Драконов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+25 0 d 99999 d 3 d",
        "target": "$zone"
      }
    ]
  },  
  {
    "mutex_group": 17,
    "name": "Одна Лампа",
    "image": "card_00dl1.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 1 Древнюю Лампу.",
    "long": "Закрепляет в зоне ровно 1 Древнюю Лампу.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Options\\Objects",
	"find": "+145 0 d d d d d",
        "value": "+145 0 d 99999 d 1 8191",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 17,
    "name": "Две Лампы",
    "image": "card_00dl2.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 2 Древние Лампы.",
    "long": "Закрепляет в зоне ровно 2 Древние Лампы.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Options\\Objects",
	"find": "+145 0 d d d d d",
        "value": "+145 0 d 99999 d 2 8191",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 17,
    "name": "Три Лампы",
    "image": "card_00dl3.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 3 Древние Лампы.",
    "long": "Закрепляет в зоне ровно 3 Древние Лампы.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Options\\Objects",
	"find": "+145 0 d d d d d",
        "value": "+145 0 d 99999 d 3 8191",
        "target": "$zone"
      }
    ]
  },

  {
    "mutex_group": 18,
    "name": "Богатая трежа",
    "image": "card_000t1.jpg",
    "type": "shared",
    "short": "Устанавливает уровень наполнения сокровищницы на максимум.",
    "long": "Устанавливает уровень наполнения сокровищницы на максимум.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\Low",
        "occurrence": 1,
	"value": "55000",
        "target": "1"
      },
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\Low",
        "occurrence": 2,
	"value": "35000",
        "target": "1"
      },
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\Low",
        "occurrence": 3,
        "value": "25000",
        "target": "1"
      }
    ]
  },
  {
    "mutex_group": 18,
    "name": "Бедная трежа",
    "image": "card_000t2.jpg",
    "type": "shared",
    "short": "Устанавливает уровень наполнения сокровищницы на минимум.",
    "long": "Устанавливает уровень наполнения сокровищницы на минимум.",
    "template": [
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\High",
        "occurrence": 1,
	"value": "35000",
        "target": "1"
      },
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\High",
        "occurrence": 2,
	"value": "25000",
        "target": "1"
      },
      {
        "mode": "replace",
        "path": "Zone\\Treasure\\High",
        "occurrence": 3,
        "value": "10000",
        "target": "1"
      }
    ]
  },
  {
    "mutex_group": 19,
    "name": "Полная безграмотность",
    "image": "card_00pb1.jpg",
    "type": "shared",
    "short": "Убраны все Книги и Свитки.",
    "long": "Убраны все Книги и Свитки.",
    "template": [
      {
        "mode": "append",
        "path": "Map\\Artifacts",
        "value": "-86 -87 -88 -89",
        "target": ""
      },
      {
        "mode": "append",
        "path": "Map\\Objects",
        "value": "-93 0 1 -93 0 2 -93 0 3 -93 0 4 -93 0 5",
        "target": ""
      }			
    ]
  },
  {
    "mutex_group": 20,
    "name": "Сильнее на четверть",
    "image": "card_00go1.jpg",
    "type": "individual",
    "short": "ГО и АО этой зоны сильнее на 25%.",
    "long": "ГО и АО этой зоны сильнее на 25%",
    "template": [
      {
        "mode": "replace",
        "path": "Connections\\Options\\Value",
        "value": "56250",
        "target": "$zone_connection"
      }
    ]
  },
  {
    "mutex_group": 20,
    "name": "Слабее на четверть",
    "image": "card_00go2.jpg",
    "type": "individual",
    "short": "ГО и АО этой зоны слабее на 25%.",
    "long": "ГО и АО этой зоны слабее на 25%",
    "template": [
      {
        "mode": "replace",
        "path": "Connections\\Options\\Value",
        "value": "33750",
        "target": "$zone_connection"
      }
    ]
  },
  {
    "mutex_group": 21,
    "name": "Жатва шести погостов",
    "image": "card_00pg6.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне ровно 6 Погостов.",
    "long": "Закрепляет в зоне ровно 6 Погостов.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "+16 29 d 99999 d 6 d",
        "target": "$zone"
      }
    ]
  },
  {
    "mutex_group": 22,
    "name": "Супер Пандора",
    "image": "card_00yp9.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне 1 Ящик Пандоры на 999999 опыта.",
    "long": "Закрепляет в зоне 1 Ящик Пандоры на 999999 опыта.",
    "template": [
      {
        "mode": "append",
        "path": "Zone\\Options\\Objects",
        "value": "-6 0 n +6 0 1 999999 6000 99999 d 1 d",
        "target": "$zone"
      }
    ]
  },

  {
    "mutex_group": 22,
    "name": "Восемь ящиков знаний",
    "image": "card_00yp8.jpg",
    "type": "individual",
    "short": "Закрепляет в зоне 8 Ящиков Пандоры на опыт (по 2 шт. на 5k, 10k, 15k и 20k).",
    "long": "Закрепляет в зоне 8 Ящиков Пандоры на опыт (по 2 шт. на 5k, 10k, 15k и 20k).",
    "template": [
     { "mode": "append", "path": "Zone\\Options\\Objects", "value": "-6 0 n", "target": "$zone" },
     { "mode": "append", "path": "Zone\\Options\\Objects", "value": "+6 0 1 5000 6000 99999 d 2 d", "target": "$zone" },
     { "mode": "append", "path": "Zone\\Options\\Objects", "value": "+6 0 1 10000 6000 99999 d 2 d", "target": "$zone" },
     { "mode": "append", "path": "Zone\\Options\\Objects", "value": "+6 0 1 15000 6000 99999 d 2 d", "target": "$zone" },
     { "mode": "append", "path": "Zone\\Options\\Objects", "value": "+6 0 1 20000 6000 99999 d 2 d", "target": "$zone" }
     ]
  },

];

window.MUTEX_GROUP_TITLES = {
  1: "Стартовые боевые машины",
  2: "Деревни и жилища",
  3: "Тип земли и обелиск",
  4: "Консерватории грифонов",
  5: "Заставы налетчиков",
  6: "Ульи ядовитых змей",
  7: "Кровожадная охрана",
  8: "Пол героя-нападающего",
  9: "Запрет заклинаний",
  10: "Нейтральная охрана",
  11: "Город на смежных зонах",
  12: "Гробницы воинов",
  13: "Доступ к охране: 7-й уровень",
  14: "Артефакты Легиона",
  15: "Хижины провидцев",
  16: "Утопии драконов",
  17: "Древние лампы",
  18: "Наполнение сокровищницы",
  19: "Книги и свитки",
  20: "Сила охраны зоны",
  21: "Погосты",
  22: "Ящики Пандоры"
};
