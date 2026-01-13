function calculateShares(totalProfit) {
    let abhiShare = 0;
    let aniShare = 0;
    let remainingProfit = totalProfit;

    // Slab 1: 0 - 100,000 (75% - 25%)
    const slab1Limit = 100000;
    const slab1Amount = Math.min(remainingProfit, slab1Limit);

    if (slab1Amount > 0) {
        abhiShare += slab1Amount * 0.75;
        aniShare += slab1Amount * 0.25;
        remainingProfit -= slab1Amount;
    }

    // Slab 2: 100,000 - 150,000 (62.5% - 37.5%)
    const slab2Limit = 50000; // 150k - 100k
    const slab2Amount = Math.min(remainingProfit, slab2Limit);

    if (slab2Amount > 0) {
        abhiShare += slab2Amount * 0.625;
        aniShare += slab2Amount * 0.375;
        remainingProfit -= slab2Amount;
    }

    // Slab 3: > 150,000 (50% - 50%)
    if (remainingProfit > 0) {
        abhiShare += remainingProfit * 0.50;
        aniShare += remainingProfit * 0.50;
    }

    return { abhi: abhiShare, ani: aniShare };
}

const testCases = [
    { input: 100000, expected: { abhi: 75000, ani: 25000 } },
    { input: 150000, expected: { abhi: 106250, ani: 43750 } },
    { input: 200000, expected: { abhi: 131250, ani: 68750 } }
];

let allPassed = true;

testCases.forEach(test => {
    const result = calculateShares(test.input);
    const abhiMatch = result.abhi === test.expected.abhi;
    const aniMatch = result.ani === test.expected.ani;

    if (!abhiMatch || !aniMatch) {
        console.error(`FAILED: Input ${test.input}`);
        console.error(`Expected: Abhi ${test.expected.abhi}, Ani ${test.expected.ani}`);
        console.error(`Got: Abhi ${result.abhi}, Ani ${result.ani}`);
        allPassed = false;
    } else {
        console.log(`PASSED: Input ${test.input}`);
    }
});

if (allPassed) {
    console.log("All tests passed!");
} else {
    process.exit(1);
}
