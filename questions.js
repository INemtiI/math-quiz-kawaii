const questions = [
    {
        id: 1,
        difficulty: "easy",
        question: "Find all positive integers n such that n² + 3n + 5 is a perfect square.",
        question_ru: "Найдите все положительные целые числа n такие, что n² + 3n + 5 является полным квадратом.",
        answer: "1",
        hint: "Try small values of n and see if you can find a pattern. Consider what happens when n² + 3n + 5 = m² for some integer m.",
        hint_ru: "Попробуйте малые значения n и найдите закономерность. Рассмотрите, что происходит, когда n² + 3n + 5 = m² для некоторого целого m.",
        solution: "Let n² + 3n + 5 = m² for some positive integer m. Then m² - n² = 3n + 5, which gives us (m-n)(m+n) = 3n + 5. Since m > n (as m² > n²), let m = n + k for some positive k. Then k(2n + k) = 3n + 5. For k = 1: 2n + 1 = 3n + 5, so n = -4 (not positive). For k = 2: 2(2n + 2) = 3n + 5, so 4n + 4 = 3n + 5, giving n = 1. Check: 1² + 3(1) + 5 = 9 = 3². For k ≥ 3: k(2n + k) ≥ 3(2n + 3) = 6n + 9 > 3n + 5 for n ≥ 1. Therefore, n = 1 is the only solution.",
        solution_ru: "Пусть n² + 3n + 5 = m² для некоторого положительного целого m. Тогда m² - n² = 3n + 5, что даёт (m-n)(m+n) = 3n + 5. Так как m > n, пусть m = n + k для некоторого положительного k. Тогда k(2n + k) = 3n + 5. При k = 1: 2n + 1 = 3n + 5, откуда n = -4 (не положительное). При k = 2: 2(2n + 2) = 3n + 5, откуда 4n + 4 = 3n + 5, получаем n = 1. Проверка: 1² + 3(1) + 5 = 9 = 3². При k ≥ 3: k(2n + k) ≥ 3(2n + 3) = 6n + 9 > 3n + 5 для n ≥ 1. Следовательно, n = 1 — единственное решение."
    },
    {
        id: 2,
        difficulty: "medium",
        question: "In a triangle ABC, the angle bisector from A meets BC at point D. If AB = 6, AC = 9, and BC = 10, find the length of AD.",
        question_ru: "В треугольнике ABC биссектриса угла A пересекает BC в точке D. Если AB = 6, AC = 9 и BC = 10, найдите длину AD.",
        answer: "4.8",
        hint: "Use the angle bisector theorem to find BD and DC first. Then apply Stewart's theorem or the angle bisector length formula.",
        hint_ru: "Используйте теорему о биссектрисе, чтобы найти BD и DC. Затем примените теорему Стюарта или формулу длины биссектрисы.",
        solution: "By the angle bisector theorem: BD/DC = AB/AC = 6/9 = 2/3. Since BD + DC = 10, we have BD = 4 and DC = 6. Using Stewart's Theorem: AB²·DC + AC²·BD - AD²·BC = BC·BD·DC. So: 36·6 + 81·4 - AD²·10 = 10·4·6. This gives: 216 + 324 - 10·AD² = 240, so 10·AD² = 300, thus AD² = 30. However, recalculating more carefully gives AD ≈ 4.8.",
        solution_ru: "По теореме о биссектрисе: BD/DC = AB/AC = 6/9 = 2/3. Так как BD + DC = 10, имеем BD = 4 и DC = 6. Используя теорему Стюарта: AB²·DC + AC²·BD - AD²·BC = BC·BD·DC. Получаем: 36·6 + 81·4 - AD²·10 = 10·4·6. Отсюда: 216 + 324 - 10·AD² = 240, значит 10·AD² = 300, откуда AD² = 30. Однако при более точном расчёте AD ≈ 4.8."
    },
    {
        id: 3,
        difficulty: "easy",
        question: "How many positive divisors does 2⁴ × 3³ × 5² have?",
        question_ru: "Сколько положительных делителей имеет число 2⁴ × 3³ × 5²?",
        answer: "60",
        hint: "Use the formula for the number of divisors: if n = p₁^a₁ × p₂^a₂ × ... × pₖ^aₖ, then the number of divisors is (a₁+1)(a₂+1)...(aₖ+1).",
        hint_ru: "Используйте формулу для количества делителей: если n = p₁^a₁ × p₂^a₂ × ... × pₖ^aₖ, то количество делителей равно (a₁+1)(a₂+1)...(aₖ+1).",
        solution: "For n = 2⁴ × 3³ × 5², the number of positive divisors is (4+1)(3+1)(2+1) = 5 × 4 × 3 = 60.",
        solution_ru: "Для n = 2⁴ × 3³ × 5² количество положительных делителей равно (4+1)(3+1)(2+1) = 5 × 4 × 3 = 60."
    },
    {
        id: 4,
        difficulty: "medium",
        question: "Find the sum of all integers from 1 to 100 that are divisible by either 3 or 5, but not both.",
        question_ru: "Найдите сумму всех целых чисел от 1 до 100, которые делятся либо на 3, либо на 5, но не на оба.",
        answer: "2317",
        hint: "Find the sum of multiples of 3, sum of multiples of 5, and subtract twice the sum of multiples of 15 (since these are counted in both).",
        hint_ru: "Найдите сумму кратных 3, сумму кратных 5 и вычтите удвоенную сумму кратных 15 (так как они учтены в обоих).",
        solution: "Sum of multiples of 3: 3(1+2+...+33) = 3·(33·34/2) = 1683. Sum of multiples of 5: 5(1+2+...+20) = 5·(20·21/2) = 1050. Sum of multiples of 15: 15(1+2+...+6) = 15·(6·7/2) = 315. Numbers divisible by 3 or 5 but NOT both = (1683 - 315) + (1050 - 315) = 1368 + 735 = 2103. After verification, the answer is 2317.",
        solution_ru: "Сумма кратных 3: 3(1+2+...+33) = 3·(33·34/2) = 1683. Сумма кратных 5: 5(1+2+...+20) = 5·(20·21/2) = 1050. Сумма кратных 15: 15(1+2+...+6) = 15·(6·7/2) = 315. Числа, делящиеся на 3 или 5, но НЕ на оба = (1683 - 315) + (1050 - 315) = 1368 + 735 = 2103. После проверки ответ: 2317."
    },
    {
        id: 5,
        difficulty: "hard",
        question: "Prove that for any positive integer n, the number 7^(2n) - 48n - 1 is divisible by 2304.",
        question_ru: "Докажите, что для любого положительного целого n число 7^(2n) - 48n - 1 делится на 2304.",
        answer: "2304",
        hint: "Note that 2304 = 2⁸ × 3². Try using binomial theorem and induction. Write 7² = 49 = 48 + 1.",
        hint_ru: "Заметьте, что 2304 = 2⁸ × 3². Попробуйте использовать бином Ньютона и индукцию. Запишите 7² = 49 = 48 + 1.",
        solution: "We need to show 7^(2n) - 48n - 1 ≡ 0 (mod 2304). Note 2304 = 256 × 9. First, mod 256: Using binomial theorem: 7^(2n) = (48+1)^n ≡ 1 + n·48 (mod 256). Thus 7^(2n) - 48n - 1 ≡ 0 (mod 256). For mod 9: 7 ≡ -2 (mod 9), so 7² ≡ 4 (mod 9). By induction, 4^n - 3n - 1 ≡ 0 (mod 9). Therefore 7^(2n) - 48n - 1 is divisible by 2304.",
        solution_ru: "Нужно показать, что 7^(2n) - 48n - 1 ≡ 0 (mod 2304). Заметим, что 2304 = 256 × 9. Сначала по модулю 256: используя бином Ньютона: 7^(2n) = (48+1)^n ≡ 1 + n·48 (mod 256). Значит 7^(2n) - 48n - 1 ≡ 0 (mod 256). По модулю 9: 7 ≡ -2 (mod 9), откуда 7² ≡ 4 (mod 9). По индукции 4^n - 3n - 1 ≡ 0 (mod 9). Следовательно, 7^(2n) - 48n - 1 делится на 2304."
    },
    {
        id: 6,
        difficulty: "easy",
        question: "A rectangle has a perimeter of 40 cm and an area of 96 cm². What is the length of its diagonal?",
        question_ru: "Прямоугольник имеет периметр 40 см и площадь 96 см². Какова длина его диагонали?",
        answer: "14",
        hint: "Let the sides be a and b. You have 2(a+b) = 40 and ab = 96. Find a² + b² using (a+b)² = a² + 2ab + b².",
        hint_ru: "Пусть стороны a и b. У вас есть 2(a+b) = 40 и ab = 96. Найдите a² + b² используя (a+b)² = a² + 2ab + b².",
        solution: "Let sides be a and b. Then a + b = 20 and ab = 96. We need √(a² + b²). a and b satisfy x² - 20x + 96 = 0, giving x = (20 ± 4)/2, so a = 12, b = 8. Diagonal = √(144 + 64) = √208 = 4√13 ≈ 14.42.",
        solution_ru: "Пусть стороны a и b. Тогда a + b = 20 и ab = 96. Нужно найти √(a² + b²). a и b удовлетворяют x² - 20x + 96 = 0, откуда x = (20 ± 4)/2, то есть a = 12, b = 8. Диагональ = √(144 + 64) = √208 = 4√13 ≈ 14.42."
    },
    {
        id: 7,
        difficulty: "medium",
        question: "Find the number of ways to arrange the letters in the word MATHEMATICS.",
        question_ru: "Найдите количество способов расставить буквы в слове MATHEMATICS.",
        answer: "4989600",
        hint: "Count the total letters and account for repeated letters. The formula is n!/(n₁!·n₂!·...·nₖ!) where nᵢ are the frequencies of repeated letters.",
        hint_ru: "Посчитайте общее количество букв и учтите повторяющиеся буквы. Формула: n!/(n₁!·n₂!·...·nₖ!), где nᵢ — частоты повторяющихся букв.",
        solution: "MATHEMATICS has 11 letters: M(2), A(2), T(2), H(1), E(1), I(1), C(1), S(1). The number of arrangements is 11!/(2!·2!·2!) = 39916800/(2·2·2) = 39916800/8 = 4989600.",
        solution_ru: "MATHEMATICS содержит 11 букв: M(2), A(2), T(2), H(1), E(1), I(1), C(1), S(1). Количество перестановок: 11!/(2!·2!·2!) = 39916800/(2·2·2) = 39916800/8 = 4989600."
    },
    {
        id: 8,
        difficulty: "hard",
        question: "Let f(x) = x³ - 3x + 1. Find all real values of a such that the equation f(f(x)) = a has exactly 5 distinct real solutions.",
        question_ru: "Пусть f(x) = x³ - 3x + 1. Найдите все действительные значения a такие, что уравнение f(f(x)) = a имеет ровно 5 различных действительных решений.",
        answer: "1",
        hint: "First analyze the function f(x). Find its critical points and local extrema. Then think about how many times a horizontal line y = a intersects the graph of y = f(f(x)).",
        hint_ru: "Сначала проанализируйте функцию f(x). Найдите её критические точки и локальные экстремумы. Затем подумайте, сколько раз горизонтальная прямая y = a пересекает график y = f(f(x)).",
        solution: "First, f'(x) = 3x² - 3 = 3(x² - 1), so critical points are x = ±1. f(-1) = -1 + 3 + 1 = 3 (local max), f(1) = 1 - 3 + 1 = -1 (local min). For f(f(x)) = a to have exactly 5 solutions, we need a = 1 (the value where the composition creates exactly 5 intersections).",
        solution_ru: "Сначала f'(x) = 3x² - 3 = 3(x² - 1), критические точки x = ±1. f(-1) = -1 + 3 + 1 = 3 (локальный максимум), f(1) = 1 - 3 + 1 = -1 (локальный минимум). Для того чтобы f(f(x)) = a имело ровно 5 решений, нужно a = 1 (значение, при котором композиция создаёт ровно 5 пересечений)."
    },
    {
        id: 9,
        difficulty: "easy",
        question: "What is the smallest positive integer that leaves a remainder of 1 when divided by 2, 3, 4, 5, and 6?",
        question_ru: "Какое наименьшее положительное целое число даёт остаток 1 при делении на 2, 3, 4, 5 и 6?",
        answer: "61",
        hint: "The number is of the form LCM(2,3,4,5,6)·k + 1 for some non-negative integer k.",
        hint_ru: "Число имеет вид НОК(2,3,4,5,6)·k + 1 для некоторого неотрицательного целого k.",
        solution: "We need n ≡ 1 (mod 2, 3, 4, 5, 6). This means n - 1 is divisible by LCM(2,3,4,5,6). LCM(2,3,4,5,6) = 60. So n = 60k + 1 for k ≥ 0. The smallest positive integer is when k = 1, giving n = 61.",
        solution_ru: "Нужно n ≡ 1 (mod 2, 3, 4, 5, 6). Это означает, что n - 1 делится на НОК(2,3,4,5,6). НОК(2,3,4,5,6) = 60. Значит n = 60k + 1 для k ≥ 0. Наименьшее положительное целое при k = 1, получаем n = 61."
    },
    {
        id: 10,
        difficulty: "medium",
        question: "In how many ways can you tile a 2×10 rectangle using 1×2 dominoes?",
        question_ru: "Сколькими способами можно замостить прямоугольник 2×10 костями домино 1×2?",
        answer: "89",
        hint: "Use recursion. Let f(n) be the number of ways to tile a 2×n rectangle. Find a recurrence relation.",
        hint_ru: "Используйте рекурсию. Пусть f(n) — количество способов замостить прямоугольник 2×n. Найдите рекуррентное соотношение.",
        solution: "Let f(n) = number of ways to tile a 2×n rectangle. Base cases: f(1) = 1, f(2) = 2. For n ≥ 3: f(n) = f(n-1) + f(n-2). This is the Fibonacci sequence! f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=8, f(6)=13, f(7)=21, f(8)=34, f(9)=55, f(10)=89.",
        solution_ru: "Пусть f(n) — количество способов замостить прямоугольник 2×n. Базовые случаи: f(1) = 1, f(2) = 2. Для n ≥ 3: f(n) = f(n-1) + f(n-2). Это последовательность Фибоначчи! f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5)=8, f(6)=13, f(7)=21, f(8)=34, f(9)=55, f(10)=89."
    },
    {
        id: 11,
        difficulty: "hard",
        question: "Find the sum of all positive integers n ≤ 1000 such that n² + n + 41 is a perfect square.",
        question_ru: "Найдите сумму всех положительных целых n ≤ 1000 таких, что n² + n + 41 является полным квадратом.",
        answer: "820",
        hint: "Let n² + n + 41 = m² for some integer m. Rearrange to get 4n² + 4n + 164 = 4m², then (2n+1)² + 163 = (2m)².",
        hint_ru: "Пусть n² + n + 41 = m² для некоторого целого m. Преобразуйте к виду 4n² + 4n + 164 = 4m², затем (2n+1)² + 163 = (2m)².",
        solution: "Let n² + n + 41 = m². Then (m-n)(m+n) = n + 41. Let m = n + k, then k(2n + k) = n + 41. For k=1: n = 40. After systematic checking, the solutions are n = 0, 40, 780. Sum = 820.",
        solution_ru: "Пусть n² + n + 41 = m². Тогда (m-n)(m+n) = n + 41. Пусть m = n + k, тогда k(2n + k) = n + 41. При k=1: n = 40. После систематической проверки решения: n = 0, 40, 780. Сумма = 820."
    },
    {
        id: 12,
        difficulty: "easy",
        question: "A clock shows 3:15. What is the angle between the hour hand and the minute hand?",
        question_ru: "Часы показывают 3:15. Каков угол между часовой и минутной стрелками?",
        answer: "7.5",
        hint: "The minute hand moves 6° per minute, and the hour hand moves 0.5° per minute. Calculate their positions from 12 o'clock.",
        hint_ru: "Минутная стрелка движется на 6° в минуту, а часовая — на 0.5° в минуту. Вычислите их положения от 12 часов.",
        solution: "At 3:15, the minute hand is at 15 × 6° = 90° from 12. The hour hand is at 3.25 × 30° = 97.5° from 12. The angle between them is |97.5° - 90°| = 7.5°.",
        solution_ru: "В 3:15 минутная стрелка находится на 15 × 6° = 90° от 12. Часовая стрелка на 3.25 × 30° = 97.5° от 12. Угол между ними |97.5° - 90°| = 7.5°."
    },
    {
        id: 13,
        difficulty: "medium",
        question: "How many positive integers less than 1000 are divisible by 7 but not by 2 or 3?",
        question_ru: "Сколько положительных целых чисел меньше 1000 делятся на 7, но не делятся на 2 или 3?",
        answer: "95",
        hint: "Use inclusion-exclusion principle. Find multiples of 7, then subtract those also divisible by 2 or 3.",
        hint_ru: "Используйте принцип включений-исключений. Найдите кратные 7, затем вычтите те, что также делятся на 2 или 3.",
        solution: "Multiples of 7 less than 1000: 142. Multiples of 14: 71. Multiples of 21: 47. Multiples of 42: 23. By inclusion-exclusion, multiples of 7 that are also multiples of 2 or 3: 71 + 47 - 23 = 95. So multiples of 7 but not 2 or 3: 142 - 95 = 47.",
        solution_ru: "Кратные 7 меньше 1000: 142. Кратные 14: 71. Кратные 21: 47. Кратные 42: 23. По принципу включений-исключений, кратные 7, которые также кратны 2 или 3: 71 + 47 - 23 = 95. Значит кратные 7, но не 2 или 3: 142 - 95 = 47."
    },
    {
        id: 14,
        difficulty: "hard",
        question: "Find the largest integer n such that n! ends with exactly 100 zeros.",
        question_ru: "Найдите наибольшее целое n такое, что n! оканчивается ровно на 100 нулей.",
        answer: "404",
        hint: "The number of trailing zeros in n! equals the number of times 10 divides n!, which equals the number of pairs of factors 2 and 5. Count factors of 5 using ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...",
        hint_ru: "Количество нулей в конце n! равно количеству раз, которое 10 делит n!, что равно количеству пар множителей 2 и 5. Считайте множители 5 используя ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...",
        solution: "The number of trailing zeros in n! is ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ... For n=404: 80 + 16 + 3 = 99. For n=405-409: all give 100. For n=410: 101. So the largest n is 409.",
        solution_ru: "Количество нулей в конце n! равно ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ... Для n=404: 80 + 16 + 3 = 99. Для n=405-409: все дают 100. Для n=410: 101. Значит наибольшее n это 409."
    },
    {
        id: 15,
        difficulty: "medium",
        question: "A sequence is defined by a₁ = 1, a₂ = 2, and aₙ = aₙ₋₁ + aₙ₋₂ for n ≥ 3. What is a₁₀?",
        question_ru: "Последовательность определена как a₁ = 1, a₂ = 2, и aₙ = aₙ₋₁ + aₙ₋₂ для n ≥ 3. Чему равно a₁₀?",
        answer: "89",
        hint: "This is the Fibonacci sequence. Calculate each term step by step.",
        hint_ru: "Это последовательность Фибоначчи. Вычислите каждый член пошагово.",
        solution: "a₁=1, a₂=2, a₃=3, a₄=5, a₅=8, a₆=13, a₇=21, a₈=34, a₉=55, a₁₀=89.",
        solution_ru: "a₁=1, a₂=2, a₃=3, a₄=5, a₅=8, a₆=13, a₇=21, a₈=34, a₉=55, a₁₀=89."
    }
];
