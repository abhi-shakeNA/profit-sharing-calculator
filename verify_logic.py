def calculate_shares(total_profit):
    abhi_share = 0
    ani_share = 0
    remaining_profit = total_profit

    # Slab 1: 0 - 100,000 (75% - 25%)
    slab1_limit = 100000
    slab1_amount = min(remaining_profit, slab1_limit)
    
    if slab1_amount > 0:
        abhi_share += slab1_amount * 0.75
        ani_share += slab1_amount * 0.25
        remaining_profit -= slab1_amount

    # Slab 2: 100,000 - 150,000 (62.5% - 37.5%)
    slab2_limit = 50000 # 150k - 100k
    slab2_amount = min(remaining_profit, slab2_limit)

    if slab2_amount > 0:
        abhi_share += slab2_amount * 0.625
        ani_share += slab2_amount * 0.375
        remaining_profit -= slab2_amount

    # Slab 3: > 150,000 (50% - 50%)
    if remaining_profit > 0:
        abhi_share += remaining_profit * 0.50
        ani_share += remaining_profit * 0.50

    return {"abhi": abhi_share, "ani": ani_share}

test_cases = [
    {"input": 100000, "expected": {"abhi": 75000, "ani": 25000}},
    {"input": 150000, "expected": {"abhi": 106250, "ani": 43750}},
    {"input": 200000, "expected": {"abhi": 131250, "ani": 68750}}
]

all_passed = True

for test in test_cases:
    result = calculate_shares(test["input"])
    abhi_match = result["abhi"] == test["expected"]["abhi"]
    ani_match = result["ani"] == test["expected"]["ani"]

    if not abhi_match or not ani_match:
        print(f"FAILED: Input {test['input']}")
        print(f"Expected: Abhi {test['expected']['abhi']}, Ani {test['expected']['ani']}")
        print(f"Got: Abhi {result['abhi']}, Ani {result['ani']}")
        all_passed = False
    else:
        print(f"PASSED: Input {test['input']}")

if all_passed:
    print("All tests passed!")
else:
    exit(1)
