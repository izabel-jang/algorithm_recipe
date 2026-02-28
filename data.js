// Recipe Database
const recipeDatabase = {
    korean: [
        {
            name: "불고기",
            emoji: "🍖",
            description: "달콤하고 짭조름한 소스에 재운 소고기를 구워낸 전통 한식 요리",
            cuisine: "korean",
            difficulty: "intermediate",
            cookingTime: 30,
            requiredIngredients: ["beef", "onion", "garlic", "greenonion"],
            optionalIngredients: ["mushroom", "carrot"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["구이", "메인요리", "단백질"]
        },
        {
            name: "김치찌개",
            emoji: "🍲",
            description: "시원하고 얼큰한 국물이 일품인 대표적인 한국 찌개",
            cuisine: "korean",
            difficulty: "beginner",
            cookingTime: 25,
            requiredIngredients: ["pork", "cabbage", "onion", "greenonion"],
            optionalIngredients: ["tofu", "mushroom"],
            tools: ["pot", "knife", "cuttingboard", "stove"],
            tags: ["찌개", "국물요리", "얼큰"]
        },
        {
            name: "비빔밥",
            emoji: "🍚",
            description: "각종 나물과 고명을 얹고 고추장으로 비벼 먹는 영양 만점 한식",
            cuisine: "korean",
            difficulty: "intermediate",
            cookingTime: 40,
            requiredIngredients: ["rice", "egg", "carrot"],
            optionalIngredients: ["beef", "mushroom", "greenonion"],
            tools: ["pan", "bowl", "knife", "cuttingboard"],
            tags: ["밥", "영양식", "비빔"]
        },
        {
            name: "된장찌개",
            emoji: "🥘",
            description: "구수한 된장 국물에 각종 채소를 넣어 끓인 한국의 대표 국물 요리",
            cuisine: "korean",
            difficulty: "beginner",
            cookingTime: 20,
            requiredIngredients: ["tofu", "onion", "greenonion"],
            optionalIngredients: ["potato", "mushroom", "pepper"],
            tools: ["pot", "knife", "cuttingboard", "stove"],
            tags: ["찌개", "국물요리", "구수"]
        },
        {
            name: "잡채",
            emoji: "🍜",
            description: "당면과 각종 채소를 볶아 만든 고소하고 달콤한 한식 요리",
            cuisine: "korean",
            difficulty: "intermediate",
            cookingTime: 35,
            requiredIngredients: ["noodle", "carrot", "onion", "greenonion"],
            optionalIngredients: ["beef", "mushroom", "pepper"],
            tools: ["pan", "pot", "knife", "cuttingboard", "stove"],
            tags: ["볶음", "면요리", "달콤"]
        }
    ],
    chinese: [
        {
            name: "마파두부",
            emoji: "🌶️",
            description: "얼얼하고 매콤한 사천식 두부 요리",
            cuisine: "chinese",
            difficulty: "intermediate",
            cookingTime: 25,
            requiredIngredients: ["tofu", "pork", "greenonion", "garlic"],
            optionalIngredients: ["pepper"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["볶음", "매운맛", "중식"]
        },
        {
            name: "짜장면",
            emoji: "🍝",
            description: "검은 춘장 소스에 각종 채소와 고기를 볶아 면에 얹은 요리",
            cuisine: "chinese",
            difficulty: "intermediate",
            cookingTime: 30,
            requiredIngredients: ["noodle", "pork", "onion", "potato"],
            optionalIngredients: ["cabbage", "carrot"],
            tools: ["pan", "pot", "knife", "cuttingboard", "stove"],
            tags: ["면요리", "볶음", "고소"]
        },
        {
            name: "탕수육",
            emoji: "🍖",
            description: "바삭하게 튀긴 고기에 새콤달콤한 소스를 곁들인 중식 요리",
            cuisine: "chinese",
            difficulty: "advanced",
            cookingTime: 40,
            requiredIngredients: ["pork", "onion", "carrot"],
            optionalIngredients: ["pepper"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["튀김", "새콤달콤", "바삭"]
        },
        {
            name: "볶음밥",
            emoji: "🍚",
            description: "각종 재료를 넣고 센 불에 볶아낸 고소한 중식 볶음밥",
            cuisine: "chinese",
            difficulty: "beginner",
            cookingTime: 15,
            requiredIngredients: ["rice", "egg", "onion"],
            optionalIngredients: ["shrimp", "carrot", "greenonion"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["밥", "볶음", "간편"]
        },
        {
            name: "깐풍기",
            emoji: "🍗",
            description: "바삭한 닭고기에 매콤달콤한 소스를 버무린 중식 요리",
            cuisine: "chinese",
            difficulty: "advanced",
            cookingTime: 35,
            requiredIngredients: ["chicken", "pepper", "garlic"],
            optionalIngredients: ["onion"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["튀김", "매콤", "바삭"]
        }
    ],
    japanese: [
        {
            name: "돈카츠",
            emoji: "🥩",
            description: "바삭하게 튀긴 돼지고기 커틀릿과 달콤한 소스의 조화",
            cuisine: "japanese",
            difficulty: "intermediate",
            cookingTime: 30,
            requiredIngredients: ["pork", "cabbage"],
            optionalIngredients: ["egg"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["튀김", "바삭", "메인요리"]
        },
        {
            name: "규동",
            emoji: "🍱",
            description: "달콤한 간장 소스에 조린 소고기를 밥 위에 얹은 일본식 덮밥",
            cuisine: "japanese",
            difficulty: "beginner",
            cookingTime: 20,
            requiredIngredients: ["beef", "onion", "rice"],
            optionalIngredients: ["egg", "greenonion"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["덮밥", "간편", "달콤"]
        },
        {
            name: "미소시루",
            emoji: "🍜",
            description: "구수한 된장국에 두부와 미역을 넣은 일본의 전통 국물 요리",
            cuisine: "japanese",
            difficulty: "beginner",
            cookingTime: 15,
            requiredIngredients: ["tofu", "seaweed", "greenonion"],
            optionalIngredients: ["mushroom"],
            tools: ["pot", "knife", "cuttingboard", "stove"],
            tags: ["국물", "구수", "간편"]
        },
        {
            name: "오야코동",
            emoji: "🍗",
            description: "부드러운 계란과 닭고기를 밥 위에 얹은 일본식 덮밥",
            cuisine: "japanese",
            difficulty: "beginner",
            cookingTime: 20,
            requiredIngredients: ["chicken", "egg", "onion", "rice"],
            optionalIngredients: ["greenonion"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["덮밥", "부드러움", "간편"]
        },
        {
            name: "에비후라이",
            emoji: "🦐",
            description: "바삭하게 튀긴 새우 튀김 요리",
            cuisine: "japanese",
            difficulty: "intermediate",
            cookingTime: 25,
            requiredIngredients: ["shrimp"],
            optionalIngredients: ["egg"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["튀김", "바삭", "해산물"]
        }
    ],
    western: [
        {
            name: "스테이크",
            emoji: "🥩",
            description: "완벽하게 구워낸 육즙 가득한 고급 소고기 요리",
            cuisine: "western",
            difficulty: "advanced",
            cookingTime: 25,
            requiredIngredients: ["beef"],
            optionalIngredients: ["garlic", "butter", "mushroom"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["구이", "고급", "육즙"]
        },
        {
            name: "스파게티 까르보나라",
            emoji: "🍝",
            description: "크리미한 계란과 치즈 소스의 고소한 파스타",
            cuisine: "western",
            difficulty: "intermediate",
            cookingTime: 25,
            requiredIngredients: ["noodle", "egg", "cheese"],
            optionalIngredients: ["garlic", "butter"],
            tools: ["pot", "pan", "knife", "cuttingboard", "stove"],
            tags: ["파스타", "크리미", "고소"]
        },
        {
            name: "치킨 스테이크",
            emoji: "🍗",
            description: "부드럽고 육즙이 풍부한 닭가슴살 스테이크",
            cuisine: "western",
            difficulty: "intermediate",
            cookingTime: 30,
            requiredIngredients: ["chicken"],
            optionalIngredients: ["garlic", "butter", "tomato"],
            tools: ["pan", "knife", "cuttingboard", "stove", "oven"],
            tags: ["구이", "건강", "단백질"]
        },
        {
            name: "새우 스캠피",
            emoji: "🦐",
            description: "마늘 버터 소스에 볶은 새우 파스타",
            cuisine: "western",
            difficulty: "intermediate",
            cookingTime: 20,
            requiredIngredients: ["shrimp", "garlic", "butter", "noodle"],
            optionalIngredients: ["tomato", "pepper"],
            tools: ["pan", "pot", "knife", "cuttingboard", "stove"],
            tags: ["파스타", "해산물", "마늘"]
        },
        {
            name: "오믈렛",
            emoji: "🥚",
            description: "부드럽고 폭신한 계란 요리",
            cuisine: "western",
            difficulty: "beginner",
            cookingTime: 10,
            requiredIngredients: ["egg"],
            optionalIngredients: ["cheese", "onion", "tomato", "mushroom"],
            tools: ["pan", "knife", "cuttingboard", "stove"],
            tags: ["계란", "간편", "부드러움"]
        },
        {
            name: "그릴드 치킨 샐러드",
            emoji: "🥗",
            description: "구운 닭가슴살을 얹은 신선한 샐러드",
            cuisine: "western",
            difficulty: "beginner",
            cookingTime: 20,
            requiredIngredients: ["chicken", "tomato", "onion"],
            optionalIngredients: ["cheese"],
            tools: ["grill", "pan", "knife", "cuttingboard", "bowl"],
            tags: ["샐러드", "건강", "신선"]
        }
    ]
};

// Ingredient icons mapping
const ingredientIcons = {
    beef: '🥩',
    pork: '🥓',
    chicken: '🍗',
    fish: '🐟',
    shrimp: '🦐',
    tofu: '🧈',
    egg: '🥚',
    mushroom: '🍄',
    onion: '🧅',
    garlic: '🧄',
    greenonion: '🌱',
    tomato: '🍅',
    potato: '🥔',
    carrot: '🥕',
    pepper: '🌶️',
    cabbage: '🥬',
    cheese: '🧀',
    milk: '🥛',
    butter: '🧈',
    noodle: '🍜',
    rice: '🍚',
    seaweed: '🌿'
};

// Ingredient names mapping (Korean)
const ingredientNames = {
    beef: '소고기',
    pork: '돼지고기',
    chicken: '닭고기',
    fish: '생선',
    shrimp: '새우',
    tofu: '두부',
    egg: '계란',
    mushroom: '버섯',
    onion: '양파',
    garlic: '마늘',
    greenonion: '파',
    tomato: '토마토',
    potato: '감자',
    carrot: '당근',
    pepper: '고추',
    cabbage: '배추',
    cheese: '치즈',
    milk: '우유',
    butter: '버터',
    noodle: '면',
    rice: '쌀',
    seaweed: '김/미역'
};
